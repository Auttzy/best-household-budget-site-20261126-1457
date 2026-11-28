// main.js — wiring. One job: routes, forms and buttons.
// Hash routes: #/ (dashboard), #/transaksi, #/anggaran, #/tujuan.
// Month lives in the header select; state lives in localStorage (see store.js).
import { MONTHS } from './data.js';
import {
  addGoal, addToGoal, addTransaction, deleteTransaction, loadState,
  resetState, setBudget, updateTransaction,
} from './store.js';
import { budgetsView, dashboardView, goalsView, transactionsView } from './views.js';

const app = document.getElementById('app');
const monthSelect = document.getElementById('month-select');
let state = loadState();
let month = MONTHS[MONTHS.length - 1].id; // November 2026
let txFilter = 'semua';
let editingTx = null;

for (const m of MONTHS) {
  const opt = document.createElement('option');
  opt.value = m.id;
  opt.textContent = m.label;
  monthSelect.appendChild(opt);
}
monthSelect.value = month;

function currentRoute() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/transaksi')) return 'transaksi';
  if (hash.startsWith('#/anggaran')) return 'anggaran';
  if (hash.startsWith('#/tujuan')) return 'tujuan';
  return 'dashboard';
}

function render() {
  const route = currentRoute();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === route);
  });
  if (route === 'transaksi') app.innerHTML = transactionsView(state, month, txFilter);
  else if (route === 'anggaran') app.innerHTML = budgetsView(state, month);
  else if (route === 'tujuan') app.innerHTML = goalsView(state);
  else app.innerHTML = dashboardView(state, month);
  // Deep link: #/transaksi?baru opens the add-transaction form at once.
  if (route === 'transaksi' && location.hash.includes('?baru')) openTxForm();
  document.getElementById('foot-note').textContent =
    'Bulan aktif: ' + monthSelect.options[monthSelect.selectedIndex].textContent + '.';
  window.scrollTo(0, 0);
}

function openTxForm() {
  const form = document.getElementById('tx-form');
  if (form) form.classList.add('open');
}

monthSelect.addEventListener('change', () => {
  month = monthSelect.value;
  editingTx = null;
  render();
});

window.addEventListener('hashchange', () => {
  editingTx = null;
  render();
});

document.getElementById('reset-seed').addEventListener('click', () => {
  state = resetState();
  txFilter = 'semua';
  editingTx = null;
  render();
});

app.addEventListener('click', (ev) => {
  const t = ev.target;
  if (t.id === 'tx-new') {
    editingTx = null;
    render();
    openTxForm();
    return;
  }
  if (t.id === 'tx-cancel') {
    editingTx = null;
    render();
    return;
  }
  if (t.id === 'goal-new') {
    const form = document.getElementById('goal-form');
    if (form) form.querySelector('input').focus();
    return;
  }
  const del = t.closest('[data-del-tx]');
  if (del) {
    const tx = state.transactions.find((x) => x.id === del.dataset.delTx);
    if (tx && confirm('Hapus transaksi "' + tx.note + '" (' + tx.amount.toLocaleString('id-ID') + ')?')) {
      deleteTransaction(state, tx.id);
      render();
    }
    return;
  }
  const edit = t.closest('[data-edit-tx]');
  if (edit) {
    editingTx = state.transactions.find((x) => x.id === edit.dataset.editTx) || null;
    render();
    const form = document.getElementById('tx-form');
    if (form) {
      form.classList.add('open');
      form.querySelector('[name="note"]').focus();
    }
    return;
  }
  const save = t.closest('[data-budget-save]');
  if (save) {
    const input = document.querySelector(`[data-budget-input="${save.dataset.budgetSave}"]`);
    const amount = Math.max(0, Math.round(Number(input.value) || 0));
    setBudget(state, save.dataset.budgetSave, amount);
    render();
  }
});

app.addEventListener('change', (ev) => {
  if (ev.target.id === 'tx-filter') {
    txFilter = ev.target.value;
    render();
  }
});

app.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const form = ev.target;
  if (form.id === 'tx-form') {
    const data = new FormData(form);
    const tx = {
      kind: data.get('kind'),
      amount: Math.round(Number(data.get('amount')) || 0),
      date: data.get('date'),
      category: data.get('category'),
      note: String(data.get('note') || '').trim(),
    };
    if (tx.amount <= 0 || !tx.date || !tx.note) return;
    const id = data.get('tx-id');
    if (id) updateTransaction(state, id, tx);
    else addTransaction(state, tx);
    if (tx.date.slice(0, 7) !== month) {
      month = tx.date.slice(0, 7);
      if (!MONTHS.some((m) => m.id === month)) {
        const label = new Date(tx.date + 'T00:00:00').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
        MONTHS.push({ id: month, label: label.charAt(0).toUpperCase() + label.slice(1) });
        const opt = document.createElement('option');
        opt.value = month;
        opt.textContent = MONTHS[MONTHS.length - 1].label;
        monthSelect.appendChild(opt);
      }
      monthSelect.value = month;
    }
    editingTx = null;
    render();
    return;
  }
  if (form.id === 'goal-form') {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const target = Math.round(Number(data.get('target')) || 0);
    if (!name || target <= 0) return;
    addGoal(state, {
      name,
      target,
      saved: Math.max(0, Math.round(Number(data.get('saved')) || 0)),
      note: String(data.get('note') || '').trim(),
    });
    render();
    return;
  }
  const goalForm = form.closest('.goal-add');
  if (goalForm) {
    const data = new FormData(goalForm);
    const amount = Math.round(Number(data.get('amount')) || 0);
    if (amount > 0) addToGoal(state, goalForm.dataset.goal, amount);
    render();
  }
});

render();
