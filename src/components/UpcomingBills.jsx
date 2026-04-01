import { formatCurrency } from '../utils/helpers';

export default function UpcomingBills() {
  const bills = [
    { id: 1, name: 'Internet Subscription', amount: 59.99, month: 'Apr', day: '05' },
    { id: 2, name: 'Apartment Rent', amount: 1200.00, month: 'Apr', day: '07' },
    { id: 3, name: 'Electricity Bill', amount: 84.50, month: 'Apr', day: '12' },
    { id: 4, name: 'Gym Membership', amount: 45.00, month: 'Apr', day: '15' },
  ];

  return (
    <div className="bg-card border border-color rounded-md p-5 mb-6 transition-all hover:shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[0.9rem] font-semibold text-primary">Upcoming Bills</h3>
      </div>
      <div>
        {bills.map(bill => (
          <div className="flex items-center justify-between py-2.5 px-3 bg-secondary rounded-sm mb-2 last:mb-0" key={bill.id}>
            <div className="flex items-center gap-3">
              <div className="bg-card border border-color rounded-sm w-[38px] h-[38px] flex flex-col items-center justify-center">
                <span className="text-[0.6rem] uppercase tracking-wider font-bold text-red">{bill.month}</span>
                <span className="text-[0.85rem] font-bold leading-none text-primary mt-0.5">{bill.day}</span>
              </div>
              <div className="text-[0.85rem] font-medium text-primary">{bill.name}</div>
            </div>
            <div className="text-[0.85rem] font-semibold">{formatCurrency(bill.amount)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
