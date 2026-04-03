import { useEffect, useRef, useState } from 'react';
import { Wallet, TrendingUp, TrendingDown, PiggyBank, ArrowUpRight, ArrowDownRight } from 'lucide-react';

function useCountUp(target, duration = 800) {
  const [value, setValue] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const start = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return value;
}

function StatCard({ title, value, prefix = '$', suffix = '', icon: Icon, gradient, glow, trend, trendLabel, delay = 0 }) {
  const animated = useCountUp(value, 900);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const formatted = animated.toLocaleString('en-US', {
    minimumFractionDigits: suffix ? 1 : 0,
    maximumFractionDigits: suffix ? 1 : 0,
  });

  const isPositiveTrend = trend >= 0;

  return (
    <div
      className={`stat-card group cursor-default transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Background glow */}
      <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${glow}`} />

      {/* Top row */}
      <div className="relative flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-medium text-white/40 uppercase tracking-widest mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            {prefix && <span className="text-lg text-white/50">{prefix}</span>}
            <span className="text-3xl font-bold text-white tabular-nums">{formatted}</span>
            {suffix && <span className="text-lg text-white/50">{suffix}</span>}
          </div>
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${gradient}`}>
          <Icon size={20} className="text-white" />
        </div>
      </div>

      {/* Trend */}
      <div className="relative flex items-center gap-1.5">
        <span className={`flex items-center gap-0.5 text-xs font-semibold ${isPositiveTrend ? 'text-accent-emerald' : 'text-accent-rose'}`}>
          {isPositiveTrend ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {Math.abs(trend)}%
        </span>
        <span className="text-xs text-white/30">{trendLabel}</span>
      </div>

      {/* Decorative bar */}
      <div className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl opacity-40 ${gradient}`} />
    </div>
  );
}

export default function SummaryCards({ totalIncome, totalExpenses, balance, savingsRate }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <StatCard
        title="Total Balance"
        value={balance}
        icon={Wallet}
        gradient="bg-gradient-to-br from-accent-purple to-accent-blue"
        glow="bg-gradient-to-br from-accent-purple/10 to-accent-blue/5"
        trend={5.2}
        trendLabel="vs last month"
        delay={0}
      />
      <StatCard
        title="Total Income"
        value={totalIncome}
        icon={TrendingUp}
        gradient="bg-gradient-to-br from-accent-emerald to-cyan-500"
        glow="bg-gradient-to-br from-accent-emerald/10 to-cyan-500/5"
        trend={12.4}
        trendLabel="vs last month"
        delay={80}
      />
      <StatCard
        title="Total Expenses"
        value={totalExpenses}
        icon={TrendingDown}
        gradient="bg-gradient-to-br from-accent-rose to-orange-500"
        glow="bg-gradient-to-br from-accent-rose/10 to-orange-500/5"
        trend={-3.1}
        trendLabel="vs last month"
        delay={160}
      />
      <StatCard
        title="Savings Rate"
        value={parseFloat(savingsRate)}
        prefix=""
        suffix="%"
        icon={PiggyBank}
        gradient="bg-gradient-to-br from-accent-amber to-orange-400"
        glow="bg-gradient-to-br from-accent-amber/10 to-orange-400/5"
        trend={2.8}
        trendLabel="vs last month"
        delay={240}
      />
    </div>
  );
}
