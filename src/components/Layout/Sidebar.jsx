import { LayoutDashboard, ArrowLeftRight, Lightbulb, Sun, Moon, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export default function Sidebar({ darkMode, toggleDark, mobileOpen, onClose }) {
  const { state, dispatch } = useApp();

  const navigate = (page) => {
    dispatch({ type: 'SET_PAGE', payload: page });
    onClose?.();
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full w-64 z-50 flex flex-col
          bg-dark-800 border-r border-white/5
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center shadow-glow-purple shrink-0">
            <TrendingUp size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white leading-tight">FinanceIQ</h1>
            <p className="text-[10px] text-white/30 leading-tight">Personal Finance</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="text-[10px] font-semibold text-white/20 uppercase tracking-widest px-3 mb-3">Menu</p>
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`nav-${id}`}
              onClick={() => navigate(id)}
              className={`w-full ${state.activePage === id ? 'nav-item-active' : 'nav-item-inactive'}`}
            >
              <Icon size={17} />
              <span>{label}</span>
              {state.activePage === id && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-purple-light" />
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 space-y-2">
          {/* Dark mode toggle */}
          <button
            id="toggle-dark-mode"
            onClick={toggleDark}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-white/80 hover:bg-dark-600 transition-all duration-200"
          >
            {darkMode ? <Sun size={16} className="text-accent-amber" /> : <Moon size={16} className="text-accent-purple-light" />}
            {darkMode ? 'Light Mode' : 'Dark Mode'}
            <span className={`ml-auto w-9 h-5 rounded-full border transition-all duration-300 flex items-center px-0.5 ${darkMode ? 'bg-accent-amber/20 border-accent-amber/30' : 'bg-accent-purple/20 border-accent-purple/30'}`}>
              <span className={`w-4 h-4 rounded-full transition-all duration-300 ${darkMode ? 'translate-x-4 bg-accent-amber' : 'bg-accent-purple-light'}`} />
            </span>
          </button>

          {/* User */}
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-dark-700/50">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-xs font-bold shrink-0">
              JD
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">John Doe</p>
              <p className="text-[10px] text-white/30 truncate">john@example.com</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
