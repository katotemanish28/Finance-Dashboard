import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { CATEGORY_COLORS } from '../../data/mockData';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value, percent } = payload[0];
  return (
    <div className="bg-dark-700 border border-white/10 rounded-xl px-4 py-3 shadow-modal text-sm">
      <p className="text-white font-semibold">{name}</p>
      <p className="text-accent-purple-light">${value.toLocaleString()}</p>
      <p className="text-white/40 text-xs">{(percent * 100).toFixed(1)}% of total</p>
    </div>
  );
}

function buildCategoryData(transactions) {
  const map = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach(({ category, amount }) => {
      map[category] = (map[category] || 0) + amount;
    });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value, color: CATEGORY_COLORS[name] || '#94a3b8' }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 7);
}

export default function CategoryPieChart({ transactions }) {
  const data = buildCategoryData(transactions);
  const total = data.reduce((s, d) => s + d.value, 0);

  if (!data.length) {
    return (
      <div className="glass-card p-5 flex items-center justify-center h-64">
        <p className="text-white/30 text-sm">No expense data</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-5">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-white">Spending by Category</h3>
        <p className="text-xs text-white/30 mt-0.5">Expense breakdown</p>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Donut */}
        <div className="relative shrink-0">
          <ResponsiveContainer width={160} height={160}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={76}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} opacity={0.9} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-xs text-white/30">Total</p>
            <p className="text-base font-bold text-white">${(total / 1000).toFixed(1)}k</p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2 w-full">
          {data.map((d) => (
            <div key={d.name} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
              <span className="text-xs text-white/60 flex-1 truncate">{d.name}</span>
              <span className="text-xs font-semibold text-white">${d.value.toLocaleString()}</span>
              <span className="text-[10px] text-white/30 w-10 text-right">
                {((d.value / total) * 100).toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
