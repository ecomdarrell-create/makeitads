import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  CalendarClock,
  CreditCard,
  Crown,
  KeyRound,
  LifeBuoy,
  Mail,
  Megaphone,
  MessageSquare,
  ShieldCheck,
  UserRound,
  Fingerprint,
} from 'lucide-react';
import { normalizePlanId } from '@/config/pricing.config';
import { SettingsProfileForm } from '@/components/dashboard/SettingsProfileForm';
import { ReferralCard } from '@/components/dashboard/ReferralCard';
import { DangerZone } from '@/components/dashboard/DangerZone';
import { PasskeyManager } from '@/components/dashboard/PasskeyManager';
import { getCurrencySymbol, normalizeCurrency } from '@/lib/currency';

const ADMIN_EMAILS = ['ecomdarrell@gmail.com'];

const planNames: Record<string, string> = {
  free: 'Démo',
  pro: 'Pro',
  premium: 'Premium',
  enterprise: 'Élite',
};

const planColors: Record<string, string> = {
  free: 'bg-gray-100 text-[#050A2B] ring-gray-200',
  pro: 'bg-orange-50 text-[#F4511E] ring-orange-200',
  premium: 'bg-orange-50 text-[#F4511E] ring-orange-200',
  enterprise: 'bg-[#050A2B] text-white ring-[#050A2B]',
};

function formatDate(dateString: string | null): string {
  if (!dateString) return '—';
  try {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
}

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const isAdmin = user.email
    ? ADMIN_EMAILS.includes(user.email.toLowerCase().trim())
    : false;

  const { data: profile } = await supabase
    .from('profiles')
    .select(
      'first_name, last_name, phone, currency, plan, credits_balance, plan_expires_at, referral_code, referral_count, created_at'
    )
    .eq('id', user.id)
    .maybeSingle();

  const plan = normalizePlanId(profile?.plan);
  const currency = normalizeCurrency(profile?.currency);
  const currencySymbol = getCurrencySymbol(currency);
  const displayName =
    [profile?.first_name, profile?.last_name].filter(Boolean).join(' ') ||
    user.email?.split('@')[0] ||
    'Utilisateur';
  const expiresAt = profile?.plan_expires_at;
  const hasExpiry = Boolean(expiresAt);
  const isDemo = plan === 'free';

  return (
    <div className="mx-auto max-w-5xl space-y-4 px-3 py-5 sm:space-y-6 sm:px-6 sm:py-8 overflow-x-hidden">

      <header>
        <p className="mb-0.5 text-[11px] font-medium text-[#F4511E] sm:mb-1 sm:text-xs">
          Compte & préférences
        </p>
        <h1 className="text-lg font-semibold text-[#050A2B] sm:text-2xl">Paramètres</h1>
        <p className="mt-1.5 max-w-2xl text-[12px] leading-relaxed text-[#475569] sm:mt-2 sm:text-sm">
          Gérez les informations de votre compte, votre formule et vos préférences MakeItAds.
        </p>
      </header>

      {/* Résumé */}
      <section aria-label="Résumé du compte" className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
        <article className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:gap-4 sm:rounded-2xl sm:p-4 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[#050A2B] sm:h-10 sm:w-10">
            <UserRound className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-medium text-[#475569] sm:text-[11px]">Compte</p>
            <p className="truncate text-[13px] font-semibold text-[#050A2B] sm:text-sm">{displayName}</p>
          </div>
        </article>

        <article className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:gap-4 sm:rounded-2xl sm:p-4 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#F4511E] sm:h-10 sm:w-10">
            <CreditCard className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-medium text-[#475569] sm:text-[11px]">Solde</p>
            <p className="text-[13px] font-semibold text-[#050A2B] sm:text-sm">
              {profile?.credits_balance ?? 0} crédits
            </p>
          </div>
        </article>

        <article className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:gap-4 sm:rounded-2xl sm:p-4 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#050A2B] text-white sm:h-10 sm:w-10">
            <BadgeCheck className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-medium text-[#475569] sm:text-[11px]">Formule</p>
            <div className="flex items-center gap-2">
              <p className="text-[13px] font-semibold text-[#050A2B] sm:text-sm">{planNames[plan]}</p>
              <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-medium ring-1 ring-inset sm:text-[10px] ${planColors[plan]}`}>
                {currencySymbol}
              </span>
            </div>
          </div>
        </article>
      </section>

      {/* Section admin — 4 cartes responsive */}
      {isAdmin && (
        <section
          aria-label="Administration"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-3"
        >
          <Link
            href="/dashboard/admin"
            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all hover:border-[#F4511E] hover:shadow-[0_8px_32px_rgba(244,81,30,0.15)] active:scale-[0.99] sm:rounded-2xl sm:p-4 min-w-0"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4511E] text-white shadow-sm sm:h-10 sm:w-10">
              <Crown className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-[#050A2B] sm:text-sm">Espace Admin</p>
              <p className="mt-0.5 text-[11px] text-[#475569] sm:text-xs">Statistiques, utilisateurs, revenus</p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F4511E]" />
          </Link>

          <Link
            href="/admin/announcements"
            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all hover:border-[#F4511E] hover:shadow-[0_8px_32px_rgba(244,81,30,0.15)] active:scale-[0.99] sm:rounded-2xl sm:p-4 min-w-0"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#050A2B] text-white shadow-sm sm:h-10 sm:w-10">
              <Megaphone className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-[#050A2B] sm:text-sm">Annonces</p>
              <p className="mt-0.5 text-[11px] text-[#475569] sm:text-xs">Publier des nouveautés</p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#050A2B]" />
          </Link>

          <Link
            href="/admin/academy"
            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all hover:border-[#F4511E] hover:shadow-[0_8px_32px_rgba(244,81,30,0.15)] active:scale-[0.99] sm:rounded-2xl sm:p-4 min-w-0"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#050A2B] text-white shadow-sm sm:h-10 sm:w-10">
              <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-[#050A2B] sm:text-sm">Academy</p>
              <p className="mt-0.5 text-[11px] text-[#475569] sm:text-xs">Rédiger des articles</p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#050A2B]" />
          </Link>

          <Link
            href="/dashboard/admin/support"
            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all hover:border-[#F4511E] hover:shadow-[0_8px_32px_rgba(244,81,30,0.15)] active:scale-[0.99] sm:rounded-2xl sm:p-4 min-w-0"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#050A2B] text-white shadow-sm sm:h-10 sm:w-10">
              <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-[#050A2B] sm:text-sm">Support client</p>
              <p className="mt-0.5 text-[11px] text-[#475569] sm:text-xs">Répondre aux messages</p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#050A2B]" />
          </Link>
        </section>
      )}

      {/* Profil */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:rounded-2xl">
        <div className="flex items-start gap-2.5 border-b border-gray-100 px-4 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
          <UserRound className="mt-0.5 h-4 w-4 text-[#F4511E] sm:h-5 sm:w-5" />
          <div>
            <h2 className="text-[13px] font-semibold text-[#050A2B] sm:text-sm">Profil professionnel</h2>
            <p className="mt-0.5 text-[11px] text-[#475569] sm:mt-1 sm:text-xs">
              Ces informations orientent le contexte de vos recommandations.
            </p>
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <SettingsProfileForm
            firstName={profile?.first_name || ''}
            lastName={profile?.last_name || ''}
            phone={profile?.phone || ''}
            currency={currency}
          />
        </div>
      </section>

      {/* Formule & facturation */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:rounded-2xl">
        <div className="flex items-start gap-2.5 border-b border-gray-100 px-4 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
          <CreditCard className="mt-0.5 h-4 w-4 text-[#F4511E] sm:h-5 sm:w-5" />
          <div>
            <h2 className="text-[13px] font-semibold text-[#050A2B] sm:text-sm">Formule & facturation</h2>
            <p className="mt-0.5 text-[11px] text-[#475569] sm:mt-1 sm:text-xs">Détails de votre abonnement en cours.</p>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <dl className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[11px] text-[#475569] sm:text-xs">Plan actuel</dt>
              <dd className="text-[12px] font-semibold text-[#050A2B] sm:text-sm">{planNames[plan]}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[11px] text-[#475569] sm:text-xs">Crédits disponibles</dt>
              <dd className="text-[12px] font-semibold text-[#050A2B] sm:text-sm">{profile?.credits_balance ?? 0}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[11px] text-[#475569] sm:text-xs">Devise</dt>
              <dd className="text-[12px] font-semibold text-[#050A2B] sm:text-sm">{currency} ({currencySymbol})</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[11px] text-[#475569] sm:text-xs">Date d&apos;expiration</dt>
              <dd className="flex items-center gap-1.5 text-[12px] font-semibold text-[#050A2B] sm:text-sm">
                {hasExpiry ? (
                  <>
                    <CalendarClock className="h-3 w-3 text-[#475569] sm:h-3.5 sm:w-3.5" />
                    {formatDate(expiresAt)}
                  </>
                ) : isDemo ? (
                  <span className="text-[#475569]">Formule gratuite (sans limite)</span>
                ) : (
                  <span className="text-[#475569]">Non définie</span>
                )}
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex flex-col gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:gap-3">
            <Link
              href="/dashboard/pricing"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#F4511E] px-4 text-[11px] font-semibold text-white transition-colors hover:bg-[#d93a10] sm:text-xs"
            >
              {isDemo ? 'Passer à un plan payant' : 'Gérer ma formule'}
              <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </Link>
            <Link
              href="/dashboard/credits/recharge"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full px-4 text-[11px] font-semibold text-white transition-colors hover:bg-[#1a1a1a] sm:text-xs"
              style={{ backgroundColor: '#000000' }}
            >
              Recharger des crédits
            </Link>
          </div>
        </div>
      </section>

      {/* Connexion rapide (Passkeys) */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:rounded-2xl">
        <div className="flex items-start gap-2.5 border-b border-gray-100 px-4 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
          <Fingerprint className="mt-0.5 h-4 w-4 text-[#F4511E] sm:h-5 sm:w-5" />
          <div>
            <h2 className="text-[13px] font-semibold text-[#050A2B] sm:text-sm">
              Connexion rapide (Passkeys)
            </h2>
            <p className="mt-0.5 text-[11px] text-[#475569] sm:mt-1 sm:text-xs">
              Connectez-vous avec Face ID, Touch ID, Windows Hello ou l&apos;empreinte digitale.
            </p>
          </div>
        </div>
        <PasskeyManager />
      </section>

      {/* ✅ Sécurité + Parrainage : corrections mobile (min-w-0, overflow, wrap forcé + graisse allégée) */}
      <section className="grid w-full grid-cols-1 items-start gap-3 overflow-hidden sm:gap-4 lg:grid-cols-2">
        <article className="min-w-0 w-full overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:rounded-2xl sm:p-5">
          <div className="flex items-start gap-2.5 sm:gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-[#050A2B] sm:h-10 sm:w-10">
              <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[13px] font-medium text-[#050A2B] sm:text-sm">Sécurité du compte</h2>
              <p className="mt-0.5 break-all text-[11px] text-[#475569] sm:mt-1 sm:text-xs">{user.email}</p>
              <p className="mt-2 text-[10px] leading-relaxed text-[#475569] sm:mt-3 sm:text-[11px]">
                L&apos;adresse e-mail sert à la connexion. Utilisez le lien sécurisé pour renouveler votre mot de passe.
              </p>
              <Link
                href="/forgot-password"
                className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium text-white transition-colors hover:bg-[#1a1a1a] sm:mt-4 sm:min-h-10 sm:gap-2 sm:px-4 sm:text-xs"
                style={{ backgroundColor: '#000000' }}
              >
                <KeyRound className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                Réinitialiser le mot de passe
              </Link>
            </div>
          </div>
        </article>

        {/* Wrapper qui contient le parrainage, force le retour à la ligne et allège les titres */}
        <div className="min-w-0 w-full overflow-hidden [&_*]:min-w-0 [&_*]:break-words [&_h2]:font-medium [&_h3]:font-medium [&_h4]:font-medium">
          <ReferralCard code={profile?.referral_code || null} count={profile?.referral_count ?? 0} />
        </div>
      </section>

      {/* Support */}
      <section className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:rounded-2xl sm:p-5 min-w-0">
        <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#F4511E] shadow-sm sm:h-10 sm:w-10">
            <LifeBuoy className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <div className="min-w-0">
            <h2 className="text-[13px] font-medium text-[#050A2B] sm:text-sm">Besoin d&apos;assistance ?</h2>
            <p className="mt-0.5 text-[11px] text-[#475569] sm:mt-1 sm:text-xs">
              Notre équipe peut vous aider sur le compte, les crédits et les paiements.
            </p>
          </div>
        </div>
        <a
          href="mailto:support@makeitads.pro"
          className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-[11px] font-medium text-white transition-colors hover:bg-[#1a1a1a] sm:min-h-10 sm:px-5 sm:text-xs"
          style={{ backgroundColor: '#000000' }}
        >
          <Mail className="h-3.5 w-3.5" />
          Écrire à l&apos;équipe
        </a>
      </section>

      <DangerZone />
    </div>
  );
}