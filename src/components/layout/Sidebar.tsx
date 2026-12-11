'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Plus, BarChart3, Coins, Crown, Users, User, Shield, TrendingUp } from 'lucide-react';
import { useIsAdmin } from '@/hooks/useIsAdmin';

const navItems = [
  { name: 'Accueil', href: '/', icon: Home },
  { name: 'Dashboard', href: '/dashboard', icon: Plus },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Crédits', href: '/dashboard/credits', icon: Coins },
  { name: 'Mon Plan', href: '/dashboard/pricing', icon: Crown },
  { name: 'Programme Partenaire', href: '/dashboard/referral', icon: Users },
  { name: 'Paramètres', href: '/dashboard/settings', icon: User },
];

const adminItems = [
  { name: 'Admin', href: '/dashboard/admin', icon: Shield },
  { name: 'Revenus', href: '/dashboard/admin/revenue', icon: TrendingUp },
];

const AUTH_ROUTES = ['/login', '/signup', '/sign-up', '/register', '/forgot-password', '/reset-password', '/auth'];

export function Sidebar() {
  const pathname = usePathname();
  const isAdmin = useIsAdmin();

  const isAuthPage = AUTH_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
  if (isAuthPage) return null;

  return (
    <aside 
      className="hidden md:flex flex-col w-64 h-[calc(100vh-3.5rem)] fixed left-0 top-14 z-30"
      style={{ 
        backgroundColor: "var(--ml-surface)",
        borderRight: "1px solid var(--ml-border)"
      }}
    >
      {/* ═══ LOGO ═══ */}
      <div className="h-16 flex items-center px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          <span style={{ color: "var(--ml-navy)" }}>MakeIt</span>
          <span style={{ color: "var(--ml-orange)" }}>Ads</span>
        </Link>
      </div>

      {/* ═══ NAVIGATION PRINCIPALE ═══ */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto overscroll-y-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
        {navItems.map((item) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
          return (
            <Link 
              key={item.name} 
              href={item.href} 
              className="relative flex items-center gap-3 px-3 py-2.5 text-[13px] font-medium rounded-lg touch-manipulation transition-colors"
            >
              {isActive && (
                <motion.div 
                  layoutId="active-halo-desktop" 
                  className="absolute inset-0 rounded-lg" 
                  style={{ backgroundColor: "var(--ml-orange-tint)" }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }} 
                />
              )}
              <item.icon 
                className="relative z-10 w-4 h-4 transition-colors duration-150"
                style={{ color: isActive ? "var(--ml-orange-btn)" : "var(--ml-navy-60)" }}
              />
              <span 
                className="relative z-10"
                style={{ color: isActive ? "var(--ml-orange-btn)" : "var(--ml-navy)" }}
              >
                {item.name}
              </span>
            </Link>
          );
        })}

        {/* ═══ SECTION ADMIN ═══ */}
        {isAdmin && (
          <>
            <div className="pt-4 pb-2 px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "var(--ml-orange)" }}>
                Admin
              </p>
            </div>
            {adminItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href);
              return (
                <Link 
                  key={item.name} 
                  href={item.href} 
                  className="relative flex items-center gap-3 px-3 py-2.5 text-[13px] font-medium rounded-lg touch-manipulation transition-colors"
                >
                  {isActive && (
                    <motion.div 
                      layoutId="active-halo-admin" 
                      className="absolute inset-0 rounded-lg" 
                      style={{ backgroundColor: "var(--ml-orange-tint)" }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }} 
                    />
                  )}
                  <item.icon 
                    className="relative z-10 w-4 h-4 transition-colors duration-150"
                    style={{ color: isActive ? "var(--ml-orange-btn)" : "var(--ml-navy-60)" }}
                  />
                  <span 
                    className="relative z-10"
                    style={{ color: isActive ? "var(--ml-orange-btn)" : "var(--ml-navy)" }}
                  >
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </>
        )}
      </nav>

      {/* ═══ BLOC "BESOIN D'AIDE" ═══ */}
      <div className="p-4">
        <div 
          className="rounded-lg p-3 border"
          style={{ 
            backgroundColor: "var(--ml-bg)",
            borderColor: "var(--ml-border)"
          }}
        >
          <p className="text-[11px] font-medium" style={{ color: "var(--ml-navy)" }}>
            Besoin d&apos;aide ?
          </p>
          <p className="text-[11px] mt-1 mb-2" style={{ color: "var(--ml-navy-60)" }}>
            Consultez nos ressources ou contactez le support.
          </p>
          <a 
            href="mailto:support@makeitads.pro" 
            className="inline-flex items-center text-[11px] font-medium transition-colors duration-150 hover:underline"
            style={{ color: "var(--ml-orange-btn)" }}
          >
            Contacter le support
          </a>
        </div>
      </div>
    </aside>
  );
}