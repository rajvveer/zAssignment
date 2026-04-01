import {
  LayoutDashboard,
  ArrowLeftRight,
  Lightbulb,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';
import { useAppState } from '../context/AppContext';
import { useState } from 'react';

export default function Sidebar({ activePage, onNavigate }) {
  const { state, dispatch } = useAppState();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
  ];

  function handleNav(page) {
    onNavigate(page);
    setMobileOpen(false);
  }

  return (
    <>
      {/* Mobile header */}
      <div className="flex md:hidden items-center justify-between fixed top-0 left-0 right-0 h-[56px] bg-card border-b border-color z-[90] px-4">
        <button
          className="w-[36px] h-[36px] flex items-center justify-center rounded-sm text-primary transition hover:bg-hover"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          id="mobile-menu-open"
        >
          <Menu size={20} />
        </button>
        <span className="flex items-center gap-[10px] font-bold text-primary tracking-[-0.02em] text-[1rem]">
          <span className="bg-accent rounded-sm flex items-center justify-center text-inverse w-[28px] h-[28px]">
            <LayoutDashboard size={14} />
          </span>
          FinTrack
        </span>
        <div style={{ width: 36 }} />
      </div>

      {/* Overlay */}
      <div
        className={`${mobileOpen ? 'block md:hidden' : 'hidden'} fixed inset-0 bg-black/40 z-[99]`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`w-[240px] bg-card border-r border-color flex flex-col fixed inset-y-0 left-0 z-[100] transition-transform duration-300 ease-in-out md:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`} id="sidebar">
        <div className="pt-6 px-5 pb-5 border-b border-color">
          <div className="flex items-center gap-[10px] text-[1.15rem] font-bold text-primary tracking-[-0.02em]">
            <span className="w-[32px] h-[32px] bg-accent rounded-sm flex items-center justify-center text-inverse">
              <LayoutDashboard size={16} />
            </span>
            FinTrack
          </div>
        </div>

        {/* Mobile close button */}
        <button
          className="w-[36px] h-[36px] items-center justify-center rounded-sm text-primary transition hover:bg-hover absolute top-4 right-3"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          id="mobile-menu-close"
          style={{ display: mobileOpen ? 'flex' : 'none' }}
        >
          <X size={18} />
        </button>

        <nav className="flex-1 py-3 px-2.5 flex flex-col gap-0.5" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`flex items-center gap-[10px] px-3 py-2.5 rounded-sm text-sm font-medium transition ${
                activePage === item.id
                  ? 'bg-accent-light text-accent'
                  : 'text-secondary hover:bg-hover hover:text-primary'
              }`}
              onClick={() => handleNav(item.id)}
              id={`nav-${item.id}`}
            >
              <item.icon size={18} className="shrink-0" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-color flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[0.7rem] uppercase tracking-[0.06em] text-tertiary font-semibold">Role</span>
            <select
              className="py-[7px] pl-[10px] pr-[28px] rounded-sm border border-color bg-input text-primary text-[0.8rem] font-medium cursor-pointer transition appearance-none bg-no-repeat bg-[position:right_8px_center] focus:outline-none focus:border-accent"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%236b7280\' stroke-width=\'2\'%3E%3Cpath d=\'m6 9 6 6 6-6\'/%3E%3C/svg%3E")' }}
              value={state.role}
              onChange={(e) => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
              id="role-select"
            >
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
          </div>

          <button
            className="flex items-center gap-2 py-[7px] px-[10px] rounded-sm text-[0.8rem] font-medium text-secondary transition hover:bg-hover hover:text-primary"
            onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
            id="theme-toggle"
          >
            {state.darkMode ? <Sun size={16} /> : <Moon size={16} />}
            {state.darkMode ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </aside>
    </>
  );
}
