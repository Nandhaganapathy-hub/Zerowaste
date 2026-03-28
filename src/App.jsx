import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';

// Pages
import Dashboard from './pages/Dashboard';
import Predictor from './pages/Predictor';
import NGOs from './pages/NGOs';
import Logistics from './pages/Logistics';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';
import Support from './pages/Support';

function SidebarItem({ to, icon, label }) {
  const location = useLocation();
  const isActive = location.pathname === to || (to === '/' && location.pathname === '');
  
  if (isActive) {
    return (
      <Link className="flex items-center gap-3 text-[#2ff3ad] before:w-1.5 before:h-1.5 before:bg-[#2ff3ad] before:rounded-full before:animate-pulse font-spacemono uppercase tracking-widest text-xs py-2 px-3 rounded-lg bg-[#2ff3ad]/5 transition-all" to={to}>
        <span className="material-symbols-outlined shrink-0 text-xl w-6">{icon}</span>
        {label}
      </Link>
    );
  }
  
  return (
    <Link className="flex items-center gap-3 text-slate-500 hover:text-[#699cff] transition-colors font-spacemono uppercase tracking-widest text-xs py-2 px-3 hover:bg-[#2ff3ad]/5 duration-300" to={to}>
      <span className="material-symbols-outlined shrink-0 text-xl w-6">{icon}</span>
      {label}
    </Link>
  );
}

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-on-background font-body selection:bg-primary selection:text-on-primary">
      
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col p-6 w-64 border-r border-[#2ff3ad]/10 bg-[#090e1c] z-50">
        <div className="mb-10">
          <Link to="/">
            <h1 className="font-syne font-bold text-2xl text-[#2ff3ad] max-[1024px]:text-xl uppercase tracking-tighter drop-shadow-[0_0_8px_rgba(47,243,173,0.5)]">Zerowaste</h1>
          </Link>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-spacemono uppercase tracking-widest text-[10px] text-primary/70">Network Pulse: Active</span>
          </div>
        </div>
        
        <nav className="flex-1 space-y-4">
          <SidebarItem to="/" icon="dashboard" label="Dashboard" />
          <SidebarItem to="/predictor" icon="analytics" label="Predictor" />
          <SidebarItem to="/ngos" icon="volunteer_activism" label="NGOs" />
          <SidebarItem to="/logistics" icon="local_shipping" label="Logistics" />
          <SidebarItem to="/alerts" icon="notifications_active" label="Alerts" />
          <SidebarItem to="/settings" icon="settings" label="Settings" />
        </nav>
        
        <div className="mt-auto pt-6 border-t border-outline-variant/20">
          <button className="w-full bg-primary-container text-on-primary-container font-spacemono uppercase tracking-widest text-xs py-3 rounded-lg hover:shadow-[0_0_15px_rgba(47,243,173,0.4)] transition-all mb-4">
            Export Report
          </button>
          <Link className="flex items-center gap-3 text-slate-500 hover:text-[#699cff] transition-colors font-spacemono uppercase tracking-widest text-xs py-2 px-3" to="/support">
            <span className="material-symbols-outlined text-xl w-6">help</span>
            Support
          </Link>
        </div>
      </aside>

      {/* Main Container */}
      <main className="ml-64 flex-1 h-screen overflow-y-auto relative">
        <header className="fixed top-0 right-0 left-64 z-40 flex justify-between items-center px-8 h-16 border-b border-[#2ff3ad]/10 bg-[#090e1c]/80 backdrop-blur-xl">
          <div className="flex items-center gap-6">
            <span className="font-syne font-extrabold text-[#2ff3ad] text-lg tracking-tighter">ZEROWASTE DASHBOARD</span>
            <nav className="hidden md:flex gap-6">
              <span className="text-[#2ff3ad] font-bold border-b-2 border-[#2ff3ad] pb-1 font-syne text-sm tracking-tighter">Canteen-04</span>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group hover:cursor-pointer">
              <span className="material-symbols-outlined text-slate-400 group-hover:text-[#699cff] transition-all">notifications</span>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-tertiary rounded-full"></span>
            </div>
            <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/30">
              <span className="font-spacemono text-xs text-on-surface-variant">OPERATOR_882</span>
              <img alt="Staff Avatar" className="w-8 h-8 rounded-full border border-primary/20 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDADjKTe_UDTNIJcI3ltOp0wKDZoNEX8zEZSPdf_vg8j-RyzxXSMLBKSjd6Tfmrl7Y-0591lZZWvSuuIQrZh_bhfohIztzhF2Mj1B4DW43nf58KyRNjTmuWOXP4c5lZ78B6Q9VDpKAPsTY0UVDYexTx3-u43xKW7Cu1DLnLj39AQXtG_uvtEks1bkmE87NRaH-HcOUvra46rYu9kpIsRBYhzzzxDQYGRgTrF_fFGgLONKnen14RVaXlGhwHNeXmwqe-0sbHT-Z7BV71" />
            </div>
          </div>
        </header>

        {/* Dynamic Route Content */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/predictor" element={<Predictor />} />
          <Route path="/ngos" element={<NGOs />} />
          <Route path="/logistics" element={<Logistics />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/support" element={<Support />} />
        </Routes>
      </main>
    </div>
  );
}
