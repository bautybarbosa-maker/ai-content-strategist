import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  Wrench,
  Settings,
  Zap,
  Sparkles,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { getCredits } from '../../lib/aiService';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard de Nichos' },
  { to: '/trends', icon: TrendingUp, label: 'Cazador de Tendencias' },
  { to: '/tools', icon: Wrench, label: 'Herramientas IA' },
  { to: '/settings', icon: Settings, label: 'Configuración' },
];

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const credits = getCredits();
  const isPro = localStorage.getItem('aic_tier') === 'pro';

  const navContent = (
    <>
      <div className="p-5 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-600/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-100 leading-tight">AI Content</h1>
            <p className="text-[10px] text-slate-500 font-medium">Strategist</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
              }`
            }
          >
            <item.icon className="w-4.5 h-4.5 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800/80 space-y-3">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400">Créditos</span>
            <span className="text-xs font-semibold text-slate-200">
              {credits.remaining}/{credits.total}
            </span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${(credits.used / credits.total) * 100}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-600 mt-2">
            {isPro ? 'Plan Pro · Ilimitado' : `${credits.remaining} de ${credits.total} usos este mes`}
          </p>
        </div>

        {!isPro && (
          <button
            onClick={() => {
              localStorage.setItem('aic_tier', 'pro');
              localStorage.setItem('aic_credits_used', '0');
              window.location.reload();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-600/20 hover:shadow-violet-500/30"
          >
            <Zap className="w-4 h-4" />
            Upgrade a Pro
          </button>
        )}
      </div>
    </>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center text-slate-400"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-black/40 border-r border-slate-800/60 backdrop-blur-xl z-40">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-slate-950 border-r border-slate-800 flex flex-col">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
