// charts.js — hand-drawn SVG charts. One job: turn numbers into pictures.
// No chart library, no canvas images: pure SVG built from the data.
import { formatRupiah } from './store.js';

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function donutSlice(cx, cy, rOuter, rInner, startAngle, endAngle) {
  const [x1, y1] = polar(cx, cy, rOuter, startAngle);
  const [x2, y2] = polar(cx, cy, rOuter, endAngle);
  const [x3, y3] = polar(cx, cy, rInner, endAngle);
  const [x4, y4] = polar(cx, cy, rInner, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rInner} ${rInner} 0 ${large} 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
}

export function donutChart(slices, total) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  let angle = 0;
  let paths = '';
  for (const s of slices) {
    const sweep = total > 0 ? (s.amount / total) * 360 : 0;
    if (sweep <= 0) continue;
    if (sweep >= 359.99) {
      paths += `<circle cx="${cx}" cy="${cy}" r="78" fill="none" stroke="${s.color}" stroke-width="34"/>`;
    } else {
      paths += `<path d="${donutSlice(cx, cy, 95, 61, angle, angle + sweep)}" fill="${s.color}"><title>${s.name}: ${formatRupiah(s.amount)}</title></path>`;
    }
    angle += sweep;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Diagram lingkaran pengeluaran per kategori">
    ${paths}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-centre" font-size="19">${formatRupiah(total)}</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#6b7268">total belanja</text>
  </svg>`;
}

export function trendBars(months) {
  // months: [{label, income, expense}] — grouped bars, income green, expense red.
  const max = Math.max(...months.flatMap((m) => [m.income, m.expense]), 1);
  const W = 460;
  const H = 190;
  const base = H - 28;
  const groupW = W / months.length;
  const barW = 34;
  let out = '';
  months.forEach((m, i) => {
    const gx = i * groupW + groupW / 2;
    const hIn = Math.max(3, (m.income / max) * (H - 60));
    const hEx = Math.max(3, (m.expense / max) * (H - 60));
    out += `<rect x="${(gx - barW - 4).toFixed(1)}" y="${(base - hIn).toFixed(1)}" width="${barW}" height="${hIn.toFixed(1)}" rx="4" fill="#1d5c3f"><title>${m.label} pemasukan ${formatRupiah(m.income)}</title></rect>`;
    out += `<rect x="${(gx + 4).toFixed(1)}" y="${(base - hEx).toFixed(1)}" width="${barW}" height="${hEx.toFixed(1)}" rx="4" fill="#b3402e"><title>${m.label} pengeluaran ${formatRupiah(m.expense)}</title></rect>`;
    out += `<text x="${gx.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="13" fill="#22301f">${m.label}</text>`;
  });
  out += `<line x1="0" y1="${base}" x2="${W}" y2="${base}" stroke="#ddd6c4" stroke-width="1"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik batang pemasukan dan pengeluaran per bulan">${out}</svg>
  <p style="font-size:13px;color:#6b7268;margin:6px 0 0"><span style="color:#1d5c3f">■</span> Pemasukan &nbsp; <span style="color:#b3402e">■</span> Pengeluaran</p>`;
}
