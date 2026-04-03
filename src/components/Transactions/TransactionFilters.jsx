import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';

export default function TransactionFilters({ resultCount }) {
  const { state, dispatch } = useApp();
  const { filters } = state;

  const set = (key, value) => dispatch({ type: 'SET_FILTER', key, value });
  const reset = () => dispatch({ type: 'RESET_FILTERS' });

  const hasActiveFilters =
    filters.search || filters.type !== 'all' || filters.category !== 'all' ||
    filters.dateFrom || filters.dateTo;

  return (
    <div className="glass-card p-4 space-y-3">
      {/* Top row: search + sort */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
          <input
            id="filter-search"
            className="input-field pl-9"
            placeholder="Search transactions…"
            value={filters.search}
            onChange={(e) => set('search', e.target.value)}
          />
          {filters.search && (
            <button
              onClick={() => set('search', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Sort by */}
        <div className="relative shrink-0">
          <select
            id="filter-sort"
            className="select-field pr-8 min-w-[140px]"
            value={filters.sortBy}
            onChange={(e) => set('sortBy', e.target.value)}
          >
            <option value="date">Sort: Date</option>
            <option value="amount">Sort: Amount</option>
            <option value="category">Sort: Category</option>
          </select>
          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
        </div>

        {/* Sort direction */}
        <button
          id="filter-sort-dir"
          onClick={() => set('sortDir', filters.sortDir === 'desc' ? 'asc' : 'desc')}
          className="btn-secondary shrink-0 px-3"
          title="Toggle sort direction"
        >
          <SlidersHorizontal size={14} />
          {filters.sortDir === 'desc' ? '↓ Newest' : '↑ Oldest'}
        </button>
      </div>

      {/* Bottom row: type, category, date range, reset */}
      <div className="flex flex-wrap gap-2 items-center">
        {/* Type */}
        <div className="flex gap-1 bg-dark-600 rounded-xl p-0.5">
          {['all', 'income', 'expense'].map((t) => (
            <button
              key={t}
              id={`filter-type-${t}`}
              onClick={() => set('type', t)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-all ${
                filters.type === t
                  ? 'bg-accent-purple text-white'
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              {t === 'all' ? 'All Types' : t}
            </button>
          ))}
        </div>

        {/* Category */}
        <div className="relative">
          <select
            id="filter-category"
            className="select-field pr-7 text-xs py-1.5 min-w-[130px]"
            value={filters.category}
            onChange={(e) => set('category', e.target.value)}
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <ChevronDown size={11} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
        </div>

        {/* Date from */}
        <input
          id="filter-date-from"
          type="date"
          className="input-field text-xs py-1.5 w-auto"
          placeholder="From"
          value={filters.dateFrom}
          title="Date from"
          onChange={(e) => set('dateFrom', e.target.value)}
        />
        <span className="text-white/20 text-xs">—</span>
        <input
          id="filter-date-to"
          type="date"
          className="input-field text-xs py-1.5 w-auto"
          placeholder="To"
          value={filters.dateTo}
          title="Date to"
          onChange={(e) => set('dateTo', e.target.value)}
        />

        {/* Reset */}
        {hasActiveFilters && (
          <button id="filter-reset" onClick={reset} className="btn-danger ml-auto">
            <X size={12} /> Reset
          </button>
        )}

        {/* Count */}
        <span className="text-xs text-white/30 ml-auto">
          {resultCount} result{resultCount !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  );
}
