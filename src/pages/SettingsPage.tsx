import { useState } from 'react';
import {
  Settings,
  User,
  CreditCard,
  Shield,
  LogOut,
  Check,
  Zap,
  Star,
  ArrowUpRight,
  BarChart3,
} from 'lucide-react';
import { getCredits } from '../lib/aiService';

export default function SettingsPage() {
  const [tier, setTier] = useState(localStorage.getItem('aic_tier') || 'free');
  const credits = getCredits();

  const handleUpgrade = () => {
    localStorage.setItem('aic_tier', 'pro');
    localStorage.setItem('aic_credits_used', '0');
    setTier('pro');
  };

  const handleDowngrade = () => {
    localStorage.setItem('aic_tier', 'free');
    localStorage.setItem('aic_credits_used', '0');
    setTier('free');
  };

  const planDetails = {
    free: {
      name: 'Free',
      icon: Star,
      color: 'text-slate-400',
      bg: 'bg-slate-800/50',
      border: 'border-slate-700/50',
      price: '$0',
      features: [
        '10 análisis de nicho por mes',
        'Pipeline de producción básico',
        'Directorio de herramientas',
        'Acceso a tendencias Free',
      ],
    },
    pro: {
      name: 'Pro',
      icon: Zap,
      color: 'text-violet-400',
      bg: 'bg-gradient-to-br from-violet-500/10 to-indigo-500/5',
      border: 'border-violet-500/20',
      price: '$19',
      features: [
        '100 análisis de nicho por mes',
        'Pipeline completo + prompts',
        'Ingeniería inversa de videos',
        'Tendencias premium + alerts',
        'Exportación de blueprints',
        'Soporte prioritario',
      ],
    },
  };

  const current = planDetails[tier as keyof typeof planDetails];

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-xl lg:text-2xl font-bold text-slate-100">Configuración</h1>
        <p className="text-sm text-slate-500 mt-1">Gestiona tu suscripción y créditos</p>
      </div>

      {/* Credit Usage */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-sm font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-violet-400" />
          Uso de Créditos
        </h2>
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-3xl font-bold text-slate-100">
              {credits.remaining}
              <span className="text-lg font-normal text-slate-500">/{credits.total}</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">Créditos disponibles este mes</p>
          </div>
          <div className="text-right text-xs text-slate-600">
            <p>{credits.used} usados</p>
            <p>Resetea el 28 de cada mes</p>
          </div>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all duration-500"
            style={{ width: `${(credits.used / credits.total) * 100}%` }}
          />
        </div>
      </div>

      {/* Plan Comparison */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.entries(planDetails).map(([key, plan]) => {
          const isActive = tier === key;
          const PlanIcon = plan.icon;
          return (
            <div
              key={key}
              className={`rounded-2xl p-6 border transition-all duration-300 ${
                isActive
                  ? `${plan.bg} ${plan.border} ring-1 ring-violet-500/30`
                  : 'bg-slate-900/50 border-slate-800 opacity-70 hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <PlanIcon className={`w-5 h-5 ${plan.color}`} />
                  <h3 className="text-lg font-bold text-slate-100">{plan.name}</h3>
                </div>
                <span className="text-xl font-bold text-slate-100">
                  {plan.price}
                  <span className="text-xs font-normal text-slate-500">/mes</span>
                </span>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                    <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${isActive ? 'text-emerald-400' : 'text-slate-600'}`} />
                    {f}
                  </li>
                ))}
              </ul>
              {isActive ? (
                <div className="text-center py-2 px-4 bg-slate-800/50 rounded-xl text-xs text-slate-400 border border-slate-700/30">
                  Plan actual
                </div>
              ) : (
                <button
                  onClick={key === 'pro' ? handleUpgrade : handleDowngrade}
                  className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white"
                >
                  {key === 'pro' ? 'Upgrade a Pro' : 'Downgrade a Free'}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Profile Info */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-sm font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <User className="w-4 h-4 text-violet-400" />
          Perfil
        </h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-3 bg-slate-800/30 rounded-xl">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
              U
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">Usuario Demo</p>
              <p className="text-xs text-slate-500">demo@email.com</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-xl">
            <Shield className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-sm font-medium text-slate-200">Cuenta verificada</p>
              <p className="text-xs text-slate-500">Verificación por email</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
