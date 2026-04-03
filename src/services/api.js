import * as server from './mockServer';

export const fetchTransactions = () => server.getTransactions();
export const fetchSummary      = () => server.getSummary();
export const addTransaction    = (payload) => server.createTransaction(payload);
export const editTransaction   = (id, payload) => server.updateTransaction(id, payload);
export const removeTransaction = (id) => server.deleteTransaction(id);
export const resetData         = () => server.resetToDefaults();
