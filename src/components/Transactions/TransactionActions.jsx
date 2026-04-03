import { useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { useApp, useFilteredTransactions } from '../../context/AppContext';
import { ROLES } from '../../data/mockData';
import * as api from '../../services/api';
import Spinner from '../ui/Spinner';

function exportCSV(transactions) {
  const header = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map((t) => [
    t.date, `"${t.description}"`, t.category, t.type, t.amount,
  ]);
  const csv = [header, ...rows].map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;

  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  
  setTimeout(() => URL.revokeObjectURL(url), 150);
}

export default function TransactionActions() {
  const { state, dispatch } = useApp();
  const isAdmin = state.role === ROLES.ADMIN;
  const filtered = useFilteredTransactions();
  const [resetting, setResetting] = useState(false);

  const handleReset = async () => {
    if (!confirm('Reset all transactions to default data?')) return;
    setResetting(true);
    try {
      const data = await api.resetData();
      dispatch({ type: 'SET_TRANSACTIONS', payload: data });
    } catch (err) {
      dispatch({ type: 'SET_API_ERROR', message: err.message || 'Reset failed' });
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        id="export-csv"
        onClick={() => exportCSV(filtered)}
        className="btn-secondary text-xs py-1.5 px-3"
        title="Export filtered transactions to CSV"
      >
        <Download size={13} />
        Export CSV
      </button>

      {isAdmin && (
        <button
          id="reset-data"
          onClick={handleReset}
          disabled={resetting}
          className="btn-secondary text-xs py-1.5 px-3 text-white/40 hover:text-accent-rose disabled:opacity-50"
          title="Reset to default dataset"
        >
          {resetting ? <Spinner size="sm" /> : <RotateCcw size={13} />}
          {resetting ? 'Resetting…' : 'Reset Data'}
        </button>
      )}
    </div>
  );
}
