import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RecentStrategiesSkeleton } from './RecentStrategiesSkeleton';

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
  isLoading?: boolean; // ✅ Nouveau paramètre optionnel
}

export function RecentStrategies({ strategies, isLoading = false }: RecentStrategiesProps) {
  // ✅ Afficher le skeleton si isLoading est true
  if (isLoading) {
    return <RecentStrategiesSkeleton />;
  }

  if (strategies.length === 0) {
    return null;
  }

  return (
    <div
      className="rounded-[20px] border shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden"
      style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(5, 10, 43, 0.08)' }}
    >
      <div
        className="px-4 py-3 sm:px-5 sm:py-4 border-b flex items-center justify-between"
        style={{ borderColor: 'rgba(5, 10, 43, 0.08)' }}
      >
        <h3 className="text-xs sm:text-sm font-semibold" style={{ color: '#050A2B' }}>
          Vos dernières stratégies
        </h3>
        <Link
          href="/dashboard/strategies"
          className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] sm:text-[11px] font-semibold transition-colors h-[28px] sm:h-[32px] hover:bg-black/5"
          style={{
            borderColor: '#050A2B',
            backgroundColor: 'transparent',
            color: '#050A2B',
          }}
        >
          Voir tout
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="divide-y" style={{ borderColor: 'rgba(5, 10, 43, 0.08)' }}>
        {strategies.map((strategy) => {
          const cleanTitle = strategy.title.replace(/^(IA\s*[-:]\s*|🤖\s*|🤖\s*IA\s*[-:]\s*)/i, '').trim();

          return (
            <Link
              key={strategy.id}
              href={`/dashboard/strategies/${strategy.id}`}
              className="block px-4 py-3 sm:px-5 sm:py-3.5 transition-colors hover:bg-black/5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs sm:text-sm font-medium truncate" style={{ color: '#050A2B' }}>
                    {cleanTitle}
                  </h4>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold border ${
                        strategy.type === 'flash'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                          : ''
                      }`}
                      style={strategy.type !== 'flash' ? {
                        backgroundColor: 'rgba(244, 81, 30, 0.10)',
                        color: '#D93A10',
                        borderColor: 'rgba(244, 81, 30, 0.25)',
                      } : {}}
                    >
                      {strategy.type === 'flash' ? 'Diagnostic' : 'Stratégie'}
                    </span>
                    {strategy.platform && (
                      <span className="text-[10px] sm:text-xs" style={{ color: '#475569' }}>
                        {strategy.platform}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[10px] sm:text-xs font-semibold" style={{ color: '#050A2B' }}>
                    {strategy.credits_cost} crédits
                  </p>
                  <p className="text-[9px] sm:text-[10px] mt-0.5" style={{ color: '#475569' }}>
                    {new Date(strategy.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}