import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Coins, ArrowRight } from 'lucide-react';
import { BackButton } from '@/components/ui/BackButton';

function CreditRing({ value, total, label, color, detail }: { value: number; total: number; label: string; color: string; detail: string }) {
  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const percentage = total > 0 ? Math.min(Math.max(value / total, 0), 1) : 0;
  const dashOffset = circumference * (1 - percentage);

  return (
    <div 
      className="flex min-w-0 items-center gap-3 rounded-[var(--ml-radius-md)] border p-3 sm:p-4 shadow-sm transition-colors hover:border-[var(--ml-navy)]"
      style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}
    >
      <div className="relative h-[68px] w-[68px] shrink-0" aria-label={`${label}: ${value}`}>
        <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
          <circle cx="32" cy="32" r={radius} fill="none" stroke="var(--ml-border)" strokeWidth="7" />
          <circle 
            cx="32" 
            cy="32" 
            r={radius} 
            fill="none" 
            stroke={color} 
            strokeWidth="7" 
            strokeLinecap="round" 
            strokeDasharray={circumference} 
            strokeDashoffset={dashOffset} 
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold" style={{ color: "var(--ml-navy)" }}>
          {value}
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold sm:text-xs" style={{ color: "var(--ml-navy)" }}>{label}</p>
        <p className="mt-1 text-[10px] leading-relaxed" style={{ color: "var(--ml-navy-60)" }}>{detail}</p>
      </div>
    </div>
  );
}

export default async function CreditsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const { data: transactions } = await supabase
    .from('credit_transactions')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(50);

  const creditsBalance = profile?.credits_balance || 0;
  const totalUsed = transactions
    ?.filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0) || 0;
  const totalAdded = transactions
    ?.filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0) || 0;

  const breakdown = {
    strategies: transactions?.filter(t => t.type === 'generation_complete').reduce((sum, t) => sum + Math.abs(t.amount), 0) || 0,
    diagnostics: transactions?.filter(t => t.type === 'generation_flash').reduce((sum, t) => sum + Math.abs(t.amount), 0) || 0,
    welcome: transactions?.filter(t => t.type === 'welcome_bonus').reduce((sum, t) => sum + t.amount, 0) || 0,
  };
  const totalActivity = creditsBalance + totalUsed + totalAdded;
  const totalConsumption = breakdown.strategies + breakdown.diagnostics;

  return (
    <div className="min-h-screen px-4 py-5 sm:px-6 sm:py-6 max-w-5xl mx-auto" style={{ backgroundColor: "var(--ml-bg)" }}>
      <BackButton href="/dashboard" label="Retour au dashboard" />

      {/* ═══ EN-TÊTE ═══ */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-base sm:text-lg font-semibold mb-1" style={{ color: "var(--ml-navy)" }}>
            Vos crédits
          </h1>
          <p className="text-[10px] sm:text-xs" style={{ color: "var(--ml-navy-60)" }}>
            Gérez votre solde et consultez l&apos;historique de vos transactions.
          </p>
        </div>

        <Link
          href="/dashboard/credits/recharge"
          className="inline-flex items-center justify-center gap-2 rounded-full px-[22px] h-[42px] text-[15px] font-bold text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:bg-[#b8300d] flex-shrink-0"
          style={{ 
            backgroundColor: "var(--ml-orange-btn)",
            boxShadow: "0 4px 12px rgba(217,58,16,0.3)"
          }}
        >
          <Coins className="h-4 w-4" />
          Recharger des crédits
        </Link>
      </div>

      {/* ═══ STATISTIQUES GLOBALES ═══ */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 mb-5">
        <CreditRing 
          value={creditsBalance} 
          total={totalActivity} 
          label="Solde actuel" 
          detail="Crédits disponibles" 
          color="var(--ml-orange-btn)" 
        />
        <CreditRing 
          value={totalUsed} 
          total={totalActivity} 
          label="Total utilisé" 
          detail="Crédits consommés" 
          color="var(--ml-navy)" 
        />
        <CreditRing 
          value={totalAdded} 
          total={totalActivity} 
          label="Total ajouté" 
          detail="Crédits reçus" 
          color="#10B981" 
        />
      </div>

      {/* ═══ RÉPARTITION DE LA CONSOMMATION ═══ */}
      <div className="rounded-[var(--ml-radius-md)] border p-3 sm:p-4 mb-5 shadow-sm" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}>
        <h2 className="text-xs sm:text-sm font-semibold mb-3" style={{ color: "var(--ml-navy)" }}>
          Répartition de votre consommation
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <CreditRing 
            value={breakdown.strategies} 
            total={Math.max(totalConsumption, 1)} 
            label="Stratégies complètes" 
            detail="Crédits consommés" 
            color="var(--ml-orange)" 
          />
          <CreditRing 
            value={breakdown.diagnostics} 
            total={Math.max(totalConsumption, 1)} 
            label="Diagnostics flash" 
            detail="Crédits consommés" 
            color="var(--ml-navy-60)" 
          />
          <CreditRing 
            value={breakdown.welcome} 
            total={Math.max(breakdown.welcome, 10)} 
            label="Bonus de bienvenue" 
            detail="Crédits attribués" 
            color="var(--ml-orange-btn)" 
          />
        </div>
      </div>

      {/* ═══ BANNIÈRE DE MISE À NIVEAU (Si plan Free) ═══ */}
      {profile?.plan === 'free' && (
        <div className="rounded-[var(--ml-radius-md)] border p-4 sm:p-5 mb-5" style={{ backgroundColor: "var(--ml-orange-tint)", borderColor: "var(--ml-orange)" }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--ml-navy)" }}>
                Besoin de plus de crédits ?
              </h3>
              <p className="text-xs mb-3" style={{ color: "var(--ml-navy-60)" }}>
                Rechargez un pack de crédits ou passez au plan Pro pour recevoir 50 crédits renouvelés chaque mois.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/dashboard/credits/recharge"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-5 h-[42px] text-sm font-bold text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:bg-[#b8300d]"
                  style={{ 
                    backgroundColor: "var(--ml-orange-btn)",
                    boxShadow: "0 4px 12px rgba(217,58,16,0.3)"
                  }}
                >
                  Recharger maintenant
                </Link>
                <Link
                  href="/dashboard/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-full border px-5 h-[42px] text-sm font-semibold transition-all duration-200 hover:bg-[var(--ml-blue-soft)]"
                  style={{ 
                    borderColor: "var(--ml-navy)", 
                    backgroundColor: "var(--ml-surface)",
                    color: "var(--ml-navy)"
                  }}
                >
                  Voir les plans
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══ HISTORIQUE DES TRANSACTIONS ═══ */}
      <div className="rounded-[var(--ml-radius-md)] border shadow-sm overflow-hidden" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}>
        <div className="px-3 py-3 sm:px-4 sm:py-3 border-b" style={{ backgroundColor: "var(--ml-bg)", borderColor: "var(--ml-border)" }}>
          <h2 className="text-xs sm:text-sm font-semibold" style={{ color: "var(--ml-navy)" }}>
            Historique des transactions
          </h2>
        </div>

        {transactions && transactions.length > 0 ? (
          <div className="divide-y" style={{ borderColor: "var(--ml-border)" }}>
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="px-3 py-3 sm:px-4 transition-colors hover:bg-[var(--ml-bg)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] sm:text-xs font-medium mb-0.5" style={{ color: "var(--ml-navy)" }}>
                      {getTransactionLabel(transaction.type)}
                    </p>
                    <p className="text-[9px] sm:text-[10px]" style={{ color: "var(--ml-navy-60)" }}>
                      {new Date(transaction.created_at).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                    {transaction.description && (
                      <p className="text-[9px] sm:text-[10px] mt-0.5" style={{ color: "var(--ml-navy-60)" }}>
                        {transaction.description}
                      </p>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`text-[10px] sm:text-xs font-semibold ${
                      transaction.amount > 0 ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      {transaction.amount > 0 ? '+' : ''}{transaction.amount} crédits
                    </p>
                    <p className="text-[9px] sm:text-[10px] mt-0.5" style={{ color: "var(--ml-navy-60)" }}>
                      Solde : {transaction.balance_after}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-3 py-6 sm:px-4 sm:py-8 text-center">
            <p className="text-[10px] sm:text-xs" style={{ color: "var(--ml-navy-60)" }}>
              Aucune transaction pour le moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function getTransactionLabel(type: string): string {
  const labels: Record<string, string> = {
    'welcome_bonus': 'Crédits de bienvenue',
    'monthly_quota': 'Crédits mensuels',
    'purchase': 'Achat de crédits',
    'generation_flash': 'Diagnostic flash',
    'generation_complete': 'Stratégie complète',
    'refund': 'Remboursement',
    'adjustment': 'Ajustement',
  };
  return labels[type] || type;
}