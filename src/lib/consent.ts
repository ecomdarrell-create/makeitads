export type ConsentSource = 'banner' | 'preferences';

export interface ConsentState {
  preferences: boolean;
  analytics: boolean;
  timestamp: number;
  source: ConsentSource;
}

const CONSENT_KEY = 'makeitads_cookie_consent';
const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // 1 an

export function buildConsent(
  prefs: { preferences: boolean; analytics: boolean },
  source: ConsentSource
): ConsentState {
  return {
    ...prefs,
    timestamp: Date.now(),
    source,
  };
}

export function readConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ConsentState;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (e) {
    return null;
  }
}

export function writeConsent(consent: ConsentState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
}

export function isConsentValid(consent: ConsentState | null): boolean {
  if (!consent) return false;
  const isExpired = Date.now() - consent.timestamp > CONSENT_MAX_AGE_MS;
  return !isExpired;
}

export function purgeNonEssentialCookies(): void {
  if (typeof document === 'undefined') return;
  
  // Liste des cookies connus à supprimer (GA4, etc.)
  const cookiesToPurge = ['_ga', '_ga_', '_gid', '_gat', 'fbp', 'fbq'];
  
  cookiesToPurge.forEach((cookieName) => {
    // Suppression pour le domaine actuel
    document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    // Suppression pour le sous-domaine (au cas où)
    document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${window.location.hostname};`;
  });
}