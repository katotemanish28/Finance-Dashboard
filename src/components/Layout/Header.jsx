import { useApp } from '../../context/AppContext';
import RoleSwitcher from '../ui/RoleSwitcher';
import { Bell, Menu, TrendingUp } from 'lucide-react';

const PAGE_TITLES = {
  dashboard: { title: 'Dashboard', sub: 'Your financial overview at a glance' },
  transactions: { title: 'Transactions', sub: 'Browse and manage your financial records' },
  insights: { title: 'Insights', sub: 'Patterns and intelligence from your spending' },
};

export default function Header({ onMenuClick }) {
  const { state } = useApp();
  const info = PAGE_TITLES[state.activePage] || PAGE_TITLES.dashboard;

  return (
    <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b border-white/5 bg-dark-800/70 backdrop-blur-sm sticky top-0 z-30">
      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          id="mobile-menu-open"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl hover:bg-dark-600 text-white/50 hover:text-white transition-colors"
        >
          <Menu size={18} />
        </button>

        {/* Mobile logo */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
            <TrendingUp size={13} className="text-white" />
          </div>
          <span className="text-xs font-bold text-white">FinanceIQ</span>
        </div>

        {/* Desktop title */}
        <div className="hidden lg:block">
          <h2 className="text-base font-semibold text-white leading-tight">{info.title}</h2>
          <p className="text-xs text-white/35">{info.sub}</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 sm:gap-3">
        <RoleSwitcher />
        <button
          id="header-notifications"
          className="relative p-2 rounded-xl bg-dark-600 hover:bg-dark-500 border border-white/5 transition-colors"
          title="Notifications"
        >
          <Bell size={16} className="text-white/60" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent-purple rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-xs font-bold shadow-glow-purple select-none">
          JD
        </div>
      </div>
    </header>
  );
}
