import { Sparkles } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({ message = 'Analizando tu nicho con IA...' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-6">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-slate-700/50 border-t-violet-500 rounded-full animate-spin" />
        <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-violet-400 animate-pulse" />
      </div>
      <div className="text-center">
        <p className="text-slate-300 text-lg font-medium">{message}</p>
        <p className="text-slate-500 text-sm mt-1">Procesando tendencias, métricas y pipeline...</p>
      </div>
    </div>
  );
}
