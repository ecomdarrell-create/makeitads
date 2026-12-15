'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export type DashTheme =
  | 'night' | 'sky' | 'indigo' | 'emerald'
  | 'amber' | 'violet' | 'light' | 'graphite';

const LAYERS: DashTheme[] = [
  'night', 'sky', 'indigo', 'emerald', 'amber', 'violet', 'light', 'graphite',
];

export function getDashTheme(pathname: string | null): DashTheme {
  const p = pathname ?? '';
  if (!p) return 'night';

  // Admin
  if (p.startsWith('/dashboard/admin') || p.startsWith('/admin')) return 'graphite';
  // Accueil du dashboard
  if (p === '/dashboard' || p === '/dashboard/') return 'night';
  // Générer
  if (p.startsWith('/dashboard/generate')) return 'sky';
  // Stratégies (liste et détail)
  if (p.startsWith('/dashboard/strategies')) return 'indigo';
  // Analytics
  if (p.startsWith('/dashboard/analytics')) return 'emerald';
  // Crédits et Tarifs
  if (p.startsWith('/dashboard/credits') || p.startsWith('/dashboard/pricing')) return 'amber';
  // Parrainage
  if (p.startsWith('/dashboard/referral')) return 'violet';
  // Paramètres et Ressources
  if (p.startsWith('/dashboard/settings') || p.startsWith('/dashboard/resources')) return 'light';

  return 'night';
}

export default function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const theme = getDashTheme(pathname);

  return (
    <div className="dash-shell" data-dash-theme={theme}>
      {LAYERS.map((t) => (
        <div key={t} className={`dash-bg-layer dash-bg-${t}`} aria-hidden="true" />
      ))}
      <div className="dash-content">{children}</div>
    </div>
  );
}