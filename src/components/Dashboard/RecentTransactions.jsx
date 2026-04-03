import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORY_COLORS } from '../../data/mockData';

export default function RecentTransactions() {
  const { state, dispatch } = useApp();
  const recent = [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Recent Transactions</h3>
          <p className="text-xs text-white/30 mt-0.5">Latest activity</p>
        </div>
        <button
          id="view-all-transactions"
          onClick={() => dispatch({ type: 'SET_PAGE', payload: 'transactions' })}
          className="text-xs text-accent-purple-light hover:text-accent-blue transition-colors font-medium"
        >
          View all →
        </button>
      </div>

      {recent.length === 0 ? (
        <div className="flex items-center justify-center h-32">
          <p className="text-white/30 text-sm">No transactions yet</p>
        </div>
      ) : (
        <div className="space-y-1">
          {recent.map((t) => (
            <div
              key={t.id}
              className="flex items-center gap-3 px-2 py-2.5 rounded-xl hover:bg-white/[0.02] transition-colors"
            >
              {/* Category dot */}
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: (CATEGORY_COLORS[t.category] || '#94a3b8') + '22' }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: CATEGORY_COLORS[t.category] || '#94a3b8' }}
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">{t.description}</p>
                <p className="text-[10px] text-white/30">{t.category} · {t.date}</p>
              </div>

              <div className={`flex items-center gap-0.5 text-sm font-semibold ${t.type === 'income' ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                {t.type === 'income' ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                ${t.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
