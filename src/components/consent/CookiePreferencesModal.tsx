'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, SlidersHorizontal, BarChart3, Check } from 'lucide-react';
import { useConsent } from './ConsentProvider';

function Toggle({
  checked,
  onChange,
  disabled = false,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        disabled ? 'cursor-not-allowed opacity-60' : ''
      } ${checked ? 'bg-[#F4511E]' : 'bg-white/15'}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

export function CookiePreferencesModal() {
  const { consent, closePreferences, savePreferences, acceptAll, rejectAll } = useConsent();

  const [prefs, setPrefs] = useState({
    preferences: consent?.preferences ?? false,
    analytics: consent?.analytics ?? false,
  });

  useEffect(() => {
    if (consent) {
      setPrefs({
        preferences: consent.preferences,
        analytics: consent.analytics,
      });
    }
  }, [consent]);

  const categories = [
    {
      id: 'necessary' as const,
      title: 'Cookies essentiels',
      description:
        'Authentification, maintien des sessions, sécurité et fonctionnement des fonctionnalités indispensables. Toujours actifs.',
      icon: Shield,
      checked: true,
      disabled: true,
    },
    {
      id: 'preferences' as const,
      title: 'Cookies de préférences',
      description:
        'Mémorisation de la langue, des préférences d’affichage et des paramètres de navigation.',
      icon: SlidersHorizontal,
      checked: prefs.preferences,
      disabled: false,
    },
    {
      id: 'analytics' as const,
      title: 'Cookies analytiques',
      description:
        'Analyse du trafic, des pages consultées, du parcours des visiteurs et des abandons dans le tunnel de conversion via Google Analytics 4.',
      icon: BarChart3,
      checked: prefs.analytics,
      disabled: false,
    },
  ];

  return (
    <AnimatePresence>
      {/* ✅ CORRECTION MOBILE : items-end pour un comportement "bottom sheet" sur mobile, évitant les coupures */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/60 px-4 py-4 sm:py-6 backdrop-blur-sm"
        onClick={closePreferences}
        role="dialog"
        aria-modal="true"
        aria-label="Personnaliser les préférences de cookies"
      >
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          // ✅ CORRECTION MOBILE : max-h-[85dvh] (hauteur dynamique), rounded-t-2xl sur mobile
          className="flex w-full max-w-lg flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl border border-white/10 bg-[#080A20] shadow-2xl max-h-[85dvh]"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 p-4 sm:p-5">
            <div>
              <h2 className="text-base font-semibold text-white">
                Personnalisez vos préférences
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#AEB8D4]">
                Choisissez les catégories de cookies que vous souhaitez autoriser.
              </p>
            </div>
            <button
              type="button"
              onClick={closePreferences}
              aria-label="Fermer"
              className="rounded-full p-1.5 text-[#AEB8D4] transition-colors hover:bg-white/5 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5">
            <div className="space-y-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={cat.id}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#101633]/60 p-4"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4511E]/10 text-[#F4511E]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-sm font-semibold text-white">{cat.title}</h3>
                        {cat.disabled ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#AEB8D4]">
                            <Check className="h-3 w-3" /> Toujours actifs
                          </span>
                        ) : (
                          <Toggle
                            checked={cat.checked}
                            onChange={(v) =>
                              setPrefs((p) => ({
                                ...p,
                                [cat.id]: v,
                              }))
                            }
                            label={cat.title}
                          />
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#AEB8D4]">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ✅ CORRECTION MOBILE : sticky bottom-0 pour que les boutons restent toujours visibles, même si le contenu défile */}
          <div className="sticky bottom-0 z-10 flex flex-col gap-2 border-t border-white/10 bg-[#080A20] p-4 sm:p-5 sm:flex-row sm:justify-end pb-[max(16px,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => rejectAll('preferences')}
              className="inline-flex h-10 items-center justify-center rounded-full bg-black px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1a1a1a]"
            >
              Tout refuser
            </button>
            <button
              type="button"
              onClick={() => acceptAll('preferences')}
              className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/5"
            >
              Tout accepter
            </button>
            <button
              type="button"
              onClick={() => savePreferences(prefs, 'preferences')}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#F4511E] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#D93A10]"
            >
              Enregistrer mes préférences
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}