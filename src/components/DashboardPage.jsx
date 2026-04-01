import SummaryCards from './SummaryCards';
import Charts from './Charts';
import TransactionsTable from './TransactionsTable';
import AccountsList from './AccountsList';
import QuickTransfer from './QuickTransfer';
import UpcomingBills from './UpcomingBills';

export default function DashboardPage({ onNavigate }) {
  return (
    <div className="w-full px-4 py-5 pb-12 md:px-8 md:py-8 md:pb-16">
      <div className="mb-7">
        <h1 className="text-[1.25rem] md:text-[1.5rem] font-bold tracking-[-0.02em] text-primary">Dashboard</h1>
        <p className="text-sm text-secondary mt-1">Your financial overview at a glance</p>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6 items-start">
        <div className="min-w-0 flex flex-col gap-0 md:gap-0">
          <SummaryCards />
          <Charts />
          <TransactionsTable embedded={true} />
        </div>
        
        <div className="min-w-0 flex flex-col gap-0">
          <AccountsList />
          <QuickTransfer />
          <UpcomingBills />
        </div>
      </div>
    </div>
  );
}
