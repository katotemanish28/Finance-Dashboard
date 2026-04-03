import { useApp, useSummaryStats } from '../context/AppContext';
import SummaryCards from '../components/Dashboard/SummaryCards';
import IncomeExpenseChart from '../components/Dashboard/IncomeExpenseChart';
import CategoryPieChart from '../components/Dashboard/CategoryPieChart';
import RecentTransactions from '../components/Dashboard/RecentTransactions';
import Spinner from '../components/ui/Spinner';

export default function DashboardPage() {
  const { state } = useApp();
  const { transactions, loading } = state;
  const stats = useSummaryStats(transactions);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* loading indicator */}
      {loading && (
        <div className="flex items-center gap-2 text-xs text-white/40 px-1">
          <Spinner size="sm" />
          <span>Loading your financial data…</span>
        </div>
      )}

      <SummaryCards {...stats} />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <IncomeExpenseChart transactions={transactions} />
        </div>
        <div className="lg:col-span-2">
          <CategoryPieChart transactions={transactions} />
        </div>
      </div>

      <RecentTransactions />
    </div>
  );
}
