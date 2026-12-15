'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Plus, Coins, Crown, BookOpen, Gift, User } from 'lucide-react';
import { useEffect } from 'react';

const AUTH_ROUTES = ['/login', '/signup', '/sign-up', '/register', '/forgot-password', '/reset-password', '/auth'];

const items = [
  { name: 'Accueil', href: '/', icon: Home },
  { name: 'Dashboard', href: '/dashboard', icon: Plus },
  { name: 'Crédits', href: '/dashboard/credits', icon: Coins },
  { name: 'Mon Plan', href: '/dashboard/pricing', icon: Crown },
  { name: 'À la une', href: '/insights', icon: BookOpen },
  { name: 'Parrainage', href: '/dashboard/referral', icon: Gift },
  { name: 'Profil', href: '/dashboard/settings', icon: User },
];

export function MobileNav() {
  const pathname = usePathname();
  const router = useRouter();

  const isAuthPage = AUTH_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));

  useEffect(() => {
    items.forEach((item) => router.prefetch(item.href));
  }, [router]);

  const handleHomeClick = (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isAuthPage) return null;

  // Détecte si on est sur le thème light (la barre devient bleu nuit)
  const isLight = pathname.startsWith('/dashboard/settings') || pathname.startsWith('/dashboard/resources');

  const barBg = isLight ? '#0B1238' : '#FFFFFF';
  const iconInactive = isLight ? 'rgba(255,255,255,0.7)' : '#0F172A';

  return (
    <nav
      className="md:hidden fixed left-2 right-2 z-40"
      style={{ bottom: 'max(12px, env(safe-area-inset-bottom))', willChange: 'transform' }}
    >
      <div
        className="h-12 rounded-full px-1.5 flex items-center shadow-[0_4px_20px_rgba(15,23,42,0.12)]"
        style={{ backgroundColor: barBg }}
      >
        <div className="flex w-full items-center justify-around">
          {items.map((item) => {
            const isActive = item.href === '/' ? pathname === '/' : pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                prefetch={true}
                aria-label={item.name}
                onClick={item.href === '/' ? handleHomeClick : undefined}
                className="relative flex items-center justify-center rounded-full p-2 touch-manipulation"
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                <span
                  className={`absolute inset-0 rounded-full transition-opacity duration-100 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ background: 'linear-gradient(135deg, rgba(244,81,30,0.18), rgba(244,81,30,0.06))' }}
                />
                <Icon
                  className="relative z-10 h-[22px] w-[22px]"
                  style={{ color: isActive ? '#F4511E' : iconInactive }}
                  strokeWidth={isActive ? 2.8 : 2.2}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}