'use client';

import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Headset } from 'lucide-react';
import { AuthPasswordField } from '@/components/auth/AuthPasswordField';
import { AuthProviderButtons } from '@/components/auth/AuthProviderButtons';
import { PasskeyLoginButton } from '@/components/auth/PasskeyLoginButton';
import { PasskeySetupPrompt } from '@/components/auth/PasskeySetupPrompt';
import {
  isPlatformAuthenticatorAvailable,
  getPasskeyLabel,
  type PasskeyLabel,
} from '@/lib/passkey/detect';
import { registerPasskey, listPasskeys, isPasskeyApiAvailable } from '@/lib/passkey/client';
import { getPasskeyErrorMessage } from '@/lib/passkey/errors';

const PASSKEY_PROMPT_DISMISSED_KEY = 'makeitads_passkey_prompt_dismissed_until';
const PROMPT_COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000; // 30 jours

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(true);
  const [redirectTo, setRedirectTo] = useState('/dashboard');
  const router = useRouter();
  const emailRef = useRef<HTMLInputElement>(null);

  const [setupOpen, setSetupOpen] = useState(false);
  const [setupLoading, setSetupLoading] = useState(false);
  const [setupError, setSetupError] = useState('');
  const [passkeyLabel, setPasskeyLabel] = useState<PasskeyLabel>({
    label: 'la biométrie',
    icon: 'fingerprint',
  });
  const [pendingRedirect, setPendingRedirect] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const r = params.get('redirect');
      if (r && r.startsWith('/') && !r.startsWith('//')) {
        setRedirectTo(r);
      }
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const checkSession = async () => {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (cancelled) return;
      if (session) {
        const pending = localStorage.getItem('makeitads_pending_strategy');
        router.replace(pending ? '/dashboard/generate' : redirectTo);
        return;
      }
      setChecking(false);
    };
    checkSession();
    return () => {
      cancelled = true;
    };
  }, [router, redirectTo]);

  const goToDestination = (destination: string) => {
    router.refresh();
    window.location.href = destination;
  };

  const shouldPromptPasskeySetup = async (): Promise<boolean> => {
    try {
      if (typeof window === 'undefined') return false;
      const dismissedUntil = Number(localStorage.getItem(PASSKEY_PROMPT_DISMISSED_KEY) || 0);
      if (dismissedUntil > Date.now()) return false;

      const biometricOk = await isPlatformAuthenticatorAvailable();
      if (!biometricOk) return false;

      const supabase = createClient();
      if (!isPasskeyApiAvailable(supabase)) return false;
      const existing = await listPasskeys(supabase);
      if (existing.length > 0) return false;

      setPasskeyLabel(getPasskeyLabel());
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setError('Email ou mot de passe incorrect. Veuillez réessayer.');
        setLoading(false);
        return;
      }

      const pending = localStorage.getItem('makeitads_pending_strategy');
      const finalRedirect = pending ? '/dashboard/generate' : redirectTo;

      const prompt = await shouldPromptPasskeySetup();
      if (prompt) {
        setPendingRedirect(finalRedirect);
        setSetupOpen(true);
        setLoading(false);
        return;
      }

      goToDestination(finalRedirect);
    } catch {
      setError('Une erreur est survenue. Veuillez réessayer.');
      setLoading(false);
    }
  };

  const handleSetupAccept = async () => {
    setSetupLoading(true);
    setSetupError('');
    try {
      const supabase = createClient();
      await registerPasskey(supabase);
      setSetupOpen(false);
      goToDestination(pendingRedirect || redirectTo);
    } catch (err) {
      setSetupError(getPasskeyErrorMessage(err));
      setSetupLoading(false);
    }
  };

  const handleSetupDismiss = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        PASSKEY_PROMPT_DISMISSED_KEY,
        String(Date.now() + PROMPT_COOLDOWN_MS)
      );
    }
    setSetupOpen(false);
    goToDestination(pendingRedirect || redirectTo);
  };

  const handlePasskeySuccess = () => {
    goToDestination(redirectTo);
  };

  const handleUsePassword = () => {
    setTimeout(() => emailRef.current?.focus(), 50);
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-6" style={{ backgroundColor: "var(--ml-bg)" }}>
        <div className="w-full max-w-[400px]">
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

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-6" style={{ backgroundColor: "var(--ml-bg)" }}>
      <div className="w-full max-w-[400px]">
        <div className="mb-4 text-center">
          <h1 className="text-base font-semibold tracking-tight sm:text-lg">
            <span style={{ color: "var(--ml-navy)" }}>MakeIt</span>
            <span style={{ color: "var(--ml-orange)" }}>Ads</span>
          </h1>
          <p className="mx-auto mt-1.5 max-w-xs text-[11px] leading-relaxed sm:text-xs" style={{ color: "var(--ml-navy-60)" }}>
            La plateforme N°1 pour automatiser votre acquisition client en Afrique.
          </p>
        </div>

        <div className="rounded-[var(--ml-radius-lg)] border p-4 shadow-sm sm:p-6" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)", boxShadow: "0 20px 60px rgba(0,9,74,0.04)" }}>
          <div className="mb-4">
            <h2 className="mb-0.5 text-lg font-semibold sm:text-xl" style={{ color: "var(--ml-navy)" }}>
              Bienvenue sur <span style={{ color: "var(--ml-navy)" }}>MakeIt</span>
              <span style={{ color: "var(--ml-orange)" }}>Ads</span>
            </h2>
            <p className="text-[11px] sm:text-xs" style={{ color: "var(--ml-navy-60)" }}>
              Connectez-vous à votre espace marketing.
            </p>
          </div>

          <AuthProviderButtons />
          
          <div className="my-3.5 flex items-center gap-3 text-[9px] sm:text-[10px]" style={{ color: "var(--ml-navy-60)" }}>
            <span className="h-px flex-1" style={{ backgroundColor: "var(--ml-border)" }} />
            OU AVEC VOTRE EMAIL
            <span className="h-px flex-1" style={{ backgroundColor: "var(--ml-border)" }} />
          </div>

          {error && (
            <div className="mb-3 rounded border border-red-200 bg-red-50 p-2 text-[11px] text-red-700 sm:text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label htmlFor="email" className="mb-1 block text-[11px] font-medium sm:text-xs" style={{ color: "var(--ml-navy)" }}>
                Email
              </label>
              <input
                ref={emailRef}
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={setPassword}
                autoComplete="current-password"
              />
            </div>

            <div className="text-right">
              <Link
                href="/forgot-password"
                className="text-[11px] sm:text-xs transition-colors hover:underline"
                style={{ color: "var(--ml-navy-60)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ml-orange)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ml-navy-60)")}
              >
                Mot de passe oublié ?
              </Link>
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
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <PasskeyLoginButton
            onSuccess={handlePasskeySuccess}
            onUsePassword={handleUsePassword}
          />

          <Link
            href="mailto:support@makeitads.pro"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm"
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

          <div className="mt-5 text-center">
            <p className="text-xs sm:text-sm" style={{ color: "var(--ml-navy-60)" }}>
              Vous n&apos;avez pas encore de compte ?{' '}
              <Link 
                href={`/signup?redirect=${encodeURIComponent(redirectTo)}`} 
                className="font-medium transition-colors hover:underline"
                style={{ color: "var(--ml-orange-btn)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#b8300d")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ml-orange-btn)")}
              >
                Créer un compte
              </Link>
            </p>
          </div>
        </div>
      </div>

      <PasskeySetupPrompt
        open={setupOpen}
        label={passkeyLabel}
        loading={setupLoading}
        error={setupError}
        onAccept={handleSetupAccept}
        onDismiss={handleSetupDismiss}
      />
    </div>
  );
}