import { useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  Calendar,
  BarChart3,
  ArrowUpRight,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useAppState } from '../context/AppContext';
import { formatCurrency, getMonthKey, getMonthYear } from '../utils/helpers';

function CustomBarTooltip({ active, payload, label }) {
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

export default function InsightsPage() {
  const { state } = useAppState();

  const insights = useMemo(() => {
    const expenses = state.transactions.filter((t) => t.type === 'expense');
    const incomes = state.transactions.filter((t) => t.type === 'income');

    // Highest spending category
    const catMap = {};
    expenses.forEach((t) => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });
    const sortedCats = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
    const topCategory = sortedCats[0] || ['N/A', 0];
    const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);
    const topCategoryPct = totalExpenses > 0 ? ((topCategory[1] / totalExpenses) * 100).toFixed(0) : 0;

    // Average transaction
    const avgExpense = expenses.length > 0
      ? expenses.reduce((s, t) => s + t.amount, 0) / expenses.length
      : 0;

    // Highest single expense
    const maxExpense = expenses.length > 0
      ? expenses.reduce((max, t) => (t.amount > max.amount ? t : max), expenses[0])
      : null;

    // Income sources count
    const incomeSources = new Set(incomes.map((t) => t.category));

    // Monthly data for comparison
    const monthMap = {};
    state.transactions.forEach((t) => {
      const key = getMonthKey(t.date);
      if (!monthMap[key]) {
        monthMap[key] = { month: getMonthYear(t.date), income: 0, expenses: 0, key };
      }
      if (t.type === 'income') monthMap[key].income += t.amount;
      else monthMap[key].expenses += t.amount;
    });
    const monthlyData = Object.values(monthMap)
      .sort((a, b) => a.key.localeCompare(b.key))
      .map((m) => ({
        ...m,
        income: Math.round(m.income),
        expenses: Math.round(m.expenses),
        savings: Math.round(m.income - m.expenses),
      }));

    // Savings rate
    const totalIncome = incomes.reduce((s, t) => s + t.amount, 0);
    const savingsRate = totalIncome > 0 ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(0) : 0;

    // Best & worst months
    const bestMonth = monthlyData.length > 0
      ? monthlyData.reduce((best, m) => (m.savings > best.savings ? m : best), monthlyData[0])
      : null;
    const worstMonth = monthlyData.length > 0
      ? monthlyData.reduce((worst, m) => (m.savings < worst.savings ? m : worst), monthlyData[0])
      : null;

    return {
      topCategory,
      topCategoryPct,
      avgExpense,
      maxExpense,
      incomeSources: incomeSources.size,
      monthlyData,
      savingsRate,
      bestMonth,
      worstMonth,
      totalExpenses,
      totalIncome,
      sortedCats,
    };
  }, [state.transactions]);

  return (
    <div className="w-full px-4 py-5 pb-12 md:px-8 md:py-8 md:pb-16">
      <div className="mb-7">
        <h1 className="text-[1.25rem] md:text-[1.5rem] font-bold tracking-[-0.02em] text-primary">Insights</h1>
        <p className="text-sm text-secondary mt-1">Key observations from your financial data</p>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-7">
        <div className="bg-card border border-color rounded-md p-5 transition hover:shadow-md" id="insight-top-category">
          <div className="w-[36px] h-[36px] rounded-sm flex items-center justify-center mb-3.5 bg-red-light text-red">
            <ShoppingBag size={18} />
          </div>
          <div className="text-[0.8rem] font-medium text-secondary mb-1">Highest Spending Category</div>
          <div className="text-[1.15rem] font-bold text-primary tracking-[-0.01em]">{insights.topCategory[0]}</div>
          <div className="text-xs text-tertiary mt-1.5 leading-relaxed">
            {formatCurrency(insights.topCategory[1])} · {insights.topCategoryPct}% of total expenses
          </div>
        </div>

        <div className="bg-card border border-color rounded-md p-5 transition hover:shadow-md" id="insight-savings-rate">
          <div className="w-[36px] h-[36px] rounded-sm flex items-center justify-center mb-3.5 bg-green-light text-green">
            <TrendingUp size={18} />
          </div>
          <div className="text-[0.8rem] font-medium text-secondary mb-1">Savings Rate</div>
          <div className="text-[1.15rem] font-bold text-primary tracking-[-0.01em]">{insights.savingsRate}%</div>
          <div className="text-xs text-tertiary mt-1.5 leading-relaxed">
            {formatCurrency(insights.totalIncome - insights.totalExpenses)} saved out of {formatCurrency(insights.totalIncome)} income
          </div>
        </div>

        <div className="bg-card border border-color rounded-md p-5 transition hover:shadow-md" id="insight-avg-expense">
          <div className="w-[36px] h-[36px] rounded-sm flex items-center justify-center mb-3.5 bg-accent-light text-accent">
            <BarChart3 size={18} />
          </div>
          <div className="text-[0.8rem] font-medium text-secondary mb-1">Avg. Expense per Transaction</div>
          <div className="text-[1.15rem] font-bold text-primary tracking-[-0.01em]">{formatCurrency(insights.avgExpense)}</div>
          <div className="text-xs text-tertiary mt-1.5 leading-relaxed">
            {insights.incomeSources} income sources detected
          </div>
        </div>

        {insights.bestMonth && (
          <div className="bg-card border border-color rounded-md p-5 transition hover:shadow-md" id="insight-best-month">
            <div className="w-[36px] h-[36px] rounded-sm flex items-center justify-center mb-3.5 bg-green-light text-green">
              <ArrowUpRight size={18} />
            </div>
            <div className="text-[0.8rem] font-medium text-secondary mb-1">Best Month (Savings)</div>
            <div className="text-[1.15rem] font-bold text-primary tracking-[-0.01em]">{insights.bestMonth.month}</div>
            <div className="text-xs text-tertiary mt-1.5 leading-relaxed">
              Saved {formatCurrency(insights.bestMonth.savings)}
            </div>
          </div>
        )}

        {insights.worstMonth && (
          <div className="bg-card border border-color rounded-md p-5 transition hover:shadow-md" id="insight-worst-month">
            <div className="w-[36px] h-[36px] rounded-sm flex items-center justify-center mb-3.5 bg-red-light text-red">
              <TrendingDown size={18} />
            </div>
            <div className="text-[0.8rem] font-medium text-secondary mb-1">Worst Month (Savings)</div>
            <div className="text-[1.15rem] font-bold text-primary tracking-[-0.01em]">{insights.worstMonth.month}</div>
            <div className="text-xs text-tertiary mt-1.5 leading-relaxed">
              {insights.worstMonth.savings >= 0
                ? `Saved only ${formatCurrency(insights.worstMonth.savings)}`
                : `Overspent by ${formatCurrency(Math.abs(insights.worstMonth.savings))}`}
            </div>
          </div>
        )}

        {insights.maxExpense && (
          <div className="bg-card border border-color rounded-md p-5 transition hover:shadow-md" id="insight-largest-expense">
            <div className="w-[36px] h-[36px] rounded-sm flex items-center justify-center mb-3.5 bg-yellow-light text-yellow">
              <Calendar size={18} />
            </div>
            <div className="text-[0.8rem] font-medium text-secondary mb-1">Largest Single Expense</div>
            <div className="text-[1.15rem] font-bold text-primary tracking-[-0.01em]">{formatCurrency(insights.maxExpense.amount)}</div>
            <div className="text-xs text-tertiary mt-1.5 leading-relaxed">
              {insights.maxExpense.description} · {insights.maxExpense.category}
            </div>
          </div>
        )}
      </div>

      {/* Monthly Comparison Chart */}
      <div className="bg-card border border-color rounded-md p-5 transition-colors duration-200 mb-7" id="chart-monthly-comparison">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[0.9rem] font-semibold text-primary">Monthly Comparison</div>
            <div className="text-xs text-tertiary">Income, expenses, and savings by month</div>
          </div>
        </div>
        {insights.monthlyData.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={insights.monthlyData} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="var(--border-color)" />
              <YAxis tick={{ fontSize: 11 }} stroke="var(--border-color)" />
              <Tooltip content={<CustomBarTooltip />} />
              <Bar dataKey="income" name="Income" fill="#16a34a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#dc2626" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-12 px-5">
            <div className="text-[0.8rem] text-secondary">No data to display</div>
          </div>
        )}
      </div>

      {/* Monthly Comparison Bars */}
      <div className="bg-card border border-color rounded-md p-5 mb-7 transition-colors duration-200" id="monthly-breakdown">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[0.9rem] font-semibold text-primary">Monthly Breakdown</div>
            <div className="text-xs text-tertiary">Visual comparison of income and expenses</div>
          </div>
        </div>
        {insights.monthlyData.length > 0 ? (
          insights.monthlyData.map((m) => {
            const maxVal = Math.max(
              ...insights.monthlyData.map((d) => Math.max(d.income, d.expenses))
            );
            return (
              <div className="flex items-center justify-between py-2.5 border-b border-light last:border-b-0" key={m.key}>
                <span className="text-[0.8rem] font-medium text-primary w-[80px]">{m.month}</span>
                <div className="flex-1 mx-4 flex flex-col gap-[3px]">
                  <div
                    className="h-1.5 rounded-full transition-all duration-500 ease-out bg-green"
                    style={{ width: `${(m.income / maxVal) * 100}%` }}
                  />
                  <div
                    className="h-1.5 rounded-full transition-all duration-500 ease-out bg-red"
                    style={{ width: `${(m.expenses / maxVal) * 100}%` }}
                  />
                </div>
                <div className="flex flex-col md:flex-row gap-0 md:gap-3 items-end md:items-center text-[0.7rem] font-medium w-auto md:w-[180px] md:justify-end">
                  <span className="text-green">+{formatCurrency(m.income)}</span>
                  <span className="text-red">−{formatCurrency(m.expenses)}</span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 px-5">
            <div className="text-[0.8rem] text-secondary">No data to display</div>
          </div>
        )}
      </div>

      {/* Category ranking */}
      <div className="bg-card border border-color rounded-md p-5 transition-colors duration-200" id="category-ranking">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[0.9rem] font-semibold text-primary">Expense Categories Ranked</div>
            <div className="text-xs text-tertiary">From highest to lowest spending</div>
          </div>
        </div>
        {insights.sortedCats.length > 0 ? (
          <div className="flex flex-col gap-2 mt-1">
            {insights.sortedCats.map(([cat, val], i) => {
              const pct = insights.totalExpenses > 0 ? (val / insights.totalExpenses) * 100 : 0;
              return (
                <div key={cat} className="flex items-center gap-3">
                  <span className="text-[0.7rem] font-semibold text-tertiary w-[18px] text-right">
                    {i + 1}
                  </span>
                  <span className="text-[0.8rem] font-medium text-primary w-[140px]">
                    {cat}
                  </span>
                  <div className="flex-1 h-1.5 bg-badge rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[0.75rem] font-semibold text-primary w-[70px] text-right tabular-nums">
                    {formatCurrency(val)}
                  </span>
                  <span className="text-[0.7rem] text-tertiary w-[36px] text-right">
                    {pct.toFixed(0)}%
                  </span>
                </div>
              );
            })}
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
