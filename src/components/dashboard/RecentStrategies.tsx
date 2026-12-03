import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface Strategy {
  id: string;
  title: string;
  type: string;
  platform: string | null;
  credits_cost: number;
  created_at: string;
}

interface RecentStrategiesProps {
  strategies: Strategy[];
}

export function RecentStrategies({ strategies }: RecentStrategiesProps) {
  if (strategies.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-xs sm:text-sm font-semibold text-[#111827]">Vos dernières stratégies</h3>
        <Link 
          href="/dashboard/strategies" 
          className="inline-flex items-center gap-1 rounded-full border border-[#6366F1]/20 bg-[#6366F1]/5 px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-[#6366F1] transition-colors hover:bg-[#6366F1]/10 h-[28px] sm:h-[32px]"
        >
          Voir tout
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="divide-y divide-gray-100">
        {strategies.map((strategy) => (
          <Link
            key={strategy.id}
            href={`/dashboard/strategies/${strategy.id}`}
            className="block px-4 py-3 sm:px-5 sm:py-3.5 hover:bg-gray-50/80 transition-colors"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h4 className="text-xs sm:text-sm font-medium text-[#111827] truncate">{strategy.title}</h4>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold ${
                    strategy.type === 'flash' 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                      : 'bg-[#6366F1]/10 text-[#6366F1] border border-[#6366F1]/20'
                  }`}>
                    {strategy.type === 'flash' ? 'Diagnostic' : 'Stratégie'}
                  </span>
                  {strategy.platform && (
                    <span className="text-[10px] sm:text-xs text-gray-500">
                      {strategy.platform}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-[10px] sm:text-xs font-semibold text-[#6366F1]">{strategy.credits_cost} crédits</p>
                <p className="text-[9px] sm:text-[10px] text-gray-500 mt-0.5">
                  {new Date(strategy.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}