import { INITIAL_TRANSACTIONS } from '../data/mockData';

const STORAGE_KEY = 'finance_dashboard_transactions';

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_TRANSACTIONS;
  } catch {
    return INITIAL_TRANSACTIONS;
  }
}

let _db = loadInitial();
let _idCounter = 200;

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_db));
  } catch {}
}

function delay(min = 200, max = 600) {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function maybeFailWrite() {
  if (Math.random() < 0.08) {
    throw new Error('Server error: request failed. Please try again.');
  }
}

export async function getTransactions() {
  await delay(300, 700);
  return [..._db];
}

export async function getSummary() {
  await delay(150, 400);
  const totalIncome = _db.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = _db.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : '0.0';
  return { totalIncome, totalExpenses, balance, savingsRate };
}

export async function createTransaction(payload) {
  await delay(300, 600);
  maybeFailWrite();
  const newTxn = {
    ...payload,
    id: `txn-api-${++_idCounter}`,
    amount: parseFloat(parseFloat(payload.amount).toFixed(2)),
  };
  _db = [newTxn, ..._db];
  persist();
  return { ...newTxn };
}

export async function updateTransaction(id, payload) {
  await delay(300, 600);
  maybeFailWrite();
  const idx = _db.findIndex((t) => t.id === id);
  if (idx === -1) throw new Error(`Transaction ${id} not found`);
  const updated = { ...payload, id };
  _db = _db.map((t) => (t.id === id ? updated : t));
  persist();
  return { ...updated };
}

export async function deleteTransaction(id) {
  await delay(200, 500);
  maybeFailWrite();
  const exists = _db.some((t) => t.id === id);
  if (!exists) throw new Error(`Transaction ${id} not found`);
  _db = _db.filter((t) => t.id !== id);
  persist();
  return { success: true, id };
}

export async function resetToDefaults() {
  await delay(200, 400);
  _db = [...INITIAL_TRANSACTIONS];
  persist();
  return [..._db];
}
