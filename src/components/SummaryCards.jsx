import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useAppState } from '../context/AppContext';
import { formatCurrency } from '../utils/helpers';
import { useMemo } from 'react';

export default function SummaryCards() {
  const { state } = useAppState();

  const stats = useMemo(() => {
    const income = state.transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = state.transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expenses;
    const count = state.transactions.length;

    // Calculate last 30 days vs previous 30 days for trend
    const now = new Date('2026-03-31');
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const sixtyDaysAgo = new Date(now);
    sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);

    const recent = state.transactions.filter((t) => new Date(t.date) >= thirtyDaysAgo);
    const previous = state.transactions.filter(
      (t) => new Date(t.date) >= sixtyDaysAgo && new Date(t.date) < thirtyDaysAgo
    );

    const recentIncome = recent.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const prevIncome = previous.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const recentExpense = recent.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const prevExpense = previous.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    const incomeChange = prevIncome > 0 ? ((recentIncome - prevIncome) / prevIncome) * 100 : 0;
    const expenseChange = prevExpense > 0 ? ((recentExpense - prevExpense) / prevExpense) * 100 : 0;

    return { income, expenses, balance, count, incomeChange, expenseChange };
  }, [state.transactions]);

  const cards = [
    {
      label: 'Total Balance',
      value: formatCurrency(stats.balance),
      icon: Wallet,
      color: 'blue',
      change: null,
    },
    {
      label: 'Total Income',
      value: formatCurrency(stats.income),
      icon: TrendingUp,
      color: 'green',
      change: stats.incomeChange,
      changeLabel: 'vs last 30 days',
    },
    {
      label: 'Total Expenses',
      value: formatCurrency(stats.expenses),
      icon: TrendingDown,
      color: 'red',
      change: stats.expenseChange,
      changeLabel: 'vs last 30 days',
    },
    {
      label: 'Transactions',
      value: stats.count.toString(),
      icon: ArrowLeftRight,
      color: 'yellow',
      change: null,
    },
  ];

  const colorStyles = {
    blue: 'bg-accent-light text-accent',
    green: 'bg-green-light text-green',
    red: 'bg-red-light text-red',
    yellow: 'bg-yellow-light text-yellow',
  };

  return (
    <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-4 mb-7">
      {cards.map((card) => (
        <div className="bg-card border border-color rounded-md p-4 md:p-5 transition hover:shadow-md" key={card.label} id={`card-${card.label.toLowerCase().replace(/\s/g, '-')}`}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[0.8rem] font-medium text-secondary whitespace-nowrap">{card.label}</span>
            <div className={`w-[34px] h-[34px] rounded-sm flex items-center justify-center shrink-0 ${colorStyles[card.color]}`}>
              <card.icon size={18} />
            </div>
          </div>
          <div className="text-[1.25rem] md:text-[1.4rem] font-bold tracking-[-0.02em] text-primary truncate">{card.value}</div>
          {card.change !== null && (
            <div
              className={`text-[0.65rem] md:text-xs font-medium mt-1 flex items-center gap-1 whitespace-nowrap ${
                card.change >= 0 ? 'text-green' : 'text-red'
              }`}
            >
              {card.change >= 0 ? (
                <ArrowUpRight size={12} className="shrink-0" />
              ) : (
                <ArrowDownRight size={12} className="shrink-0" />
              )}
              <span className="truncate">{Math.abs(card.change).toFixed(1)}% {card.changeLabel}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
