'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  buildConsent,
  isConsentValid,
  readConsent,
  writeConsent,
  type ConsentSource,
  type ConsentState,
} from '@/lib/consent';
import { CookieBanner } from './CookieBanner';
import { CookiePreferencesModal } from './CookiePreferencesModal';
import { ConsentScripts } from './ConsentScripts';

interface ConsentContextValue {
  consent: ConsentState | null;
  ready: boolean;
  isPreferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: (source?: ConsentSource) => void;
  rejectAll: (source?: ConsentSource) => void;
  savePreferences: (
    prefs: { preferences: boolean; analytics: boolean },
    source?: ConsentSource
  ) => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error('useConsent doit être utilisé dans ConsentProvider');
  }
  return ctx;
}

export default function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentState | null>(null);
  const [ready, setReady] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  useEffect(() => {
    const stored = readConsent();
    if (isConsentValid(stored)) {
      setConsent(stored);
    } else {
      setConsent(null);
    }
    setReady(true);
  }, []);

  const acceptAll = useCallback((source: ConsentSource = 'banner') => {
    const next = buildConsent({ preferences: true, analytics: true }, source);
    writeConsent(next);
    setConsent(next);
    setIsPreferencesOpen(false);
  }, []);

  const rejectAll = useCallback((source: ConsentSource = 'banner') => {
    const next = buildConsent({ preferences: false, analytics: false }, source);
    writeConsent(next);
    setConsent(next);
    setIsPreferencesOpen(false);
  }, []);

  const savePreferences = useCallback(
    (
      prefs: { preferences: boolean; analytics: boolean },
      source: ConsentSource = 'preferences'
    ) => {
      const next = buildConsent(prefs, source);
      writeConsent(next);
      setConsent(next);
      setIsPreferencesOpen(false);
    },
    []
  );

  const openPreferences = useCallback(() => setIsPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setIsPreferencesOpen(false), []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      consent,
      ready,
      isPreferencesOpen,
      openPreferences,
      closePreferences,
      acceptAll,
      rejectAll,
      savePreferences,
    }),
    [
      consent,
      ready,
      isPreferencesOpen,
      openPreferences,
      closePreferences,
      acceptAll,
      rejectAll,
      savePreferences,
    ]
  );

  return (
    <ConsentContext.Provider value={value}>
      {children}
      {ready && !consent && <CookieBanner />}
      {ready && isPreferencesOpen && <CookiePreferencesModal />}
      <ConsentScripts />
    </ConsentContext.Provider>
  );
}