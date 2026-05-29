import { TrendingUp, Swords, Zap } from 'lucide-react';

interface ScoreCardProps {
  label: string;
  value: number;
  icon?: 'viral' | 'competition' | 'difficulty';
  reverse?: boolean;
}

function getIcon(icon: ScoreCardProps['icon']) {
  switch (icon) {
    case 'viral': return TrendingUp;
    case 'competition': return Swords;
    case 'difficulty': return Zap;
    default: return TrendingUp;
  }
}

function getColor(value: number, reverse = false) {
  const adjusted = reverse ? 100 - value : value;
  if (adjusted >= 66) return { bar: 'bg-violet-500', glow: 'shadow-violet-500/20', text: 'text-violet-400' };
  if (adjusted >= 34) return { bar: 'bg-amber-500', glow: 'shadow-amber-500/20', text: 'text-amber-400' };
  return { bar: 'bg-emerald-500', glow: 'shadow-emerald-500/20', text: 'text-emerald-400' };
}

export default function ScoreCard({ label, value, icon = 'viral', reverse = false }: ScoreCardProps) {
  const Icon = getIcon(icon);
  const colors = getColor(value, reverse);

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 hover:border-slate-700/70 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className={`w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center ${colors.text}`}>
            <Icon className="w-4.5 h-4.5" />
          </div>
          <span className="text-sm font-medium text-slate-400">{label}</span>
        </div>
        <span className={`text-2xl font-bold ${colors.text}`}>{value}%</span>
      </div>
      <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out ${colors.bar}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-slate-600">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
