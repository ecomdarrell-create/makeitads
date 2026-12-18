'use client';

import { useEffect } from 'react';
import { useConsent } from './ConsentProvider';
import { purgeNonEssentialCookies } from '@/lib/consent';

function loadScript(src: string, id: string): Promise<void> {
  return new Promise((resolve) => {
    if (document.getElementById(id)) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.id = id;
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.head.appendChild(script);
  });
}

export function ConsentScripts() {
  const { consent } = useConsent();

  useEffect(() => {
    if (!consent) return;

    const gaId = process.env.NEXT_PUBLIC_GA_ID;
    
    if (consent.analytics && gaId && !(window as any).__makeitadsGaLoaded) {
      loadScript(`https://www.googletagmanager.com/gtag/js?id=${gaId}`, 'ga4-script').then(() => {
        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).gtag = function gtag() {
          // eslint-disable-next-line prefer-rest-params
          (window as any).dataLayer.push(arguments);
        };
        (window as any).gtag('js', new Date());
        (window as any).gtag('config', gaId, { anonymize_ip: true });
        (window as any).__makeitadsGaLoaded = true;
      });
    } else if (!consent.analytics) {
      // ✅ CORRECTION : Nettoyage agressif si le consentement est retiré
      purgeNonEssentialCookies();
      
      const script = document.getElementById('ga4-script');
      if (script) script.remove();
      
      // Désactiver les objets globaux pour empêcher tout appel résiduel
      (window as any).gtag = undefined;
      (window as any).dataLayer = undefined;
      (window as any).__makeitadsGaLoaded = false;
    }
  }, [consent]);

  return null;
}