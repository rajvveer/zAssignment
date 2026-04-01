import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import DashboardPage from './components/DashboardPage';
import TransactionsPage from './components/TransactionsPage';
import InsightsPage from './components/InsightsPage';

function AppContent() {
  const [activePage, setActivePage] = useState('dashboard');

  return (
    <div className="flex min-h-screen">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="flex-1 min-w-0 ml-0 md:ml-[240px] pt-[56px] md:pt-0">
        {activePage === 'dashboard' && (
          <DashboardPage onNavigate={setActivePage} />
        )}
        {activePage === 'transactions' && <TransactionsPage />}
        {activePage === 'insights' && <InsightsPage />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
