/* Central Local Storage data layer. Replace this file with API calls when connecting a real cloud database. */
const STORAGE_KEY = 'sharedHomeBudget.v1';

const defaultState = {
  user: { username: 'alon-lior', darkMode: false },
  incomes: [
    { id: crypto.randomUUID(), name: 'הכנסה של אלון', amount: 9000, type: 'fixed', date: new Date().toISOString().slice(0,10) },
    { id: crypto.randomUUID(), name: 'הכנסה של ליאור', amount: 7500, type: 'fixed', date: new Date().toISOString().slice(0,10) }
  ],
  expenses: [
    { id: crypto.randomUUID(), name: 'קניות לבית', category: 'מזון', amount: 950, date: new Date().toISOString().slice(0,10) },
    { id: crypto.randomUUID(), name: 'טלוויזיה ואינטרנט', category: 'מדיה ותקשורת', amount: 230, date: new Date().toISOString().slice(0,10) }
  ],
  savings: [
    { id: crypto.randomUUID(), owner: 'אלון', name: 'חיסכון אישי', amount: 2500, date: new Date().toISOString().slice(0,10) },
    { id: crypto.randomUUID(), owner: 'ליאור', name: 'חיסכון אישי', amount: 1800, date: new Date().toISOString().slice(0,10) }
  ],
  snapshots: []
};

function getState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultState));
    return structuredClone(defaultState);
  }
  return JSON.parse(raw);
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function addRecord(collection, record) {
  const state = getState();
  state[collection].push({ id: crypto.randomUUID(), ...record });
  saveState(state);
}

function deleteRecord(collection, id) {
  const state = getState();
  state[collection] = state[collection].filter(item => item.id !== id);
  saveState(state);
}

function formatCurrency(value) {
  return new Intl.NumberFormat('he-IL', { style: 'currency', currency: 'ILS', maximumFractionDigits: 0 }).format(value || 0);
}

function sumBy(items, key = 'amount') {
  return items.reduce((sum, item) => sum + Number(item[key] || 0), 0);
}

function groupByCategory(expenses) {
  return expenses.reduce((map, item) => {
    map[item.category] = (map[item.category] || 0) + Number(item.amount || 0);
    return map;
  }, {});
}

function createMonthlySnapshot(manual = false) {
  const state = getState();
  const now = new Date();
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const exists = state.snapshots.some(snapshot => snapshot.monthKey === monthKey);
  if (exists && !manual) return;

  state.snapshots.push({
    id: crypto.randomUUID(),
    monthKey,
    createdAt: now.toISOString(),
    incomes: structuredClone(state.incomes),
    expenses: structuredClone(state.expenses),
    savings: structuredClone(state.savings)
  });
  saveState(state);
}

/* Browser tabs are not guaranteed to be open at the last minute of the month, so this checks on every visit. */
function autoSnapshotCheck() {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const isLastDay = tomorrow.getDate() === 1;
  const isLastMinute = now.getHours() === 23 && now.getMinutes() >= 59;
  if (isLastDay && isLastMinute) createMonthlySnapshot(false);
}

autoSnapshotCheck();
