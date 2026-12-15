import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { BackButton } from '@/components/ui/BackButton';
import { RECHARGE_PACKS } from '@/config/pricing.config';

const PACK_STYLES = [
  {
    border: 'border-gray-200 hover:border-gray-300',
    badge: 'bg-gray-700',
    price: 'text-[#050A2B]',
    cta: 'text-[#F4511E]',
  },
  {
    border: 'border-orange-200 hover:border-orange-300 shadow-[0_8px_30px_-12px_rgba(244,81,30,0.15)]',
    badge: 'bg-[#F4511E]',
    price: 'text-[#F4511E]',
    cta: 'text-[#F4511E]',
  },
  {
    border: 'border-gray-200 hover:border-gray-300',
    badge: 'bg-[#050A2B]',
    price: 'text-[#050A2B]',
    cta: 'text-[#050A2B]',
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
        <circle cx="32" cy="32" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="#F4511E"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${gap}`}
          style={{ transition: 'stroke-dasharray 0.8s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[15px] sm:text-lg font-bold leading-none text-[#050A2B]">
          {value}
        </span>
        <span className="mt-0.5 text-[8px] sm:text-[9px] uppercase tracking-wide font-medium text-[#475569]">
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
    <div className="px-3 py-4 sm:px-6 sm:py-6 max-w-4xl mx-auto">
      <BackButton href="/dashboard/credits" label="Retour aux crédits" />

      <div className="mb-4 sm:mb-5">
        <h1 className="text-[15px] sm:text-xl font-semibold mb-0.5 sm:mb-1 text-[#050A2B]">
          Recharger mes crédits
        </h1>
        <p className="text-[10px] sm:text-xs leading-relaxed text-[#475569]">
          Achetez un pack. Crédits ajoutés instantanément après paiement.
        </p>
        <p className="mt-2 text-[12px] sm:text-sm font-semibold leading-relaxed text-[#050A2B]">
          Sans abonnement, achetez uniquement les crédits dont vous avez besoin.
        </p>
      </div>

      <div className="mb-4 sm:mb-5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3 sm:p-3.5">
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

      {user && (
        <div className="mb-4 sm:mb-5 flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 sm:p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
          <BalanceRing value={balance} />
          <div className="min-w-0">
            <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wide text-[#475569]">
              Solde actuel
            </p>
            <p className="text-[15px] sm:text-base font-semibold mt-0.5 text-[#050A2B]">
              {balance} crédit{balance > 1 ? 's' : ''} disponible{balance > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3 mb-4 sm:mb-5">
        {RECHARGE_PACKS.map((pack, i) => {
          const style = PACK_STYLES[i % PACK_STYLES.length];
          const href = buildUrl(pack.chariowUrl);

          return (
            <Link
              key={pack.id}
              href={href}
              className={`group relative flex flex-col rounded-2xl border bg-white p-3 sm:p-4 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] ${style.border}`}
            >
              {pack.popular && (
                <span className={`absolute -top-2 left-1/2 -translate-x-1/2 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm whitespace-nowrap ${style.badge}`}>
                  Populaire
                </span>
              )}

              <div className="mb-2.5 sm:mb-3">
                <p className="text-base sm:text-lg font-bold leading-tight text-[#050A2B]">
                  {pack.label}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-[#475569]">
                  {pack.description}
                </p>
              </div>

              <div className="mt-auto border-t border-gray-100 pt-2.5">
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

      <div className="flex items-start gap-2 rounded-2xl border border-gray-200 bg-white p-2.5 sm:p-3 shadow-sm">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 text-[#475569]" />
        <div>
          <p className="text-[10px] sm:text-[11px] font-medium text-[#050A2B]">
            Paiement 100 % sécurisé
          </p>
          <p className="mt-0.5 text-[9px] sm:text-[10px] leading-relaxed text-[#475569]">
            Mobile Money (Orange, Wave, MTN, Moov) et cartes bancaires. Crédits ajoutés dès validation.
          </p>
        </div>
      </div>

      <p className="mt-4 text-center text-[10px] text-[#475569]">
        Besoin de crédits renouvelés chaque mois ?{' '}
        <Link
          href="/dashboard/pricing"
          className="font-semibold transition-colors hover:underline text-[#F4511E]"
        >
          Voir les abonnements
        </Link>
      </p>
    </div>
  );
}