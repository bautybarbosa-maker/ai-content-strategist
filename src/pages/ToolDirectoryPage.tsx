import { useState } from 'react';
import { Search, ExternalLink, Sparkles, Wrench, Mic, Image, Cpu, Filter } from 'lucide-react';
import { mockTools } from '../lib/mockData';
import type { ToolItem } from '../types';

const categoryIcons: Record<string, typeof Wrench> = {
  Edición: Wrench,
  Voz: Mic,
  Imagen: Image,
  Automatización: Cpu,
};

const categoryColors: Record<string, string> = {
  Edición: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  Voz: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  Imagen: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Automatización: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
};

const categories = ['Todas', 'Edición', 'Voz', 'Imagen', 'Automatización'];

const priceBadgeColors: Record<string, string> = {
  Gratis: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Freemium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Paid: 'bg-red-500/10 text-red-400 border-red-500/20',
};

function ToolCard({ tool }: { tool: ToolItem }) {
  const Icon = categoryIcons[tool.category] || Wrench;

  return (
    <div className={`bg-slate-900/80 border ${tool.featured ? 'border-violet-500/20' : 'border-slate-800'} rounded-xl p-5 hover:border-slate-700/70 transition-all duration-300 group`}>
      <div className="flex items-start gap-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${categoryColors[tool.category] || 'bg-slate-800 text-slate-400'} transition-colors`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-semibold text-slate-100">{tool.name}</h3>
            {tool.featured && (
              <Sparkles className="w-3.5 h-3.5 text-violet-400 shrink-0" />
            )}
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mb-3">{tool.description}</p>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${priceBadgeColors[tool.price] || 'bg-slate-800 text-slate-400 border-slate-700/30'}`}>
              {tool.price}
            </span>
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${categoryColors[tool.category] || 'bg-slate-800 text-slate-400 border-slate-700/30'}`}>
              {tool.category}
            </span>
            <span className="text-[10px] text-slate-600">{tool.role}</span>
          </div>
        </div>
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 w-9 h-9 rounded-lg bg-slate-800/50 hover:bg-violet-500/20 border border-slate-700/30 hover:border-violet-500/30 flex items-center justify-center text-slate-400 hover:text-violet-400 transition-all duration-200"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

export default function ToolDirectoryPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todas');

  const filtered = mockTools.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase()) ||
      tool.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'Todas' || tool.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl lg:text-2xl font-bold text-slate-100">Directorio de Herramientas IA</h1>
        <p className="text-sm text-slate-500 mt-1">Recursos freemium organizados por etapa de producción</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar herramientas..."
            className="w-full pl-9 pr-4 py-2.5 bg-slate-900/80 border border-slate-700/50 rounded-xl text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition-all"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                category === cat
                  ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20'
                  : 'bg-slate-800/50 text-slate-400 hover:text-slate-200 border border-slate-700/30 hover:border-slate-600/50'
              }`}
            >
              {cat === 'Todas' ? (
                <span className="flex items-center gap-1.5">
                  <Filter className="w-3 h-3" />
                  Todas
                </span>
              ) : (
                cat
              )}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Search className="w-5 h-5 text-slate-600" />
          </div>
          <p className="text-slate-500 text-sm">No hay herramientas que coincidan con tu búsqueda</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
