// store.js — state, persistence and month math. One job: the household's data.
// Everything lives in localStorage; nothing leaves the browser.
import { CATEGORIES, DEFAULT_BUDGETS, DEFAULT_GOALS, SEED_TRANSACTIONS } from './data.js';

const KEY = 'dompet-keluarga-v1';

function seed() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: { ...DEFAULT_BUDGETS },
    goals: DEFAULT_GOALS.map((g) => ({ ...g })),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !parsed.budgets || !Array.isArray(parsed.goals)) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function resetState() {
  const fresh = seed();
  saveState(fresh);
  return fresh;
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: 'Lainnya', color: '#6b7268', kind: 'expense' };
}

export function monthOf(dateStr) {
  return dateStr.slice(0, 7);
}

export function monthTransactions(state, monthId) {
  return state.transactions
    .filter((t) => monthOf(t.date) === monthId)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function monthTotals(state, monthId) {
  const txs = state.transactions.filter((t) => monthOf(t.date) === monthId);
  let income = 0;
  let expense = 0;
  for (const t of txs) {
    if (t.kind === 'income') income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, remaining: income - expense, count: txs.length };
}

export function spendingByCategory(state, monthId) {
  const totals = new Map();
  for (const t of state.transactions) {
    if (t.kind !== 'expense' || monthOf(t.date) !== monthId) continue;
    totals.set(t.category, (totals.get(t.category) || 0) + t.amount);
  }
  return [...totals.entries()]
    .map(([id, amount]) => ({ ...categoryById(id), amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function budgetStatus(state, monthId) {
  const spent = new Map();
  for (const t of state.transactions) {
    if (t.kind !== 'expense' || monthOf(t.date) !== monthId) continue;
    spent.set(t.category, (spent.get(t.category) || 0) + t.amount);
  }
  return CATEGORIES.filter((c) => c.kind === 'expense')
    .map((c) => {
      const budget = state.budgets[c.id] || 0;
      const used = spent.get(c.id) || 0;
      return { ...c, budget, used, left: budget - used, pct: budget > 0 ? used / budget : 0 };
    })
    .sort((a, b) => b.pct - a.pct);
}

export function addTransaction(state, tx) {
  const id = 't-' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
  state.transactions.push({ id, ...tx });
  saveState(state);
  return id;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function updateTransaction(state, id, patch) {
  const tx = state.transactions.find((t) => t.id === id);
  if (tx) Object.assign(tx, patch);
  saveState(state);
}

export function setBudget(state, categoryId, amount) {
  state.budgets[categoryId] = amount;
  saveState(state);
}

export function addToGoal(state, goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (goal) goal.saved = Math.min(goal.target, Math.max(0, goal.saved + amount));
  saveState(state);
}

export function addGoal(state, goal) {
  const id = 'g-' + Date.now().toString(36);
  state.goals.push({ id, saved: 0, ...goal });
  saveState(state);
  return id;
}

export function formatRupiah(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return d + ' ' + months[m - 1] + ' ' + y;
}
