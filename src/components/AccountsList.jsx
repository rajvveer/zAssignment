import { CreditCard, Landmark, PiggyBank } from 'lucide-react';
import { useAppState } from '../context/AppContext';
import { formatCurrency } from '../utils/helpers';

export default function AccountsList() {
  const { state } = useAppState();

  const totalBalance = state.transactions.reduce((sum, t) => {
    return sum + (t.type === 'income' ? t.amount : -t.amount);
  }, 0);

  // Distribute total balance mockingly across accounts
  const checking = totalBalance * 0.6;
  const savings = totalBalance * 0.4;
  const credit = -1250.00;

  return (
    <div className="bg-card border border-color rounded-md p-5 mb-6 transition-all hover:shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[0.9rem] font-semibold text-primary">My Accounts</h3>
      </div>
      <div>
        <div className="flex items-center gap-3 py-3 border-b border-light last:border-b-0 last:pb-0">
          <div className="w-[36px] h-[36px] rounded-sm flex items-center justify-center bg-accent-light text-accent">
            <Landmark size={18} />
          </div>
          <div className="flex-1">
            <div className="text-[0.85rem] font-medium text-primary">Main Checking</div>
            <div className="text-[0.7rem] text-tertiary">Checking •••• 4209</div>
          </div>
          <div className="text-[0.85rem] font-semibold text-primary">{formatCurrency(checking)}</div>
        </div>

        <div className="flex items-center gap-3 py-3 border-b border-light last:border-b-0 last:pb-0">
          <div className="w-[36px] h-[36px] rounded-sm flex items-center justify-center bg-green-light text-green">
            <PiggyBank size={18} />
          </div>
          <div className="flex-1">
            <div className="text-[0.85rem] font-medium text-primary">Emergency Fund</div>
            <div className="text-[0.7rem] text-tertiary">Savings •••• 8112</div>
          </div>
          <div className="text-[0.85rem] font-semibold text-primary">{formatCurrency(savings)}</div>
        </div>

        <div className="flex items-center gap-3 py-3 border-b border-light last:border-b-0 last:pb-0">
          <div className="w-[36px] h-[36px] rounded-sm flex items-center justify-center bg-red-light text-red">
            <CreditCard size={18} />
          </div>
          <div className="flex-1">
            <div className="text-[0.85rem] font-medium text-primary">Rewards Card</div>
            <div className="text-[0.7rem] text-tertiary">Credit •••• 5590</div>
          </div>
          <div className="text-[0.85rem] font-semibold text-primary">{formatCurrency(credit)}</div>
        </div>
      </div>
    </div>
  );
}
