import { useState } from 'react';
import { Pencil, Trash2, ArrowUpRight, ArrowDownRight, AlertTriangle, X } from 'lucide-react';
import { useApp, useFilteredTransactions } from '../../context/AppContext';
import { CATEGORY_COLORS, ROLES } from '../../data/mockData';
import * as api from '../../services/api';
import TransactionModal from './TransactionModal';
import TransactionFilters from './TransactionFilters';
import TransactionActions from './TransactionActions';
import EmptyState from '../ui/EmptyState';
import Spinner from '../ui/Spinner';

const PAGE_SIZE = 10;

export default function TransactionTable() {
  const { state, dispatch } = useApp();
  const isAdmin = state.role === ROLES.ADMIN;
  const filtered = useFilteredTransactions();

  // FLAW: page is NOT reset when filters change — could show empty page
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // Per-row operation loading (add/edit/delete)
  const [opLoading, setOpLoading] = useState(false);
  const [opError, setOpError] = useState(null);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // ── Handlers using mock API ────────────────────────────────────────────
  const handleSave = async (formData, isEditing) => {
    setOpLoading(true);
    setOpError(null);
    try {
      if (isEditing) {
        const updated = await api.editTransaction(formData.id, formData);
        dispatch({ type: 'UPDATE_TRANSACTION', payload: updated });
      } else {
        const created = await api.addTransaction(formData);
        dispatch({ type: 'ADD_TRANSACTION', payload: created });
      }
      setModal(null);
    } catch (err) {
      // Show error inside modal — don't close it
      setOpError(err.message || 'Something went wrong. Try again.');
    } finally {
      setOpLoading(false);
    }
  };

  const handleDelete = async (id) => {
    // FLAW: button is not disabled during the request — fast double-click
    // could theoretically fire twice (delete button stays clickable)
    setOpLoading(true);
    setOpError(null);
    try {
      await api.removeTransaction(id);
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
      setDeleteId(null);
    } catch (err) {
      setOpError(err.message || 'Delete failed. Please try again.');
      setDeleteId(null);
    } finally {
      setOpLoading(false);
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">

      {/* Global API error banner (auto-dismissed after 5s) */}
      {(opError || state.apiError) && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-accent-rose/10 border border-accent-rose/20 text-accent-rose text-sm animate-slide-up">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <span className="flex-1">{opError || state.apiError}</span>
          <button
            onClick={() => {
              setOpError(null);
              dispatch({ type: 'CLEAR_API_ERROR' });
            }}
            className="shrink-0 hover:opacity-70 transition-opacity"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <TransactionFilters resultCount={filtered.length} />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <TransactionActions />
        {isAdmin && (
          <button
            id="add-transaction"
            onClick={() => setModal('add')}
            className="btn-primary"
            disabled={opLoading}
          >
            + Add Transaction
          </button>
        )}
      </div>

      {/* Initial loading state */}
      {state.loading ? (
        <div className="glass-card flex items-center justify-center py-20 gap-3">
          <Spinner size="lg" />
          <span className="text-white/40 text-sm">Fetching transactions…</span>
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          {filtered.length === 0 ? (
            <EmptyState message="No transactions match your filters." />
          ) : (
            <>
              {/* Desktop table */}
              <div className="overflow-x-auto hidden sm:block">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/5 text-left">
                      {['Date', 'Description', 'Category', 'Type', 'Amount', ...(isAdmin ? ['Actions'] : [])].map((h) => (
                        <th key={h} className="px-5 py-3.5 text-xs font-semibold text-white/30 uppercase tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((t) => (
                      <tr key={t.id} className="table-row">
                        <td className="px-5 py-3 text-white/50 text-xs whitespace-nowrap">{t.date}</td>
                        <td className="px-5 py-3">
                          <span className="text-white text-sm font-medium">{t.description}</span>
                        </td>
                        <td className="px-5 py-3">
                          <span className="flex items-center gap-2 text-xs text-white/60">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ background: CATEGORY_COLORS[t.category] || '#94a3b8' }}
                            />
                            {t.category}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`badge ${t.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                            {t.type === 'income' ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                            {t.type}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`font-bold text-sm ${t.type === 'income' ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                            {t.type === 'income' ? '+' : '−'}${t.amount.toLocaleString()}
                          </span>
                        </td>
                        {isAdmin && (
                          <td className="px-5 py-3">
                            <div className="flex gap-2">
                              <button
                                id={`edit-${t.id}`}
                                onClick={() => setModal(t)}
                                className="p-1.5 rounded-lg hover:bg-white/5 text-white/30 hover:text-accent-blue transition-all"
                                title="Edit"
                              >
                                <Pencil size={14} />
                              </button>
                              <button
                                id={`delete-${t.id}`}
                                onClick={() => setDeleteId(t.id)}
                                className="p-1.5 rounded-lg hover:bg-accent-rose/10 text-white/30 hover:text-accent-rose transition-all"
                                title="Delete"
                                // FLAW: no disabled state during opLoading — intentional
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="sm:hidden divide-y divide-white/5">
                {paginated.map((t) => (
                  <div key={t.id} className="px-4 py-3 flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl shrink-0 flex items-center justify-center"
                      style={{ background: (CATEGORY_COLORS[t.category] || '#94a3b8') + '22' }}
                    >
                      <span className="w-2 h-2 rounded-full" style={{ background: CATEGORY_COLORS[t.category] || '#94a3b8' }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{t.description}</p>
                      <p className="text-xs text-white/30">{t.category} · {t.date}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-bold ${t.type === 'income' ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                        {t.type === 'income' ? '+' : '−'}${t.amount.toLocaleString()}
                      </p>
                      {isAdmin && (
                        <div className="flex gap-1 justify-end mt-1">
                          <button onClick={() => setModal(t)} className="p-1 rounded text-white/30 hover:text-accent-blue">
                            <Pencil size={11} />
                          </button>
                          <button onClick={() => setDeleteId(t.id)} className="p-1 rounded text-white/30 hover:text-accent-rose">
                            <Trash2 size={11} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-5 py-3 border-t border-white/5">
                  <span className="text-xs text-white/30">
                    Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
                  </span>
                  <div className="flex gap-1">
                    <button
                      id="pagination-prev"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-3 py-1 rounded-lg text-xs font-medium text-white/40 hover:text-white hover:bg-dark-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      ← Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                      <button
                        key={n}
                        id={`pagination-${n}`}
                        onClick={() => setPage(n)}
                        className={`w-7 h-7 rounded-lg text-xs font-semibold transition-all ${
                          n === page ? 'bg-accent-purple text-white' : 'text-white/40 hover:text-white hover:bg-dark-600'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                    <button
                      id="pagination-next"
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="px-3 py-1 rounded-lg text-xs font-medium text-white/40 hover:text-white hover:bg-dark-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Add / Edit Modal */}
      {(modal === 'add' || (modal && modal !== 'add')) && (
        <TransactionModal
          onClose={() => { setModal(null); setOpError(null); }}
          initial={modal === 'add' ? undefined : modal}
          onSave={handleSave}
          loading={opLoading}
          error={opError}
        />
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-dark-700 border border-white/10 rounded-2xl shadow-modal p-6 w-full max-w-sm animate-slide-up text-center">
            <div className="w-12 h-12 rounded-full bg-accent-rose/10 flex items-center justify-center mx-auto mb-4">
              <Trash2 size={22} className="text-accent-rose" />
            </div>
            <h3 className="text-base font-semibold text-white mb-1">Delete Transaction?</h3>
            <p className="text-sm text-white/40 mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button id="delete-cancel" onClick={() => setDeleteId(null)} className="btn-secondary flex-1 justify-center">
                Cancel
              </button>
              <button
                id="delete-confirm"
                onClick={() => handleDelete(deleteId)}
                className="flex-1 py-2 rounded-xl bg-accent-rose hover:bg-rose-500 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {opLoading ? <Spinner size="sm" /> : null}
                {opLoading ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
