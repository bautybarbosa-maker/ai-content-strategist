import { useState, useEffect, useRef } from 'react';
import {
  Search,
  Sparkles,
  TrendingUp,
  Swords,
  Zap,
  Globe,
  DollarSign,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  Smartphone,
  BarChart3,
} from 'lucide-react';
import type { NicheAIResponse } from '../types';
import { analyzeNiche, getCredits } from '../lib/aiService';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import ScoreCard from '../components/shared/ScoreCard';
import PipelineStep from '../components/shared/PipelineStep';

const placeholders = [
  'Quiero hacer videos de fútbol...',
  'Contenido viral sin mostrar mi cara...',
  'Ganar dinero con Shorts...',
  'Videos de finanzas personales...',
  'Historias de terror narradas...',
];

const platformIcons: Record<string, string> = {
  TikTok: 'bg-black text-white',
  'Instagram Reels': 'bg-gradient-to-br from-purple-500 to-pink-500 text-white',
  'YouTube Shorts': 'bg-red-600 text-white',
};

export default function NicheFinderPage() {
  const [query, setQuery] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [result, setResult] = useState<NicheAIResponse | null>(null);
  const [error, setError] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [showPlaceholder, setShowPlaceholder] = useState(true);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % placeholders.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async () => {
    const trimmed = query.trim();
    if (!trimmed) return;

    const credits = getCredits();
    if (credits.remaining <= 0) {
      setError('Sin créditos disponibles. Haz upgrade a Pro para continuar.');
      setState('error');
      return;
    }

    setState('loading');
    setShowPlaceholder(false);
    setError('');

    try {
      const data = await analyzeNiche(trimmed);
      setResult(data);
      setState('success');
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    } catch {
      setError('Error al analizar el nicho. Intenta de nuevo.');
      setState('error');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="space-y-8">
      {/* Search Section */}
      <div className={`transition-all duration-500 ${state === 'idle' ? 'pt-12 pb-8' : 'pt-2 pb-4'}`}>
        <div className="text-center mb-6">
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-100">
            {state === 'idle' ? 'Descubre tu Nicho Rentable' : 'Analizar otro nicho'}
          </h1>
          <p className="text-slate-500 mt-2 text-sm">
            {state === 'idle'
              ? 'Cuéntanos tu idea y la IA encontrará el ángulo perfecto para ti'
              : 'Ingresa una nueva idea para analizar'}
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <textarea
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={showPlaceholder ? placeholders[placeholderIndex] : 'Escribe tu idea de contenido...'}
              rows={state === 'idle' ? 3 : 2}
              className="w-full px-5 py-4 pr-14 bg-slate-900/80 border border-slate-700/50 rounded-2xl text-slate-100 placeholder:text-slate-600 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/40 transition-all duration-300"
            />
            <button
              onClick={handleSubmit}
              disabled={state === 'loading' || !query.trim()}
              className="absolute right-3 bottom-3 w-10 h-10 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-700 disabled:text-slate-500 rounded-xl flex items-center justify-center transition-all duration-200"
            >
              {state === 'loading' ? (
                <RefreshCw className="w-4.5 h-4.5 animate-spin" />
              ) : (
                <ArrowRight className="w-4.5 h-4.5" />
              )}
            </button>
          </div>

          {state === 'idle' && (
            <div className="flex flex-wrap gap-2 mt-3 justify-center">
              {['fútbol', 'finanzas', 'historia', 'sin cara'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    setQuery(tag);
                    inputRef.current?.focus();
                  }}
                  className="px-3 py-1.5 text-xs bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-slate-200 rounded-lg border border-slate-700/30 transition-all duration-200"
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Loading State */}
      {state === 'loading' && <LoadingSpinner />}

      {/* Error State */}
      {state === 'error' && (
        <div className="max-w-lg mx-auto bg-red-900/10 border border-red-500/20 rounded-2xl p-6 text-center">
          <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
          <p className="text-red-300 text-sm font-medium">{error}</p>
          <button
            onClick={handleSubmit}
            className="mt-4 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-300 text-sm rounded-xl transition-all duration-200"
          >
            Intentar de nuevo
          </button>
        </div>
      )}

      {/* Results */}
      {state === 'success' && result && (
        <div ref={resultsRef} className="space-y-8 animate-fade-in">
          {/* Niche Header */}
          <div className="bg-gradient-to-br from-violet-500/10 via-slate-900 to-indigo-500/5 border border-violet-500/20 rounded-2xl p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row lg:items-start gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-violet-400" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-400">Nicho Identificado</span>
                </div>
                <h2 className="text-xl lg:text-2xl font-bold text-slate-100 mb-2">{result.info_nicho.nombre}</h2>
                <p className="text-sm text-slate-400 leading-relaxed">{result.info_nicho.descripcion}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {result.info_nicho.plataformas_ideales.map((p) => (
                    <span
                      key={p}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium ${platformIcons[p] || 'bg-slate-800 text-slate-300'}`}
                    >
                      <Smartphone className="w-3 h-3" />
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:w-72 bg-slate-900/60 border border-violet-500/20 rounded-xl p-4 shrink-0">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Ángulo Único IA</span>
                </div>
                <p className="text-sm text-slate-200 font-medium leading-relaxed">{result.info_nicho.sub_nicho_ia}</p>
              </div>
            </div>
          </div>

          {/* Scorecards */}
          <div>
            <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <BarChart3 className="w-4.5 h-4.5 text-violet-400" />
              Métricas del Nicho
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <ScoreCard label="Potencial de Viralidad" value={result.metricas.viralidad} icon="viral" />
              <ScoreCard label="Nivel de Competencia" value={result.metricas.competencia} icon="competition" reverse />
              <ScoreCard label="Dificultad de Producción" value={result.metricas.dificultad} icon="difficulty" reverse />
            </div>
          </div>

          {/* Pipeline */}
          <div>
            <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <TrendingUp className="w-4.5 h-4.5 text-emerald-400" />
              Pipeline de Producción
            </h3>
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-3">
              {result.pipeline_produccion.map((phase, i) => (
                <PipelineStep
                  key={phase.orden}
                  phase={phase}
                  index={i}
                  isLast={i === result.pipeline_produccion.length - 1}
                />
              ))}
            </div>
          </div>

          {/* Monetization */}
          <div>
            <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <DollarSign className="w-4.5 h-4.5 text-amber-400" />
              Estrategia de Monetización
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {result.modelos_monetizacion.map((model, i) => (
                <div
                  key={i}
                  className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 hover:border-amber-500/20 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4 text-amber-400" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400/80">
                      {model.tipo === 'afiliado' ? 'Afiliados' : model.tipo === 'producto_digital' ? 'Producto Digital' : model.tipo === 'sponsor' ? 'Sponsor' : 'Membresía'}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-200 mb-1">{model.titulo}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mb-3">{model.descripcion}</p>
                  {model.roi_estimado && (
                    <div className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-500/10 rounded-lg text-[11px] text-emerald-400">
                      ROI estimado: {model.roi_estimado}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
