'use client';

import { Suspense, useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Headset, Gift, CheckCircle2, X } from 'lucide-react';
import { AuthPasswordField } from '@/components/auth/AuthPasswordField';
import { CurrencyCombobox } from '@/components/ui/CurrencyCombobox';
import { CountryCombobox } from '@/components/ui/CountryCombobox';

function InfoBadge({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex items-center">
      <button 
        type="button" 
        onClick={() => setOpen((prev) => !prev)} 
        onMouseEnter={() => setOpen(true)} 
        onMouseLeave={() => setOpen(false)} 
        aria-label="Plus d'informations" 
        className="ml-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[9px] font-bold transition-colors hover:border-[var(--ml-orange)] hover:bg-[var(--ml-orange-tint)] hover:text-[var(--ml-orange-btn)]"
        style={{ borderColor: "var(--ml-border)", backgroundColor: "var(--ml-bg)", color: "var(--ml-navy-60)" }}
      >
        !
      </button>
      {open && (
        <span 
          className="absolute left-6 top-1/2 z-20 w-[240px] -translate-y-1/2 rounded-lg border p-2.5 text-[10px] leading-relaxed shadow-lg"
          style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)", color: "var(--ml-navy-60)" }}
        >
          {text}
        </span>
      )}
    </span>
  );
}

function SignupForm() {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '', currency: '', country: '' });
  const [manualReferralCode, setManualReferralCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [checking, setChecking] = useState(true);
  const [emailSent, setEmailSent] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawRedirect = searchParams.get('redirect') || '/dashboard/pricing';
  const redirectTo = rawRedirect.startsWith('plan-') ? '/dashboard/pricing' : rawRedirect;
  
  const urlReferralCode = (searchParams.get('ref') || '').toUpperCase().trim();
  const effectiveReferralCode = manualReferralCode.trim().toUpperCase() || urlReferralCode;

  useEffect(() => {
    const checkSession = async () => {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        window.location.href = redirectTo;
        return;
      }
      setChecking(false);
    };
    checkSession();
  }, [router, redirectTo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.firstName.trim() || formData.firstName.trim().length < 2) { setError('Le prénom est obligatoire (au moins 2 caractères).'); setLoading(false); return; }
    if (!formData.lastName.trim() || formData.lastName.trim().length < 2) { setError('Le nom est obligatoire (au moins 2 caractères).'); setLoading(false); return; }
    if (formData.password.length < 6) { setError('Le mot de passe doit contenir au moins 6 caractères'); setLoading(false); return; }
    if (formData.password !== confirmPassword) { setError('Les deux mots de passe ne correspondent pas.'); setLoading(false); return; }
    if (!formData.currency) { setError('Merci de sélectionner votre devise.'); setLoading(false); return; }
    if (!formData.country) { setError('Merci de sélectionner votre pays de résidence.'); setLoading(false); return; }

    const cleanFirstName = formData.firstName.trim();
    const cleanLastName = formData.lastName.trim();
    const cleanReferralCode = effectiveReferralCode;

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
          data: {
            first_name: cleanFirstName,
            last_name: cleanLastName,
            currency: formData.currency,
            country: formData.country,
            plan_type: 'free',
            referral_code: cleanReferralCode || null,
          },
        },
      });

      if (error) {
        const msg = error.message.toLowerCase();
        if (msg.includes('already registered') || msg.includes('already been registered')) setError('Cet email est déjà utilisé. Connectez-vous à la place.');
        else if (msg.includes('rate limit')) setError('Trop de tentatives. Patientez quelques minutes et réessayez.');
        else if (msg.includes('password')) setError('Mot de passe trop faible. Utilisez au moins 6 caractères.');
        else if (msg.includes('email')) setError('Adresse email invalide. Vérifiez et réessayez.');
        else setError('Impossible de créer votre compte. Vérifiez vos informations et réessayez.');
        setLoading(false);
        return;
      }

      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) { setError('Cet email est déjà utilisé. Connectez-vous plutôt via la page de connexion.'); setLoading(false); return; }

      if (cleanReferralCode && data.user?.id) {
        try {
          const refResponse = await fetch('/api/referral', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ referral_code: cleanReferralCode, referee_id: data.user.id }) });
          if (!refResponse.ok) { const refData = await refResponse.json().catch(() => ({})); console.warn('[signup] Parrainage non enregistré:', refData?.error || refResponse.status); }
        } catch (refError) { console.warn('Erreur parrainage:', refError); }
      }

      if (data.user?.id) {
        try {
          await fetch('/api/profile/bootstrap', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' }, 
            body: JSON.stringify({ 
              userId: data.user.id, 
              firstName: cleanFirstName, 
              lastName: cleanLastName, 
              currency: formData.currency,
              country: formData.country 
            }) 
          });
        } catch (profileError) { console.warn('Erreur enregistrement profil:', profileError); }
      }

      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        window.location.href = redirectTo;
        return;
      }

      setEmailSent(true);
      setLoading(false);
    } catch {
      setError('Une erreur est survenue. Veuillez réessayer.');
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-6" style={{ backgroundColor: "var(--ml-bg)" }}>
        <div className="w-full max-w-[420px]">
          <div className="rounded-[var(--ml-radius-lg)] border p-4 shadow-sm sm:p-6" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}>
            <div className="animate-pulse space-y-3">
              <div className="h-5 w-3/4 rounded" style={{ backgroundColor: "var(--ml-blue-soft)" }} />
              <div className="h-3 w-1/2 rounded" style={{ backgroundColor: "var(--ml-blue-soft)" }} />
              <div className="h-10 rounded-xl" style={{ backgroundColor: "var(--ml-blue-soft)" }} />
              <div className="h-10 rounded-xl" style={{ backgroundColor: "var(--ml-blue-soft)" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (emailSent) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-6" style={{ backgroundColor: "var(--ml-bg)" }}>
        <div className="w-full max-w-[420px]">
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[var(--ml-radius-lg)] border p-5 text-center shadow-sm sm:p-7" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)", boxShadow: "0 20px 60px rgba(0,9,74,0.04)" }}>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
              <Mail className="h-7 w-7 text-emerald-600" />
            </div>
            <h1 className="mb-2 text-lg font-semibold sm:text-xl" style={{ color: "var(--ml-navy)" }}>Vérifiez votre email</h1>
            <p className="mb-4 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ml-navy-60)" }}>
              Un lien de confirmation a été envoyé à <strong className="break-all" style={{ color: "var(--ml-navy)" }}>{formData.email}</strong>.<br />
              Cliquez sur le lien pour activer votre compte et accéder à votre stratégie.
            </p>
            <p className="mb-5 text-[10px] sm:text-[11px]" style={{ color: "var(--ml-navy-60)" }}>Vous ne recevez rien ? Vérifiez vos spams ou réessayez dans 2 minutes.</p>
            <Link 
              href={`/login?redirect=${encodeURIComponent(redirectTo)}`} 
              className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all sm:text-sm"
              style={{ 
                backgroundColor: "var(--ml-orange-btn)",
                boxShadow: "0 4px 12px rgba(217,58,16,0.3)"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#b8300d")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-orange-btn)")}
            >
              Aller à la connexion
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-6" style={{ backgroundColor: "var(--ml-bg)" }}>
      <div className="w-full max-w-[420px]">
        <div className="mb-4 text-center">
          <h1 className="text-base font-semibold tracking-tight sm:text-lg">
            <span style={{ color: "var(--ml-navy)" }}>MakeIt</span><span style={{ color: "var(--ml-orange)" }}>Ads</span>
          </h1>
          <p className="mx-auto mt-1.5 max-w-xs text-[11px] leading-relaxed sm:text-xs" style={{ color: "var(--ml-navy-60)" }}>La plateforme N°1 pour automatiser votre acquisition client en Afrique.</p>
        </div>

        <div className="rounded-[var(--ml-radius-lg)] border p-4 shadow-sm sm:p-6" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)", boxShadow: "0 20px 60px rgba(0,9,74,0.04)" }}>
          <div className="mb-4">
            <h2 className="mb-0.5 text-lg font-semibold sm:text-xl" style={{ color: "var(--ml-navy)" }}>Créer votre compte</h2>
            <p className="text-[11px] sm:text-xs" style={{ color: "var(--ml-navy-60)" }}>Commencez à construire de meilleures stratégies publicitaires.</p>
          </div>

          {(urlReferralCode || manualReferralCode.trim()) && (
            <div className="mb-3 rounded-xl border p-2.5" style={{ borderColor: "var(--ml-orange)", backgroundColor: "var(--ml-orange-tint)" }}>
              <p className="flex items-center gap-1.5 text-[10px] font-medium sm:text-[11px]" style={{ color: "var(--ml-orange-btn)" }}>
                <Gift className="h-3 w-3" style={{ color: "var(--ml-orange-btn)" }} />
                {urlReferralCode ? 'Vous avez été invité par un membre MakeItAds' : 'Code parrain renseigné'}
              </p>
              <p className="mt-0.5 text-[9px] sm:text-[10px]" style={{ color: "var(--ml-navy-60)" }}>Votre parrain recevra un bonus dès votre premier paiement.</p>
            </div>
          )}

          {error && (
            <div className="mb-3 rounded border border-red-200 bg-red-50 p-2 text-[11px] text-red-700 sm:text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="firstName" className="mb-1 block text-[11px] font-medium sm:text-xs" style={{ color: "var(--ml-navy)" }}>Prénom *</label>
                <input 
                  id="firstName" 
                  type="text" 
                  required 
                  minLength={2} 
                  value={formData.firstName} 
                  onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))} 
                  className="min-h-10 w-full rounded-xl border px-3 py-2.5 text-xs outline-none transition-colors sm:min-h-11 sm:text-sm" 
                  style={{ borderColor: "var(--ml-border)", backgroundColor: "var(--ml-surface)", color: "var(--ml-navy)" }}
                  placeholder="Jean"
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "var(--ml-navy)";
                    e.currentTarget.style.boxShadow = "0 0 0 2px var(--ml-blue-soft)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "var(--ml-border)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>
              <div>
                <label htmlFor="lastName" className="mb-1 block text-[11px] font-medium sm:text-xs" style={{ color: "var(--ml-navy)" }}>Nom *</label>
                <input 
                  id="lastName" 
                  type="text" 
                  required 
                  minLength={2} 
                  value={formData.lastName} 
                  onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))} 
                  className="min-h-10 w-full rounded-xl border px-3 py-2.5 text-xs outline-none transition-colors sm:min-h-11 sm:text-sm" 
                  style={{ borderColor: "var(--ml-border)", backgroundColor: "var(--ml-surface)", color: "var(--ml-navy)" }}
                  placeholder="Dupont"
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "var(--ml-navy)";
                    e.currentTarget.style.boxShadow = "0 0 0 2px var(--ml-blue-soft)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "var(--ml-border)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-[11px] font-medium sm:text-xs" style={{ color: "var(--ml-navy)" }}>Email</label>
              <input 
                id="email" 
                type="email" 
                required 
                value={formData.email} 
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} 
                className="min-h-10 w-full rounded-xl border px-3 py-2.5 text-xs outline-none transition-colors sm:min-h-11 sm:text-sm" 
                style={{ borderColor: "var(--ml-border)", backgroundColor: "var(--ml-surface)", color: "var(--ml-navy)" }}
                placeholder="vous@exemple.com"
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--ml-navy)";
                  e.currentTarget.style.boxShadow = "0 0 0 2px var(--ml-blue-soft)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "var(--ml-border)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            <div>
              <AuthPasswordField 
                id="password" 
                label="Mot de passe" 
                value={formData.password} 
                onChange={(password) => setFormData((prev) => ({ ...prev, password }))} 
                autoComplete="new-password" 
              />
            </div>

            <div>
              <AuthPasswordField 
                id="confirmPassword" 
                label="Confirmer le mot de passe" 
                value={confirmPassword} 
                onChange={setConfirmPassword} 
                autoComplete="new-password" 
              />
            </div>

            <div>
              <label htmlFor="currency" className="mb-1 flex items-center text-[11px] font-medium sm:text-xs" style={{ color: "var(--ml-navy)" }}>
                En quelle devise souhaitez-vous voir le SaaS ? *
                <InfoBadge text="Tous les prix de la plateforme s'afficheront dans cette devise." />
              </label>
              <CurrencyCombobox value={formData.currency} onChange={(currency) => setFormData((prev) => ({ ...prev, currency }))} placeholder="Sélectionnez votre devise…" />
            </div>

            <div>
              <label htmlFor="country" className="mb-1 flex items-center text-[11px] font-medium sm:text-xs" style={{ color: "var(--ml-navy)" }}>
                Pays de résidence *
                <InfoBadge text="Nous utilisons cette information pour adapter certaines fonctionnalités et connaître la répartition de notre communauté." />
              </label>
              <CountryCombobox value={formData.country} onChange={(country) => setFormData((prev) => ({ ...prev, country }))} placeholder="Sélectionnez votre pays…" />
            </div>

            <div>
              <label htmlFor="referralCode" className="mb-1 flex items-center gap-1.5 text-[11px] font-medium sm:text-xs" style={{ color: "var(--ml-navy)" }}>
                <Gift className="h-3 w-3" style={{ color: "var(--ml-orange)" }} />
                Code de parrainage <span style={{ color: "var(--ml-navy-60)" }}>(optionnel)</span>
              </label>
              <div className="relative">
                <input 
                  id="referralCode" 
                  type="text" 
                  value={manualReferralCode} 
                  onChange={(e) => setManualReferralCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12))} 
                  disabled={!!urlReferralCode} 
                  className="min-h-10 w-full rounded-xl border px-3 py-2.5 font-mono text-xs uppercase tracking-wider outline-none transition-colors sm:min-h-11 sm:text-sm" 
                  style={{ 
                    borderColor: "var(--ml-border)", 
                    backgroundColor: urlReferralCode ? "var(--ml-bg)" : "var(--ml-surface)", 
                    color: "var(--ml-navy)" 
                  }}
                  placeholder={urlReferralCode ? `Code détecté : ${urlReferralCode}` : 'Ex : ABC123XY'} 
                  maxLength={12} 
                  autoComplete="off"
                  onFocus={(e) => {
                    if (!urlReferralCode) {
                      e.currentTarget.style.borderColor = "var(--ml-navy)";
                      e.currentTarget.style.boxShadow = "0 0 0 2px var(--ml-blue-soft)";
                    }
                  }}
                  onBlur={(e) => {
                    if (!urlReferralCode) {
                      e.currentTarget.style.borderColor = "var(--ml-border)";
                      e.currentTarget.style.boxShadow = "none";
                    }
                  }}
                />
                {manualReferralCode && !urlReferralCode && (
                  <button 
                    type="button" 
                    onClick={() => setManualReferralCode('')} 
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 transition-colors" 
                    aria-label="Effacer le code"
                    style={{ color: "var(--ml-navy-60)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--ml-bg)"; e.currentTarget.style.color = "var(--ml-navy)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "var(--ml-navy-60)"; }}
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
                {urlReferralCode && <CheckCircle2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />}
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="w-full rounded-full px-4 py-2.5 text-xs font-bold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
              style={{ 
                backgroundColor: "var(--ml-orange-btn)",
                boxShadow: "0 4px 12px rgba(217,58,16,0.3)"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#b8300d")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-orange-btn)")}
            >
              {loading ? 'Création de votre compte...' : 'Créer mon compte'}
            </button>

            <Link 
              href="mailto:support@makeitads.pro" 
              className="flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm"
              style={{ borderColor: "var(--ml-border)", backgroundColor: "var(--ml-bg)", color: "var(--ml-navy)" }}
              onMouseEnter={(e) => { 
                e.currentTarget.style.borderColor = "var(--ml-orange)"; 
                e.currentTarget.style.backgroundColor = "var(--ml-orange-tint)"; 
                e.currentTarget.style.color = "var(--ml-orange-btn)"; 
              }}
              onMouseLeave={(e) => { 
                e.currentTarget.style.borderColor = "var(--ml-border)"; 
                e.currentTarget.style.backgroundColor = "var(--ml-bg)"; 
                e.currentTarget.style.color = "var(--ml-navy)"; 
              }}
            >
              <Headset className="h-4 w-4" />
              Contacter le support
            </Link>
          </form>

          <div className="mt-5 text-center">
            <p className="text-xs sm:text-sm" style={{ color: "var(--ml-navy-60)" }}>
              Vous avez déjà un compte ?{' '}
              <Link 
                href={`/login?redirect=${encodeURIComponent(redirectTo)}`} 
                className="font-medium transition-colors hover:underline"
                style={{ color: "var(--ml-orange-btn)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#b8300d")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ml-orange-btn)")}
              >
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SignupSkeleton() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-6" style={{ backgroundColor: "var(--ml-bg)" }}>
      <div className="w-full max-w-[420px]">
        <div className="rounded-[var(--ml-radius-lg)] border p-4 shadow-sm sm:p-6" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}>
          <div className="animate-pulse space-y-3">
            <div className="h-5 w-3/4 rounded" style={{ backgroundColor: "var(--ml-blue-soft)" }} />
            <div className="h-3 w-1/2 rounded" style={{ backgroundColor: "var(--ml-blue-soft)" }} />
            <div className="h-10 rounded-xl" style={{ backgroundColor: "var(--ml-blue-soft)" }} />
            <div className="h-10 rounded-xl" style={{ backgroundColor: "var(--ml-blue-soft)" }} />
            <div className="h-10 rounded-xl" style={{ backgroundColor: "var(--ml-blue-soft)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<SignupSkeleton />}>
      <SignupForm />
    </Suspense>
  );
}