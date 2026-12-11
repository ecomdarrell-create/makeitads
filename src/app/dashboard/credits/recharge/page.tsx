import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { BackButton } from '@/components/ui/BackButton';
import { RECHARGE_PACKS } from '@/config/pricing.config';

const PACK_STYLES = [
  {
    border: 'border-[var(--ml-border)] hover:border-[var(--ml-navy)]',
    badge: 'bg-[var(--ml-orange)]',
    price: 'text-[var(--ml-navy)]',
    cta: 'text-[var(--ml-orange-btn)]',
    ring: 'var(--ml-orange-btn)',
  },
  {
    border: 'border-[var(--ml-orange)] hover:border-[var(--ml-orange-btn)] shadow-[0_8px_30px_-12px_rgba(255,73,32,0.25)]',
    badge: 'bg-[var(--ml-orange-btn)]',
    price: 'text-[var(--ml-orange-btn)]',
    cta: 'text-[var(--ml-orange-btn)]',
    ring: 'var(--ml-orange)',
  },
  {
    border: 'border-[var(--ml-border)] hover:border-[var(--ml-navy)]',
    badge: 'bg-[var(--ml-navy)]',
    price: 'text-[var(--ml-navy)]',
    cta: 'text-[var(--ml-navy)]',
    ring: 'var(--ml-navy)',
  },
];

function BalanceRing({ value }: { value: number }) {
  const max = Math.max(value, 100);
  const pct = Math.min(value / max, 1);
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * pct;
  const gap = circumference - dash;

  return (
    <div className="relative h-[60px] w-[60px] sm:h-[68px] sm:w-[68px] flex-shrink-0">
      <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="32" cy="32" r={radius} fill="none" stroke="var(--ml-border)" strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="var(--ml-orange-btn)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${gap}`}
          style={{ transition: 'stroke-dasharray 0.8s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[15px] sm:text-lg font-bold leading-none" style={{ color: "var(--ml-navy)" }}>
          {value}
        </span>
        <span className="mt-0.5 text-[8px] sm:text-[9px] uppercase tracking-wide font-medium" style={{ color: "var(--ml-navy-60)" }}>
          crédits
        </span>
      </div>
    </div>
  );
}

export default async function RechargePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let balance = 0;
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('credits_balance, currency')
      .eq('id', user.id)
      .maybeSingle();
    balance = profile?.credits_balance ?? 0;
  }

  const buildUrl = (base: string) => {
    if (!user) {
      return '/signup?redirect=/dashboard/credits/recharge';
    }
    try {
      const url = new URL(base);
      url.searchParams.set('userId', user.id);
      if (user.email) url.searchParams.set('email', user.email);
      return url.toString();
    } catch {
      return base;
    }
  };

  return (
    <div className="px-3 py-4 sm:px-6 sm:py-6 max-w-4xl mx-auto" style={{ backgroundColor: "var(--ml-bg)" }}>
      <BackButton href="/dashboard/credits" label="Retour aux crédits" />

      {/* ═══ EN-TÊTE ═══ */}
      <div className="mb-4 sm:mb-5">
        <h1 className="text-[15px] sm:text-xl font-semibold mb-0.5 sm:mb-1" style={{ color: "var(--ml-navy)" }}>
          Recharger mes crédits
        </h1>
        <p className="text-[10px] sm:text-xs leading-relaxed" style={{ color: "var(--ml-navy-60)" }}>
          Achetez un pack. Crédits ajoutés instantanément après paiement.
        </p>
        <p className="mt-2 text-[12px] sm:text-sm font-semibold leading-relaxed" style={{ color: "var(--ml-navy)" }}>
          Sans abonnement, achetez uniquement les crédits dont vous avez besoin.
        </p>
      </div>

      {/* ═══ BANNIÈRE D'AVERTISSEMENT ═══ */}
      <div className="mb-4 sm:mb-5 flex items-start gap-2.5 rounded-[var(--ml-radius-md)] border border-amber-200 bg-amber-50/60 p-3 sm:p-3.5">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <div>
          <p className="text-[11px] sm:text-xs font-semibold text-amber-900 leading-snug">
            Important : Les crédits rechargeables à l'unité ne sont pas renouvelés automatiquement.
          </p>
          <p className="mt-0.5 text-[10px] sm:text-[11px] text-amber-800 leading-relaxed">
            Contrairement aux plans principaux (Pro, Premium ou Élite), il s'agit d'un achat ponctuel sans engagement ni renouvellement mensuel.
          </p>
        </div>
      </div>

      {/* ═══ SOLDE ACTUEL ═══ */}
      {user && (
        <div 
          className="mb-4 sm:mb-5 flex items-center gap-3 rounded-[var(--ml-radius-md)] border p-3 sm:p-4 shadow-sm"
          style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}
        >
          <BalanceRing value={balance} />
          <div className="min-w-0">
            <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wide" style={{ color: "var(--ml-navy-60)" }}>
              Solde actuel
            </p>
            <p className="text-[15px] sm:text-base font-semibold mt-0.5" style={{ color: "var(--ml-navy)" }}>
              {balance} crédit{balance > 1 ? 's' : ''} disponible{balance > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      )}

      {/* ═══ PACKS DE CRÉDITS ═══ */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3 mb-4 sm:mb-5">
        {RECHARGE_PACKS.map((pack, i) => {
          const style = PACK_STYLES[i % PACK_STYLES.length];
          const href = buildUrl(pack.chariowUrl);
          
          return (
            <Link
              key={pack.id}
              href={href}
              className={`group relative flex flex-col rounded-[var(--ml-radius-md)] border p-3 sm:p-4 transition-all hover:-translate-y-0.5 hover:shadow-md ${style.border}`}
              style={{ backgroundColor: "var(--ml-surface)" }}
            >
              {pack.popular && (
                <span className={`absolute -top-2 left-1/2 -translate-x-1/2 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm whitespace-nowrap ${style.badge}`}>
                  Populaire
                </span>
              )}

              <div className="mb-2.5 sm:mb-3">
                <p className="text-base sm:text-lg font-bold leading-tight" style={{ color: "var(--ml-navy)" }}>
                  {pack.label}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug" style={{ color: "var(--ml-navy-60)" }}>
                  {pack.description}
                </p>
              </div>

              <div className="mt-auto border-t pt-2.5" style={{ borderColor: "var(--ml-border)" }}>
                <p className={`text-[13px] sm:text-sm font-bold ${style.price}`}>
                  {pack.price.toLocaleString('fr-FR')} FCFA
                </p>
                <span className={`mt-1.5 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold ${style.cta}`}>
                  {user ? 'Recharger' : 'S\'inscrire et recharger'}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ═══ SÉCURITÉ DU PAIEMENT ═══ */}
      <div 
        className="flex items-start gap-2 rounded-[var(--ml-radius-md)] border p-2.5 sm:p-3"
        style={{ backgroundColor: "var(--ml-bg)", borderColor: "var(--ml-border)" }}
      >
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" style={{ color: "var(--ml-navy-60)" }} />
        <div>
          <p className="text-[10px] sm:text-[11px] font-medium" style={{ color: "var(--ml-navy)" }}>
            Paiement 100 % sécurisé
          </p>
          <p className="mt-0.5 text-[9px] sm:text-[10px] leading-relaxed" style={{ color: "var(--ml-navy-60)" }}>
            Mobile Money (Orange, Wave, MTN, Moov) et cartes bancaires. Crédits ajoutés dès validation.
          </p>
        </div>
      </div>

      <p className="mt-4 text-center text-[10px]" style={{ color: "var(--ml-navy-60)" }}>
        Besoin de crédits renouvelés chaque mois ?{' '}
        <Link 
          href="/dashboard/pricing" 
          className="font-semibold transition-colors hover:underline"
          style={{ color: "var(--ml-orange-btn)" }}
        >
          Voir les abonnements
        </Link>
      </p>
    </div>
  );
}