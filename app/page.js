'use client';
import { useState } from 'react';
import { Search, MapPin, CreditCard, Settings, LayoutDashboard } from 'lucide-react';
import Dashboard from '../components/Dashboard';
import BusSearch from '../components/BusSearch';
import RouteSearch from '../components/RouteSearch';
import PassChecker from '../components/PassChecker';
import AdminPanel from '../components/AdminPanel';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'bus-search', label: 'Bus Search', icon: Search },
  { id: 'route-search', label: 'Route Search', icon: MapPin },
  { id: 'pass-checker', label: 'Pass Checker', icon: CreditCard },
  { id: 'admin', label: 'Admin Panel', icon: Settings },
];

export default function Home() {
  const [page, setPage] = useState('dashboard');
  const pages = {
    dashboard: <Dashboard />,
    'bus-search': <BusSearch />,
    'route-search': <RouteSearch />,
    'pass-checker': <PassChecker />,
    admin: <AdminPanel />,
  };
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="bus-icon">🚌</div>
          <h1>Smart Bus<br />Pass Checker</h1>
          <p>Chennai MTC Guide</p>
        </div>
        <nav className="sidebar-nav">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${page === id ? 'active' : ''}`} onClick={() => setPage(id)}>
              <Icon /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>
          MTC Chennai Bus Network
        </div>
      </aside>
      <main className="main">
        {pages[page]}
      </main>
    </div>
  );
}
