import TransactionsTable from './TransactionsTable';

export default function TransactionsPage() {
  return (
    <div className="w-full px-4 py-5 pb-12 md:px-8 md:py-8 md:pb-16">
      <div className="mb-7">
        <h1 className="text-[1.25rem] md:text-[1.5rem] font-bold tracking-[-0.02em] text-primary">Transactions</h1>
        <p className="text-sm text-secondary mt-1">View, search, and manage all your transactions</p>
      </div>
      <TransactionsTable embedded={false} />
    </div>
  );
}
