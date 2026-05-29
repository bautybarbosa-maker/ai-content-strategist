import { useState } from 'react';
import {
  TrendingUp,
  Copy,
  Check,
  ExternalLink,
  Search,
  Lock,
  Globe,
  AlertCircle,
  Sparkles,
  Hash,
  Zap,
} from 'lucide-react';
import { mockTrends } from '../lib/mockData';
import type { TrendItem } from '../types';

const platformColors: Record<string, string> = {
  TikTok: 'bg-black border-white/10 text-white',
  'Instagram Reels': 'bg-gradient-to-br from-purple-500 to-pink-500 text-white',
  'YouTube Shorts': 'bg-red-600 text-white',
};

function TrendCard({ trend }: { trend: TrendItem }) {
  const [copied, setCopied] = useState(false);
  const [showScript, setShowScript] = useState(false);
  const [reverseLoading, setReverseLoading] = useState(false);

  const isPro = localStorage.getItem('aic_tier') === 'pro';

  const handleCopyScript = async () => {
    await navigator.clipboard.writeText(trend.script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReverseEngineer = () => {
    if (!isPro) {
      alert('Funcionalidad Premium. Haz upgrade a Pro para usar ingeniería inversa.');
      return;
    }
    setReverseLoading(true);
    setTimeout(() => {
      setReverseLoading(false);
      alert('¡Template generado! Estructura: Hook + Desarrollo + CTA. Revisa la consola para el breakdown completo.');
    }, 2000);
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700/70 transition-all duration-300 group">
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-slate-100 leading-snug mb-1">{trend.title}</h3>
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium ${platformColors[trend.platform] || 'bg-slate-800 text-slate-300'}`}>
                <Globe className="w-2.5 h-2.5" />
                {trend.platform}
              </span>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {trend.growth}
              </span>
            </div>
          </div>
          <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-green-500/5 border border-emerald-500/20 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
        </div>

        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-1.5">Nicho aplicable</span>
          <p className="text-xs text-slate-400">{trend.niche}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {trend.tags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-800/50 rounded-md text-[10px] text-slate-400 border border-slate-700/30">
              <Hash className="w-2.5 h-2.5" />
              {tag}
            </span>
          ))}
        </div>

        {showScript && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Script Base</span>
              <button
                onClick={handleCopyScript}
                className="inline-flex items-center gap-1 px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-[10px] text-slate-300 transition-all"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copiado' : 'Copiar'}
              </button>
            </div>
            <pre className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
              {trend.script}
            </pre>
          </div>
        )}

        <div className="flex gap-2 pt-1">
          <button
            onClick={() => setShowScript(!showScript)}
            className="flex-1 px-3 py-2 bg-slate-800/50 hover:bg-slate-700/50 text-xs text-slate-300 rounded-lg border border-slate-700/30 transition-all duration-200"
          >
            {showScript ? 'Ocultar Script' : 'Ver Script Base'}
          </button>
          <button
            onClick={handleReverseEngineer}
            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gradient-to-r from-violet-600/80 to-indigo-600/80 hover:from-violet-600 hover:to-indigo-600 text-xs text-white font-medium rounded-lg transition-all duration-200"
          >
            {reverseLoading ? (
              <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : !isPro ? (
              <Lock className="w-3 h-3" />
            ) : (
              <Zap className="w-3 h-3" />
            )}
            {reverseLoading ? 'Analizando...' : 'Ing. Inversa'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TrendHijackerPage() {
  const [search, setSearch] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [urlLoading, setUrlLoading] = useState(false);

  const filtered = mockTrends.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.niche.toLowerCase().includes(search.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))
  );

  const isPro = localStorage.getItem('aic_tier') === 'pro';

  const handleUrlAnalyze = () => {
    if (!urlInput.trim()) return;
    if (!isPro) {
      alert('Funcionalidad Premium. Haz upgrade a Pro.');
      return;
    }
    setUrlLoading(true);
    setTimeout(() => {
      setUrlLoading(false);
      alert('¡Video analizado! Estructura extraída: Hook (primeros 3s) → Desarrollo (20s) → CTA (5s). Plantilla guardada en tu dashboard.');
    }, 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-slate-100">Cazador de Tendencias</h1>
          <p className="text-sm text-slate-500 mt-1">Formatos que están explotando esta semana</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filtrar tendencias..."
            className="w-full sm:w-64 pl-9 pr-4 py-2 bg-slate-900/80 border border-slate-700/50 rounded-xl text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition-all"
          />
        </div>
      </div>

      {/* Reverse Engineer Section */}
      <div className={`rounded-xl border p-5 ${isPro ? 'bg-gradient-to-br from-violet-500/5 via-slate-900 to-indigo-500/5 border-violet-500/20' : 'bg-slate-900/50 border-slate-800'}`}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isPro ? 'bg-violet-500/20' : 'bg-slate-800'}`}>
              {isPro ? <Zap className="w-5 h-5 text-violet-400" /> : <Lock className="w-5 h-5 text-slate-500" />}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-200">Ingeniería Inversa de Videos</p>
              <p className="text-xs text-slate-500">Pega un link de TikTok o Reel y desglosamos su estructura</p>
            </div>
          </div>
          {!isPro && (
            <button
              onClick={() => {
                localStorage.setItem('aic_tier', 'pro');
                localStorage.setItem('aic_credits_used', '0');
                window.location.reload();
              }}
              className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-semibold rounded-xl"
            >
              Desbloquear Premium
            </button>
          )}
        </div>
        {isPro && (
          <div className="mt-4 flex gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://tiktok.com/@user/video/123..."
              className="flex-1 px-4 py-2 bg-slate-900/80 border border-slate-700/50 rounded-xl text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
            />
            <button
              onClick={handleUrlAnalyze}
              disabled={urlLoading || !urlInput.trim()}
              className="px-5 py-2 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-700 text-white text-sm font-medium rounded-xl transition-all"
            >
              {urlLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Analizar'
              )}
            </button>
          </div>
        )}
      </div>

      {/* Trends Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <AlertCircle className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-500 text-sm">No se encontraron tendencias con ese filtro</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((trend) => (
            <TrendCard key={trend.id} trend={trend} />
          ))}
        </div>
      )}
    </div>
  );
}
