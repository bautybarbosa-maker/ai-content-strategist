import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import type { PipelinePhase } from '../../types';
import CopyButton from './CopyButton';
import ViralHookBadge from './ViralHookBadge';

interface PipelineStepProps {
  phase: PipelinePhase;
  isLast: boolean;
  index: number;
}

const phaseColors = ['from-violet-500/20 to-indigo-500/5 border-violet-500/20', 'from-emerald-500/20 to-teal-500/5 border-emerald-500/20', 'from-amber-500/20 to-orange-500/5 border-amber-500/20'];
const phaseBadges = ['bg-violet-500/20 text-violet-300', 'bg-emerald-500/20 text-emerald-300', 'bg-amber-500/20 text-amber-300'];

export default function PipelineStep({ phase, isLast, index }: PipelineStepProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="relative flex-1 min-w-0">
      {!isLast && (
        <div className="hidden lg:block absolute top-12 left-[60%] right-0 h-[2px] bg-gradient-to-r from-slate-700 to-slate-700/20 z-0" />
      )}
      <div
        className={`relative z-10 rounded-xl border bg-gradient-to-br ${phaseColors[index]} backdrop-blur-sm overflow-hidden transition-all duration-300 ${expanded ? 'shadow-lg shadow-slate-900/50' : 'hover:border-slate-600/50'}`}
      >
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full text-left p-5 cursor-pointer"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold ${phaseBadges[index]}`}>
                {phase.orden}
              </span>
              <h3 className="text-base font-semibold text-slate-100">{phase.titulo}</h3>
            </div>
            {expanded ? (
              <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
            )}
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">{phase.descripcion_paso}</p>
        </button>

        {expanded && (
          <div className="px-5 pb-5 space-y-4 animate-fade-in">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Prompt de IA</span>
                <CopyButton text={phase.prompt_copiable} />
              </div>
              <pre className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 leading-relaxed overflow-x-auto whitespace-pre-wrap max-h-32 overflow-y-auto">
                {phase.prompt_copiable}
              </pre>
            </div>

            <ViralHookBadge hook={phase.hook_viral} />

            {phase.herramientas_sugeridas.length > 0 && (
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 block">Herramientas sugeridas</span>
                <div className="flex flex-wrap gap-2">
                  {phase.herramientas_sugeridas.map((tool) => (
                    <a
                      key={tool.nombre}
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700/80 rounded-lg text-xs text-slate-300 hover:text-slate-100 border border-slate-700/50 transition-all duration-200 group"
                    >
                      {tool.nombre}
                      <ExternalLink className="w-3 h-3 opacity-0 -ml-1.5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                      <span className="text-[10px] text-slate-500 hidden sm:inline">· {tool.rol}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
