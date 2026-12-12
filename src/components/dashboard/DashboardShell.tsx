'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export type DashTheme =
  | 'night' | 'sky' | 'indigo' | 'emerald'
  | 'amber' | 'rose' | 'light' | 'graphite';

const LAYERS: DashTheme[] = [
  'night', 'sky', 'indigo', 'emerald', 'amber', 'rose', 'light', 'graphite',
];

export function getDashTheme(pathname: string | null): DashTheme {
  const p = pathname ?? '';
  if (p.startsWith('/dashboard/admin') || p.startsWith('/admin')) return 'graphite';
  if (p.startsWith('/dashboard/generate')) return 'sky';
  if (p.startsWith('/dashboard/strategies')) return 'indigo';
  if (p.startsWith('/dashboard/analytics')) return 'emerald';
  if (p.startsWith('/dashboard/credits') || p.startsWith('/dashboard/pricing')) return 'amber';
  if (p.startsWith('/dashboard/referral')) return 'rose';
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