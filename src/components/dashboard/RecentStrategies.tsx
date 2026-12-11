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
    <div 
      className="rounded-[var(--ml-radius-md)] border shadow-[0_2px_8px_rgba(0,9,74,0.04)] overflow-hidden transition-colors hover:border-[var(--ml-navy)]"
      style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}
    >
      <div 
        className="px-4 py-3 sm:px-5 sm:py-4 border-b flex items-center justify-between"
        style={{ borderColor: "var(--ml-border)" }}
      >
        <h3 className="text-xs sm:text-sm font-semibold" style={{ color: "var(--ml-navy)" }}>
          Vos dernières stratégies
        </h3>
        <Link 
          href="/dashboard/strategies" 
          className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] sm:text-[11px] font-semibold transition-colors h-[28px] sm:h-[32px] hover:bg-[var(--ml-blue-soft)]"
          style={{ 
            borderColor: "var(--ml-navy)", 
            backgroundColor: "var(--ml-surface)",
            color: "var(--ml-navy)"
          }}
        >
          Voir tout
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      
      <div className="divide-y" style={{ borderColor: "var(--ml-border)" }}>
        {strategies.map((strategy) => {
          const cleanTitle = strategy.title.replace(/^(IA\s*[-:]\s*|🤖\s*|🤖\s*IA\s*[-:]\s*)/i, '').trim();

          return (
            <Link
              key={strategy.id}
              href={`/dashboard/strategies/${strategy.id}`}
              className="block px-4 py-3 sm:px-5 sm:py-3.5 transition-colors hover:bg-[var(--ml-bg)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs sm:text-sm font-medium truncate" style={{ color: "var(--ml-navy)" }}>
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
                        backgroundColor: "var(--ml-orange-tint)", 
                        color: "var(--ml-orange-btn)", 
                        borderColor: "var(--ml-orange)" 
                      } : {}}
                    >
                      {strategy.type === 'flash' ? 'Diagnostic' : 'Stratégie'}
                    </span>
                    {strategy.platform && (
                      <span className="text-[10px] sm:text-xs" style={{ color: "var(--ml-navy-60)" }}>
                        {strategy.platform}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[10px] sm:text-xs font-semibold" style={{ color: "var(--ml-navy)" }}>
                    {strategy.credits_cost} crédits
                  </p>
                  <p className="text-[9px] sm:text-[10px] mt-0.5" style={{ color: "var(--ml-navy-60)" }}>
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