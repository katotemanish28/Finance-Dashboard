import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts';
import { TrendingUp, TrendingDown, Trophy, AlertTriangle, DollarSign, Calendar } from 'lucide-react';
import { useApp, useSummaryStats } from '../context/AppContext';
import { CATEGORY_COLORS } from '../data/mockData';

/* ─── Helpers ─── */
function buildMonthly(transactions) {
  const map = {};
  transactions.forEach(({ date, amount, type }) => {
    const month = date.slice(0, 7);
    if (!map[month]) map[month] = { month, income: 0, expenses: 0 };
    if (type === 'income') map[month].income += amount;
    else map[month].expenses += amount;
  });
  return Object.values(map)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((d) => ({
      ...d,
      label: new Date(d.month + '-01').toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      balance: d.income - d.expenses,
    }));
}

function buildCategoryTotals(transactions) {
  const map = {};
  transactions.filter(t => t.type === 'expense').forEach(({ category, amount }) => {
    map[category] = (map[category] || 0) + amount;
  });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value, color: CATEGORY_COLORS[name] || '#94a3b8' }))
    .sort((a, b) => b.value - a.value);
}

/* ─── Custom Tooltip ─── */
function BarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-dark-700 border border-white/10 rounded-xl px-4 py-3 shadow-modal text-sm">
      <p className="text-white/50 text-xs mb-2">{label}</p>
      {payload.map(p => (
        <div key={p.dataKey} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className="text-white/60">{p.name}:</span>
          <span className="text-white font-semibold">${p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

/* ─── Insight Card ─── */
function InsightCard({ icon: Icon, title, value, sub, color, delay = 0 }) {
  return (
    <div
      className="glass-card-hover p-5 flex items-start gap-4 animate-slide-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-white/40 font-medium mb-1">{title}</p>
        <p className="text-lg font-bold text-white truncate">{value}</p>
        {sub && <p className="text-xs text-white/30 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

/* ─── Monthly comparison table ─── */
function MonthlyTable({ monthly }) {
  const rows = monthly.slice(-3).reverse();
  if (!rows.length) return null;
  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-white mb-4">Monthly Comparison</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-left">
              {['Month', 'Income', 'Expenses', 'Balance', 'Savings %'].map(h => (
                <th key={h} className="pb-3 pr-6 last:pr-0 text-xs font-semibold text-white/30 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const savings = r.income > 0 ? ((r.balance / r.income) * 100).toFixed(1) : '0.0';
              const isPositive = r.balance >= 0;
              return (
                <tr key={r.month} className={i < rows.length - 1 ? 'border-b border-white/5' : ''}>
                  <td className="py-3 pr-6 text-white font-medium text-xs">{r.label}</td>
                  <td className="py-3 pr-6 text-accent-emerald text-xs font-semibold">${r.income.toLocaleString()}</td>
                  <td className="py-3 pr-6 text-accent-rose text-xs font-semibold">${r.expenses.toLocaleString()}</td>
                  <td className={`py-3 pr-6 text-xs font-bold ${isPositive ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                    {isPositive ? '+' : ''}${r.balance.toLocaleString()}
                  </td>
                  <td className="py-3 text-white/60 text-xs">{savings}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function InsightsPage() {
  const { state } = useApp();
  const { transactions } = state;
  const stats = useSummaryStats(transactions);

  const monthly = useMemo(() => buildMonthly(transactions), [transactions]);
  const catTotals = useMemo(() => buildCategoryTotals(transactions), [transactions]);
  const top3 = catTotals.slice(0, 3);

  // Highest spending category
  const topCat = catTotals[0];

  // Best & worst month
  const bestMonth = [...monthly].sort((a, b) => b.balance - a.balance)[0];
  const worstMonth = [...monthly].sort((a, b) => a.balance - b.balance)[0];

  // Avg monthly expense
  const avgExpense = monthly.length ? (monthly.reduce((s, m) => s + m.expenses, 0) / monthly.length) : 0;

  // Radar data
  const radarData = catTotals.slice(0, 6).map(d => ({
    category: d.name.split(' ')[0],
    amount: d.value,
  }));

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Insight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <InsightCard
          icon={Trophy}
          title="Highest Spending"
          value={topCat ? topCat.name : '—'}
          sub={topCat ? `$${topCat.value.toLocaleString()} total` : 'No data'}
          color="bg-gradient-to-br from-accent-amber to-orange-500"
          delay={0}
        />
        <InsightCard
          icon={TrendingUp}
          title="Best Month"
          value={bestMonth?.label || '—'}
          sub={bestMonth ? `+$${bestMonth.balance.toLocaleString()} net` : 'No data'}
          color="bg-gradient-to-br from-accent-emerald to-cyan-500"
          delay={80}
        />
        <InsightCard
          icon={TrendingDown}
          title="Avg Monthly Spend"
          value={`$${avgExpense.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          sub="Per month average"
          color="bg-gradient-to-br from-accent-blue to-accent-purple"
          delay={160}
        />
        <InsightCard
          icon={DollarSign}
          title="Savings Rate"
          value={`${stats.savingsRate}%`}
          sub={parseFloat(stats.savingsRate) >= 20 ? '🎉 On track!' : 'Aim for 20%+'}
          color={parseFloat(stats.savingsRate) >= 20
            ? 'bg-gradient-to-br from-accent-emerald to-teal-500'
            : 'bg-gradient-to-br from-accent-rose to-orange-500'}
          delay={240}
        />
      </div>

      {/* Bar chart: Monthly Balance */}
      <div className="glass-card p-5">
        <div className="mb-5">
          <h3 className="text-sm font-semibold text-white">Monthly Net Balance</h3>
          <p className="text-xs text-white/30 mt-0.5">Income minus expenses per month</p>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthly} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
              axisLine={false} tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              width={45}
            />
            <Tooltip content={<BarTooltip />} />
            <Bar dataKey="balance" name="Net Balance" radius={[6, 6, 0, 0]}>
              {monthly.map((m) => (
                <Cell key={m.month} fill={m.balance >= 0 ? '#10b981' : '#f43f5e'} opacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Categories */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Top Spending Categories</h3>
          {catTotals.length === 0 ? (
            <p className="text-white/30 text-sm">No expense data</p>
          ) : (
            <div className="space-y-3">
              {catTotals.slice(0, 6).map((c, i) => {
                const max = catTotals[0].value;
                const pct = (c.value / max) * 100;
                return (
                  <div key={c.name}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ background: c.color }}
                        />
                        <span className="text-xs text-white/70">{c.name}</span>
                        {i === 0 && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent-amber/20 text-accent-amber font-semibold">Top</span>
                        )}
                      </div>
                      <span className="text-xs font-semibold text-white">${c.value.toLocaleString()}</span>
                    </div>
                    <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: c.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Monthly comparison table */}
        <MonthlyTable monthly={monthly} />
      </div>

      {/* Radar Chart */}
      {radarData.length >= 3 && (
        <div className="glass-card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-white">Spending Pattern Radar</h3>
            <p className="text-xs text-white/30 mt-0.5">Category distribution at a glance</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="category" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
              <PolarRadiusAxis tick={false} axisLine={false} />
              <Radar
                name="Spending"
                dataKey="amount"
                stroke="#7c3aed"
                fill="#7c3aed"
                fillOpacity={0.25}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}

    </div>
  );
}
