"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useNotifications } from "@/hooks/useNotifications";
import { createClient } from "@/lib/supabase/client";
import { User, LogOut, Search, X, Mail } from "lucide-react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { motion, AnimatePresence } from "framer-motion";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { NotificationPanel } from "@/components/notifications/NotificationPanel";
import { NotificationToaster } from "@/components/notifications/NotificationToaster";

const SUPPORT_EMAIL = "support@makeitads.pro";

type NavLink = {
  name: string;
  href: string;
  isExternal?: boolean;
};

const navLinks: NavLink[] = [
  { name: "Fonctionnalités", href: "#fonctionnalites" },
  { name: "Découvrir MIA", href: "#decouvrir-mia" },
  { name: "À la une", href: "#a-la-une" },
  { name: "Nos Offres", href: "#pricing" },
  { name: "Foire aux questions", href: "#faq" },
  { name: "Devenez Ambassadeur", href: "/dashboard/referral", isExternal: true },
];

const searchIndex = [
  { label: "Dashboard", href: "/dashboard", keywords: "accueil tableau de bord home" },
  { label: "Créer une stratégie", href: "/dashboard/generate", keywords: "nouvelle stratégie créer lancer" },
  { label: "Mes stratégies", href: "/dashboard/strategies", keywords: "liste historique stratégies" },
  { label: "Analytics", href: "/dashboard/analytics", keywords: "statistiques données activité" },
  { label: "Paramètres", href: "/dashboard/settings", keywords: "settings profil compte" },
  { label: "Tarifs & facturation", href: "/dashboard/pricing", keywords: "prix plan upgrade" },
  { label: "Recharger des crédits", href: "/dashboard/credits/recharge", keywords: "crédits recharge" },
  { label: "Mes crédits", href: "/dashboard/credits", keywords: "crédits solde historique" },
  { label: "Ressources", href: "/dashboard/resources", keywords: "aide tutoriel guide" },
  { label: "Parrainage", href: "/dashboard/referral", keywords: "parrainage filleuls ambassadeur" },
  { label: "À la une", href: "/insights", keywords: "blog articles academy ressources contenu" },
  { label: "Support", href: `mailto:${SUPPORT_EMAIL}`, keywords: "aide contact support" },
];

function DotsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <circle cx="5" cy="12" r="3.1" />
      <circle cx="12" cy="12" r="3.1" />
      <circle cx="19" cy="12" r="3.1" />
    </svg>
  );
}

function SupportAgentIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 11a7 7 0 0 1 14 0" />
      <rect x="3.5" y="11" width="2.5" height="4.5" rx="1.2" fill="currentColor" stroke="none" />
      <rect x="18" y="11" width="2.5" height="4.5" rx="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12.5" r="3.8" />
      <path d="M20.5 14v1.5a2.5 2.5 0 0 1-2.5 2.5h-2.5" />
      <circle cx="15" cy="18" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const { notifications, unreadCount, loading: notifLoading, toasts, dismissToast, markAsRead, markAllAsRead } = useNotifications();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const loadUserName = async () => {
      if (user) {
        const supabase = createClient();
        const { data: profile } = await supabase.from("profiles").select("first_name").eq("id", user.id).single();
        setUserName(profile?.first_name || user.email?.split("@")[0] || "Utilisateur");
      }
    };
    loadUserName();
  }, [user]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setNotifOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname === "/" && window.location.hash) {
      const id = window.location.hash;
      setTimeout(() => {
        const el = document.querySelector(id);
        if (el) {
          const yOffset = -80;
          const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 100);
    }
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = ""; };
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!notifOpen) return;
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-notif-panel]") && !target.closest("[data-notif-bell]")) {
        setNotifOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNotifOpen(false);
    };
    window.addEventListener("mousedown", handleClick);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("mousedown", handleClick);
      window.removeEventListener("keydown", handleKey);
    };
  }, [notifOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isTyping = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable;
      if (isTyping) return;

      if (e.key === "/" || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = ""; };
    }
  }, [searchOpen]);

  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return searchIndex.slice(0, 8);
    const q = searchQuery.toLowerCase();
    return searchIndex.filter(
      (item) => item.label.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleNavClick = (e: React.MouseEvent, href: string, isExternal?: boolean) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (isExternal) {
      router.push(href);
    } else if (href.startsWith("#")) {
      if (pathname !== "/") {
        router.push(`/${href}`);
      } else {
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) {
            const yOffset = -80;
            const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
          } else {
            router.push(`/${href}`);
          }
        }, 80);
      }
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUserName("");
    setIsMobileMenuOpen(false);
    setNotifOpen(false);
    router.push("/");
    router.refresh();
  };

  const handleSearchResultClick = (href: string) => {
    setSearchOpen(false);
    setSearchQuery("");
    if (href.startsWith("http") || href.startsWith("mailto")) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      router.push(href);
    }
  };

  return (
    <>
      {/* HEADER GLOBAL */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        
        {/* VERSION MOBILE : Pilule blanche affinée */}
        <div className="md:hidden fixed top-3 left-3 right-3 bg-white backdrop-blur-md border border-gray-200 rounded-full px-4 h-[52px] flex items-center justify-between shadow-sm">
          <Link href="/" className="group flex items-center transition-transform hover:scale-105 shrink-0">
            <span className="text-sm font-bold tracking-tight text-black">
              MakeIt<span className="text-[#F4511E]">Ads</span>
            </span>
          </Link>
          
          <div className="flex items-center gap-2">
            <a href={`mailto:${SUPPORT_EMAIL}`} aria-label="Support" className="group relative flex h-8 w-8 shrink-0 items-center justify-center">
              <span className="absolute inset-0 m-auto h-7 w-7 rounded-full bg-[#F4511E] shadow-[0_3px_10px_rgba(244,81,30,0.35)] transition-all duration-200 group-active:scale-95" />
              <SupportAgentIcon className="relative h-4 w-4 text-white" />
            </a>
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Rechercher" className="flex h-8 w-8 items-center justify-center text-black transition-colors hover:text-[#F4511E]">
              <Search className="h-5 w-5" strokeWidth={2.6} />
            </button>
            <button type="button" onClick={() => setIsMobileMenuOpen((prev) => !prev)} className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-black transition-all active:scale-95" aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={isMobileMenuOpen}>
              <AnimatePresence mode="wait" initial={false}>
                {isMobileMenuOpen ? (
                  <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }} className="flex items-center justify-center">
                    <X className="h-3.5 w-3.5" strokeWidth={3.5} />
                  </motion.span>
                ) : (
                  <motion.span key="dots" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.15 }} className="flex items-center justify-center">
                    <DotsIcon className="h-2.5 w-2.5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* VERSION PC : Logo à l'extrême gauche, boutons de même taille, espacements maîtrisés */}
        <div className="hidden md:flex w-full max-w-[1400px] mx-auto px-6 lg:px-8 h-20 items-center justify-between bg-[var(--bg-deep)]/80 backdrop-blur-md border-b border-white/5">
          
          <div className="flex items-center gap-10">
            <Link href="/" className="shrink-0">
              <span className="text-xl font-bold tracking-tight text-white">
                MakeIt<span className="text-[#F4511E]">Ads</span>
              </span>
            </Link>

            <nav className="flex items-center gap-8 text-[15px]">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.isExternal)}
                  className="relative py-1 font-medium text-white/80 transition-colors hover:text-white whitespace-nowrap"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-8">
            {/* Groupe Support + Recherche */}
            <div className="flex items-center gap-2">
              <a href={`mailto:${SUPPORT_EMAIL}`} aria-label="Support" className="group relative flex h-10 w-10 shrink-0 items-center justify-center">
                <span className="absolute inset-0 m-auto h-9 w-9 rounded-full bg-[#F4511E] shadow-[0_3px_10px_rgba(244,81,30,0.35)] transition-all duration-200 group-hover:scale-110 group-active:scale-95" />
                <SupportAgentIcon className="relative h-5 w-5 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]" />
              </a>
              <button type="button" onClick={() => setSearchOpen(true)} aria-label="Rechercher" className="flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-white">
                <Search className="h-5 w-5" strokeWidth={2.6} />
              </button>
            </div>

            {/* Séparateur et Boutons d'identification affinés (h-9) */}
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              {user ? (
                <>
                  <div className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium text-white h-9">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F4511E]">
                      <User className="h-3 w-3 text-white" />
                    </div>
                    <span className="max-w-[100px] truncate">{userName}</span>
                  </div>
                  <button type="button" onClick={handleSignOut} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20 border border-white/10 h-9">
                    <LogOut className="h-3.5 w-3.5" />
                    Déconnexion
                  </button>
                </>
              ) : authLoading ? null : (
                <>
                  <Link href="/login" className="rounded-full border border-white/20 bg-transparent px-5 text-sm font-medium text-white hover:bg-white/10 transition-all flex items-center justify-center h-9 min-w-[100px]">
                    Se connecter
                  </Link>
                  <Link href="/signup" className="rounded-full bg-[#F4511E] px-5 text-sm font-bold text-white shadow-md shadow-[#F4511E]/20 hover:bg-[#d93a10] transition-all flex items-center justify-center h-9 min-w-[100px]">
                    S&apos;inscrire
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* MENU MOBILE DÉROULANT */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={() => setIsMobileMenuOpen(false)} className="fixed inset-0 z-[55] bg-slate-900/30 backdrop-blur-sm md:hidden" />
            <motion.div initial={{ opacity: 0, scale: 0.97, y: -8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97, y: -8 }} transition={{ duration: 0.2, ease: "easeOut" }} className="fixed right-3 top-[68px] z-[60] max-h-[calc(100dvh-82px)] w-[min(340px,calc(100vw-24px))] overflow-y-auto md:hidden" style={{ paddingBottom: "max(10px, env(safe-area-inset-bottom))" }}>
              <div className="flex w-full flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
                <div className="mb-4 flex w-full flex-col">
                  <div className="mb-2 flex w-full items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold tracking-tight text-black">MakeIt<span className="text-[#F4511E]">Ads</span></span>
                      <div className="flex items-center gap-2.5 border-l border-gray-200 pl-3">
                        <a href="https://www.facebook.com/share/18Yyo6pAvA/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#F4511E] transition-colors" aria-label="Facebook"><SiFacebook size={14} /></a>
                        <a href="https://www.instagram.com/makeitads_26?knvt=Y2s2cHVnNXNlcnF2&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#F4511E] transition-colors" aria-label="Instagram"><SiInstagram size={14} /></a>
                        <a href="https://x.com/makeitads?s=11" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#F4511E] transition-colors" aria-label="X (Twitter)"><SiX size={13} /></a>
                      </div>
                    </div>
                    <button onClick={() => setIsMobileMenuOpen(false)} className="rounded-full p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900" aria-label="Fermer le menu">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                  <p className="text-[10px] leading-relaxed text-gray-500">La plateforme N°1 pour automatiser votre acquisition client en Afrique.</p>
                </div>
                
                <nav className="flex w-full flex-col items-start space-y-1 border-t border-gray-100 py-2">
                  {navLinks.map((link) => (
                    <a key={link.name} href={link.href} onClick={(e) => handleNavClick(e, link.href, link.isExternal)} className="w-full rounded-lg px-2 py-2 text-sm font-medium tracking-tight text-black transition-colors hover:bg-orange-50 hover:text-[#F4511E]">
                      {link.name}
                    </a>
                  ))}
                </nav>
                
                <a href={`mailto:${SUPPORT_EMAIL}`} className="mb-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#080808] px-3 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-black"><Mail className="w-4 h-4 shrink-0" />{SUPPORT_EMAIL}</a>
                {user ? (
                  <div className="border-t border-gray-100 pt-3">
                    {/* BOUTON SE DÉCONNECTER EN ROUGE */}
                    <button type="button" onClick={handleSignOut} className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-red-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700"><LogOut className="h-4 w-4 shrink-0" />Se déconnecter</button>
                  </div>
                ) : authLoading ? (
                  <p role="status" className="py-2 text-center text-[11px] text-slate-400">Vérification de la session…</p>
                ) : (
                  <div className="grid w-full grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                    <Link href="/login" className="flex items-center justify-center rounded-full border border-gray-200 bg-white py-2.5 text-sm font-medium text-black transition-all hover:bg-gray-50">Se connecter</Link>
                    <Link href="/signup" className="flex items-center justify-center rounded-full bg-[#F4511E] py-2.5 text-sm font-bold text-white shadow-md shadow-[#F4511E]/20 transition-all hover:bg-[#d93a10]">S&apos;inscrire</Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MODALE DE RECHERCHE */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-start justify-center pt-20 md:pt-32 px-4">
            <motion.div initial={{ opacity: 0, y: -12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.18, ease: "easeOut" }} onClick={(e) => e.stopPropagation()} className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
              <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3">
                <Search className="h-4 w-4 text-slate-400 shrink-0" />
                <input autoFocus type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Rechercher une page, une fonctionnalité…" className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none" />
                <kbd className="hidden sm:inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">Échap</kbd>
                <button onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="sm:hidden rounded-full p-1 text-slate-400 hover:bg-slate-100" aria-label="Fermer"><X className="h-4 w-4" /></button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-2">
                {filteredResults.length === 0 ? (
                  <p className="px-3 py-6 text-center text-sm text-slate-400">Aucun résultat pour « {searchQuery} »</p>
                ) : (
                  <ul className="space-y-0.5">
                    {filteredResults.map((item) => (
                      <li key={item.href}>
                        <button onClick={() => handleSearchResultClick(item.href)} className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-slate-50">
                          <span className="text-sm font-medium text-slate-900">{item.label}</span>
                          <span className="text-[10px] text-slate-400 truncate max-w-[180px]">{item.href}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 px-4 py-2 text-[10px] text-slate-400">
                <span>Navigation rapide</span>
                <span className="hidden sm:inline">Astuce : tape <kbd className="rounded border border-slate-200 bg-white px-1">/</kbd> partout</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {user && (
        <NotificationToaster toasts={toasts} onDismiss={dismissToast} onRead={markAsRead} onOpenPanel={() => setNotifOpen(true)} />
      )}
    </>
  );
}