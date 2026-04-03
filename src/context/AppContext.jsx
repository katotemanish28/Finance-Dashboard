import { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS, ROLES } from '../data/mockData';
import * as api from '../services/api';

const AppContext = createContext(null);

const STORAGE_KEY_ROLE = 'finance_dashboard_role';

const loadRole = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ROLE);
    return raw ? JSON.parse(raw) : ROLES.ADMIN;
  } catch {
    return ROLES.ADMIN;
  }
};

const initialState = {
  transactions: [],
  role: loadRole(),
  filters: {
    search: '',
    type: 'all',
    category: 'all',
    dateFrom: '',
    dateTo: '',
    sortBy: 'date',
    sortDir: 'desc',
  },
  activePage: 'dashboard',
  loading: false,
  apiError: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };

    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.key]: action.value },
      };

    case 'RESET_FILTERS':
      return { ...state, filters: { ...initialState.filters } };

    case 'FETCH_START':
      return { ...state, loading: true, apiError: null };

    case 'FETCH_SUCCESS':
      return { ...state, loading: false, transactions: action.payload };

    case 'FETCH_ERROR':
      return { ...state, loading: false, apiError: action.message };

    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
        apiError: null,
      };

    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
        apiError: null,
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
        apiError: null,
      };

    case 'SET_PAGE':
      return { ...state, activePage: action.payload };

    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload };

    case 'SET_API_ERROR':
      return { ...state, apiError: action.message };

    case 'CLEAR_API_ERROR':
      return { ...state, apiError: null };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ROLE, JSON.stringify(state.role));
  }, [state.role]);

  useEffect(() => {
    dispatch({ type: 'FETCH_START' });
    api
      .fetchTransactions()
      .then((data) => dispatch({ type: 'FETCH_SUCCESS', payload: data }))
      .catch((err) =>
        dispatch({ type: 'FETCH_ERROR', message: err.message || 'Failed to load transactions' })
      );
  }, []);

  useEffect(() => {
    if (!state.apiError) return;
    const t = setTimeout(() => dispatch({ type: 'CLEAR_API_ERROR' }), 5000);
    return () => clearTimeout(t);
  }, [state.apiError]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function useFilteredTransactions() {
  const { state } = useApp();
  const { transactions, filters } = state;

  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  if (filters.type !== 'all') result = result.filter((t) => t.type === filters.type);
  if (filters.category !== 'all') result = result.filter((t) => t.category === filters.category);
  if (filters.dateFrom) result = result.filter((t) => t.date >= filters.dateFrom);
  if (filters.dateTo) result = result.filter((t) => t.date <= filters.dateTo);

  result.sort((a, b) => {
    let cmp = 0;
    if (filters.sortBy === 'date') cmp = a.date.localeCompare(b.date);
    else if (filters.sortBy === 'amount') cmp = a.amount - b.amount;
    else if (filters.sortBy === 'category') cmp = a.category.localeCompare(b.category);
    return filters.sortDir === 'desc' ? -cmp : cmp;
  });

  return result;
}

export function useSummaryStats(transactions) {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  const balance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : 0;

  return { totalIncome, totalExpenses, balance, savingsRate };
}
