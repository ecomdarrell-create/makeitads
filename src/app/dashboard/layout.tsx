import type { Metadata } from 'next';
import { Sidebar } from '@/components/layout/Sidebar';
import Navbar from '@/components/shared/GlobalNavbar';
import GlobalFooter from '@/components/shared/GlobalFooter';
import DashboardShell from '@/components/dashboard/DashboardShell';

// ✅ Empêche Next.js de compiler le dashboard au build
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Dashboard | MakeItAds',
  robots: { index: false, follow: false },
};

// Le footer utilise les variables --ml-* (pensées pour le fond sombre de la landing).
// Ici on les relie au thème de la page : fond transparent, textes lisibles sur chaque thème.
const footerVars = {
  '--ml-bg': 'transparent',
  '--ml-navy': 'var(--dash-title)',
  '--ml-navy-60': 'var(--dash-muted)',
} as React.CSSProperties;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell>
      <Navbar />
      <Sidebar />
      <main className="md:pl-64 pt-16 pb-28 md:pb-0 min-h-screen">
        {children}
        <div className="md:pl-0" style={footerVars}>
          <GlobalFooter />
        </div>
      </main>
    </DashboardShell>
  );
}