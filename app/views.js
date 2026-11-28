// views.js — the four pages. One job: turn state into HTML for a route.
import { CATEGORIES, MONTHS } from './data.js';
import {
  budgetStatus, categoryById, formatDate, formatRupiah, monthTotals,
  monthTransactions, spendingByCategory,
} from './store.js';
import { donutChart, trendBars } from './charts.js';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function monthLabel(monthId) {
  return (MONTHS.find((m) => m.id === monthId) || { label: monthId }).label;
}

function txRow(t) {
  const cat = categoryById(t.category);
  const sign = t.kind === 'income' ? '+' : '−';
  const cls = t.kind === 'income' ? 'pos' : 'neg';
  return `<tr>
    <td>${formatDate(t.date)}</td>
    <td><span class="catdot" style="background:${cat.color}"></span>${esc(t.note)}</td>
    <td class="hide-m"><span class="tag${t.kind === 'expense' ? ' exp' : ''}">${esc(cat.name)}</span></td>
    <td class="num ${cls}">${sign} ${formatRupiah(t.amount)}</td>
    <td class="num"><button type="button" class="btn ghost small" data-edit-tx="${t.id}">Ubah</button>
      <button type="button" class="btn danger small" data-del-tx="${t.id}">Hapus</button></td>
  </tr>`;
}

function txFormHTML(state, monthId, editing) {
  const t = editing || null;
  const catOptions = CATEGORIES.map((c) =>
    `<option value="${c.id}" ${(t ? t.category === c.id : c.id === 'belanja') ? 'selected' : ''}>${c.name}</option>`).join('');
  return `<form id="tx-form" class="inline-form">
    <input type="hidden" name="tx-id" value="${t ? t.id : ''}">
    <div class="row">
      <label class="f"><span>Jenis</span>
        <select name="kind">
          <option value="expense" ${!t || t.kind === 'expense' ? 'selected' : ''}>Pengeluaran</option>
          <option value="income" ${t && t.kind === 'income' ? 'selected' : ''}>Pemasukan</option>
        </select></label>
      <label class="f"><span>Jumlah (Rp)</span>
        <input type="number" name="amount" min="1000" step="1000" required value="${t ? t.amount : ''}" placeholder="cth. 250000"></label>
      <label class="f"><span>Tanggal</span>
        <input type="date" name="date" required value="${t ? t.date : monthId + '-27'}"></label>
      <label class="f"><span>Kategori</span><select name="category">${catOptions}</select></label>
    </div>
    <label class="f"><span>Catatan</span>
      <input type="text" name="note" required maxlength="80" value="${t ? esc(t.note) : ''}" placeholder="cth. Belanja mingguan — Pasar Baru"></label>
    <div class="form-actions">
      <button class="btn" type="submit">${t ? 'Simpan perubahan' : 'Tambah transaksi'}</button>
      <button class="btn ghost" type="button" id="tx-cancel">Batal</button>
    </div>
  </form>`;
}

export function dashboardView(state, monthId) {
  const totals = monthTotals(state, monthId);
  const byCat = spendingByCategory(state, monthId);
  const budgets = budgetStatus(state, monthId);
  const over = budgets.filter((b) => b.pct > 1);
  const topBudget = budgets[0];
  const recent = monthTransactions(state, monthId).slice(0, 6);
  const other = MONTHS.find((m) => m.id !== monthId);
  const otherTotals = other ? monthTotals(state, other.id) : null;
  const pct = totals.income > 0 ? Math.round((totals.expense / totals.income) * 100) : 0;

  const tip = over.length > 0
    ? `<div class="tip"><b>Perhatian:</b> ${over.map((b) => esc(b.name)).join(', ')} sudah melewati anggaran bulan ini. Coba geser belanja ke kategori yang masih longgar.</div>`
    : `<div class="tip"><b>Bagus!</b> Semua kategori masih dalam anggaran. Sisa <b>${formatRupiah(totals.remaining)}</b> bisa masuk ke Dana Darurat — lihat di <a href="#/tujuan">Tujuan Tabungan</a>.</div>`;

  return `
  <div class="page-head">
    <div><h1>Dasbor ${monthLabel(monthId)}</h1>
    <p class="sub">${esc('Keluarga Santoso')} · ${esc('Bekasi')} — ringkasan uang masuk, uang keluar, dan sisa anggaran bulan ini.</p></div>
    <a class="btn" href="#/transaksi">+ Tambah transaksi</a>
  </div>
  <div class="grid grid-3" style="margin-bottom:16px">
    <div class="card stat in"><div class="label">Pemasukan</div><div class="value">${formatRupiah(totals.income)}</div>
      <p class="hint">${totals.count} transaksi bulan ini</p></div>
    <div class="card stat out"><div class="label">Pengeluaran</div><div class="value">${formatRupiah(totals.expense)}</div>
      <p class="hint">${pct}% dari pemasukan</p></div>
    <div class="card stat left"><div class="label">Sisa / bisa ditabung</div><div class="value">${formatRupiah(totals.remaining)}</div>
      <p class="hint">${totals.remaining >= 0 ? 'Aman — masih ada sisa' : 'Minus — pengeluaran melebihi pemasukan'}</p></div>
  </div>
  ${tip}
  <div class="grid grid-dash" style="margin-top:16px">
    <div class="card">
      <h2>Pengeluaran per kategori <a class="more" href="#/anggaran">Lihat anggaran →</a></h2>
      <div class="donut-wrap">${donutChart(byCat, totals.expense)}
        <ul class="legend">${byCat.map((c) => `<li><span><span class="catdot" style="background:${c.color}"></span>${esc(c.name)}</span><span class="amt">${formatRupiah(c.amount)}</span></li>`).join('')}</ul>
      </div>
    </div>
    <div class="card">
      <h2>Anggaran paling ketat</h2>
      ${budgets.slice(0, 4).map((b) => `
        <div class="budget-row">
          <div class="budget-top"><b>${esc(b.name)}</b>
            <span class="spent${b.pct > 1 ? ' over' : ''}">${formatRupiah(b.used)} / ${formatRupiah(b.budget)}</span></div>
          <div class="progress${b.pct > 1 ? ' over' : b.pct > 0.8 ? ' amber' : ''}"><i style="width:${Math.min(100, Math.round(b.pct * 100))}%"></i></div>
          <div style="font-size:13px;color:#6b7268">${b.pct > 1 ? 'Lewat ' + formatRupiah(b.used - b.budget) : 'Sisa ' + formatRupiah(b.left)} · ${Math.round(b.pct * 100)}% terpakai</div>
        </div>`).join('')}
      <p style="margin:12px 0 0;font-size:14px">Kategori paling ketat: <b>${esc(topBudget.name)}</b> (${Math.round(topBudget.pct * 100)}%).</p>
    </div>
  </div>
  <div class="grid grid-2" style="margin-top:16px">
    <div class="card">
      <h2>Tren dua bulan</h2>
      ${trendBars([
        { label: 'Okt', income: otherTotals ? otherTotals.income : 0, expense: otherTotals ? otherTotals.expense : 0 },
        { label: 'Nov', income: totals.income, expense: totals.expense },
      ])}
      <p style="font-size:14px;margin:10px 0 0">November: pemasukan naik karena jualan online Sinta, pengeluaran naik ${formatRupiah(totals.expense - (otherTotals ? otherTotals.expense : 0))} dibanding Oktober — sebagian besar dari sewa dan SPP yang jatuh di awal bulan.</p>
    </div>
    <div class="card">
      <h2>Transaksi terbaru <a class="more" href="#/transaksi">Semua →</a></h2>
      <table><thead><tr><th>Tanggal</th><th>Catatan</th><th class="num">Jumlah</th></tr></thead>
      <tbody>${recent.map((t) => {
        const cat = categoryById(t.category);
        return `<tr><td>${formatDate(t.date)}</td><td><span class="catdot" style="background:${cat.color}"></span>${esc(t.note)}</td>
        <td class="num ${t.kind === 'income' ? 'pos' : 'neg'}">${t.kind === 'income' ? '+' : '−'} ${formatRupiah(t.amount)}</td></tr>`;
      }).join('')}</tbody></table>
    </div>
  </div>`;
}

export function transactionsView(state, monthId, filter) {
  const all = monthTransactions(state, monthId);
  const cats = [...new Set(all.map((t) => t.category))];
  const shown = filter && filter !== 'semua' ? all.filter((t) => t.category === filter) : all;
  const totals = monthTotals(state, monthId);
  return `
  <div class="page-head">
    <div><h1>Transaksi — ${monthLabel(monthId)}</h1>
    <p class="sub">${shown.length} dari ${all.length} transaksi. Masuk ${formatRupiah(totals.income)} · keluar ${formatRupiah(totals.expense)}.</p></div>
    <button class="btn" type="button" id="tx-new">+ Tambah transaksi</button>
  </div>
  <div class="card">
    <div class="toolbar">
      <label for="tx-filter" style="font-weight:600;font-size:14px">Kategori</label>
      <select id="tx-filter">
        <option value="semua">Semua kategori</option>
        ${CATEGORIES.filter((c) => cats.includes(c.id)).map((c) => `<option value="${c.id}" ${filter === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
      </select>
      <span class="spacer"></span>
      <span style="font-size:14px;color:#6b7268">Total tampil: <b>${formatRupiah(shown.reduce((s, t) => s + (t.kind === 'income' ? t.amount : -t.amount), 0))}</b></span>
    </div>
    <div id="tx-form-slot">${txFormHTML(state, monthId, null)}</div>
    ${shown.length === 0
      ? '<p class="empty">Belum ada transaksi di kategori ini bulan ini.</p>'
      : `<table><thead><tr><th>Tanggal</th><th>Catatan</th><th class="hide-m">Kategori</th><th class="num">Jumlah</th><th class="num">Aksi</th></tr></thead>
      <tbody>${shown.map(txRow).join('')}</tbody></table>`}
  </div>`;
}

export function budgetsView(state, monthId) {
  const budgets = budgetStatus(state, monthId);
  const totals = monthTotals(state, monthId);
  const totalBudget = budgets.reduce((s, b) => s + b.budget, 0);
  const totalUsed = budgets.reduce((s, b) => s + b.used, 0);
  return `
  <div class="page-head">
    <div><h1>Anggaran — ${monthLabel(monthId)}</h1>
    <p class="sub">Batas belanja tiap kategori. Total anggaran ${formatRupiah(totalBudget)}, terpakai ${formatRupiah(totalUsed)} (${totalBudget > 0 ? Math.round((totalUsed / totalBudget) * 100) : 0}%). Ubah angka anggaran kapan saja — batangnya langsung ikut berubah.</p></div>
  </div>
  <div class="grid grid-2">
    <div class="card">
      <h2>Per kategori</h2>
      ${budgets.map((b) => `
        <div class="budget-row">
          <div class="budget-top"><b><span class="catdot" style="background:${b.color}"></span>${esc(b.name)}</b>
            <span class="spent${b.pct > 1 ? ' over' : ''}">${formatRupiah(b.used)} / ${formatRupiah(b.budget)}</span></div>
          <div class="progress${b.pct > 1 ? ' over' : b.pct > 0.8 ? ' amber' : ''}"><i style="width:${Math.min(100, Math.round(b.pct * 100))}%"></i></div>
          <div style="display:flex;justify-content:space-between;font-size:13px;color:#6b7268">
            <span>${b.pct > 1 ? 'Lewat ' + formatRupiah(b.used - b.budget) : 'Sisa ' + formatRupiah(b.left)}</span>
            <span>${Math.round(b.pct * 100)}% terpakai</span></div>
          <div style="margin-top:8px;display:flex;gap:8px;align-items:center">
            <label style="font-size:13px;color:#6b7268">Ubah anggaran</label>
            <input type="number" min="0" step="50000" value="${b.budget}" data-budget-input="${b.id}" style="max-width:170px" aria-label="Anggaran ${esc(b.name)}">
            <button type="button" class="btn ghost small" data-budget-save="${b.id}">Simpan</button>
          </div>
        </div>`).join('')}
    </div>
    <div class="card">
      <h2>Kenapa anggaran ini?</h2>
      <p>Keluarga Santoso memakai aturan <b>50–30–20</b> sebagai patokan: sekitar 50% pemasukan untuk kebutuhan (rumah, belanja, tagihan, transportasi), 30% untuk keinginan (makan di luar, hiburan), dan 20% untuk tabungan &amp; tujuan.</p>
      <p>Bulan ini pemasukan ${formatRupiah(totals.income)}: kebutuhan memakai ${formatRupiah(budgets.filter((b) => ['belanja', 'rumah', 'transport', 'tagihan', 'pendidikan', 'kesehatan'].includes(b.id)).reduce((s, b) => s + b.used, 0))}, keinginan ${formatRupiah(budgets.filter((b) => ['makan', 'hiburan'].includes(b.id)).reduce((s, b) => s + b.used, 0))}.</p>
      <div class="tip"><b>Cara memakai:</b> kalau satu kategori lewat anggaran, jangan panik — geser dari kategori lain yang masih longgar, atau catat alasannya di transaksi supaya bulan depan anggarannya bisa disesuaikan.</div>
      <h2 style="margin-top:18px">Aturan main</h2>
      <p>Anggaran dihitung per bulan kalender dan mengikuti pemilih bulan di atas. Mengubah angka anggaran tidak mengubah transaksi yang sudah dicatat — hanya batasnya.</p>
    </div>
  </div>`;
}

export function goalsView(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <div class="page-head">
    <div><h1>Tujuan Tabungan</h1>
    <p class="sub">Terkumpul ${formatRupiah(totalSaved)} dari target ${formatRupiah(totalTarget)} (${totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0}%). Tambah dana dari sisa anggaran tiap bulan.</p></div>
    <button class="btn" type="button" id="goal-new">+ Tujuan baru</button>
  </div>
  <div class="grid grid-2">
    <div>
      ${state.goals.map((g) => {
        const pct = g.target > 0 ? Math.min(100, Math.round((g.saved / g.target) * 100)) : 0;
        return `<div class="goal">
          <h3>${esc(g.name)} <span class="target">${pct}%</span></h3>
          <div class="big">${formatRupiah(g.saved)} <span class="target">dari ${formatRupiah(g.target)}</span></div>
          <div class="progress${pct >= 100 ? '' : pct >= 75 ? ' amber' : ''}"><i style="width:${pct}%"></i></div>
          <p style="font-size:14px;color:#6b7268;margin:8px 0 10px">${esc(g.note || '')} Kurang ${formatRupiah(Math.max(0, g.target - g.saved))} lagi.</p>
          <form class="goal-add" data-goal="${g.id}" style="display:flex;gap:8px;flex-wrap:wrap">
            <input type="number" name="amount" min="10000" step="10000" required placeholder="Tambah dana (Rp)" style="max-width:220px" aria-label="Tambah dana ke ${esc(g.name)}">
            <button class="btn small" type="submit">Tambah dana</button>
          </form>
        </div>`;
      }).join('')}
    </div>
    <div class="card">
      <h2>Buat tujuan baru</h2>
      <form id="goal-form">
        <label class="f"><span>Nama tujuan</span><input type="text" name="name" required maxlength="60" placeholder="cth. Umrah keluarga"></label>
        <div class="row">
          <label class="f"><span>Target (Rp)</span><input type="number" name="target" min="100000" step="50000" required placeholder="10000000"></label>
          <label class="f"><span>Sudah terkumpul (Rp)</span><input type="number" name="saved" min="0" step="50000" value="0"></label>
        </div>
        <label class="f"><span>Catatan</span><input type="text" name="note" maxlength="120" placeholder="cth. Berangkat 2027"></label>
        <div class="form-actions"><button class="btn" type="submit">Simpan tujuan</button></div>
      </form>
      <h2 style="margin-top:20px">Tips menabung keluarga</h2>
      <p>• Sisihkan tabungan di <b>awal gajian</b>, bukan dari sisa belanja — yang tersisa biasanya nol.</p>
      <p>• Satu tujuan satu rekening: Dana Darurat jangan dicampur dengan dana liburan.</p>
      <p>• Rayakan tiap 25%: kalau Dana Darurat tembus 50%, makan malam keluarga jadi hadiahnya.</p>
    </div>
  </div>`;
}
