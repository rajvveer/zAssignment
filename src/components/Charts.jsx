import { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useAppState } from '../context/AppContext';
import { getMonthKey, getMonthYear, formatCurrency } from '../utils/helpers';

const PIE_COLORS = [
  '#2563eb',
  '#7c3aed',
  '#db2777',
  '#ea580c',
  '#16a34a',
  '#0891b2',
  '#ca8a04',
  '#6366f1',
  '#e11d48',
  '#059669',
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="!bg-card !border !border-color !rounded-sm !py-2 !px-3 !shadow-md">
      <div className="text-xs font-semibold text-primary mb-1">{label}</div>
      {payload.map((entry, i) => (
        <div className="text-[0.7rem] text-secondary flex items-center gap-1.5" key={i}>
          <span className="w-2 h-2 rounded-full inline-block" style={{ background: entry.color }} />
          {entry.name}: {formatCurrency(entry.value)}
        </div>
      ))}
    </div>
  );
}

function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="!bg-card !border !border-color !rounded-sm !py-2 !px-3 !shadow-md">
      <div className="text-xs font-semibold text-primary mb-1">{payload[0].name}</div>
      <div className="text-[0.7rem] text-secondary flex items-center gap-1.5">{formatCurrency(payload[0].value)}</div>
    </div>
  );
}

export default function Charts() {
  const { state } = useAppState();

  // Balance trend data (monthly)
  const trendData = useMemo(() => {
    const monthMap = {};
    state.transactions.forEach((t) => {
      const key = getMonthKey(t.date);
      if (!monthMap[key]) {
        monthMap[key] = { month: getMonthYear(t.date), income: 0, expenses: 0, key };
      }
      if (t.type === 'income') monthMap[key].income += t.amount;
      else monthMap[key].expenses += t.amount;
    });

    return Object.values(monthMap)
      .sort((a, b) => a.key.localeCompare(b.key))
      .map((m) => ({
        ...m,
        income: Math.round(m.income),
        expenses: Math.round(m.expenses),
      }));
  }, [state.transactions]);

  // Spending breakdown by category
  const categoryData = useMemo(() => {
    const catMap = {};
    state.transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        catMap[t.category] = (catMap[t.category] || 0) + t.amount;
      });

    return Object.entries(catMap)
      .map(([name, value]) => ({ name, value: Math.round(value) }))
      .sort((a, b) => b.value - a.value);
  }, [state.transactions]);

  const totalExpenses = categoryData.reduce((s, c) => s + c.value, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-7">
      {/* Balance Trend */}
      <div className="bg-card border border-color rounded-md p-5 transition-colors duration-200" id="chart-balance-trend">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[0.9rem] font-semibold text-primary">Balance Trend</div>
            <div className="text-xs text-tertiary">Income vs Expenses over time</div>
          </div>
        </div>
        {trendData.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16a34a" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#dc2626" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="var(--border-color)" />
              <YAxis tick={{ fontSize: 11 }} stroke="var(--border-color)" />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="income"
                name="Income"
                stroke="#16a34a"
                strokeWidth={2}
                fill="url(#incomeGrad)"
              />
              <Area
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="#dc2626"
                strokeWidth={2}
                fill="url(#expenseGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-12 px-5">
            <div className="text-[0.8rem] text-secondary">No data to display</div>
          </div>
        )}
      </div>

      {/* Spending Breakdown */}
      <div className="bg-card border border-color rounded-md p-5 transition-colors duration-200" id="chart-spending-breakdown">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[0.9rem] font-semibold text-primary">Spending Breakdown</div>
            <div className="text-xs text-tertiary">Expenses by category</div>
          </div>
        </div>
        {categoryData.length > 0 ? (
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={240}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 flex flex-col gap-1.5">
              {categoryData.slice(0, 6).map((cat, i) => (
                <div
                  key={cat.name}
                  className="flex items-center gap-2 text-[0.75rem]"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                  />
                  <span className="flex-1 text-secondary">
                    {cat.name}
                  </span>
                  <span className="font-semibold text-primary tabular-nums">
                    {Math.round((cat.value / totalExpenses) * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12 px-5">
            <div className="text-[0.8rem] text-secondary">No expense data</div>
          </div>
        )}
      </div>
    </div>
  );
}
