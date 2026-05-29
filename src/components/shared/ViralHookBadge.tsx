import { Quote } from 'lucide-react';

interface ViralHookBadgeProps {
  hook: string;
}

export default function ViralHookBadge({ hook }: ViralHookBadgeProps) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-violet-500/10 via-transparent to-emerald-500/5 border border-violet-500/20 p-4 group hover:border-violet-500/30 transition-all duration-300">
      <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <Quote className="w-4 h-4 text-violet-400" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-400">Gancho Viral</span>
        </div>
        <p className="text-sm text-slate-200 font-medium leading-relaxed italic">
          &ldquo;{hook}&rdquo;
        </p>
      </div>
    </div>
  );
}
