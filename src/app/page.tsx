"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUp, Check, MoveRight, Plus } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import {
  SiMeta, SiGoogle, SiTiktok, SiInstagram, SiWhatsapp,
  SiTelegram, SiYoutube, SiX, SiPinterest,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

import GlobalNavbar from "@/components/shared/GlobalNavbar";
import GlobalFooter from "@/components/shared/GlobalFooter";
import HeroSection from "@/components/HeroSection";
import EntrepreneursCarousel from "@/components/EntrepreneursCarousel";
import TrustpilotCarousel, { section1Reviews, section2Reviews } from "@/components/TrustpilotCarousel";
import { AcademyCarousel } from "@/components/academy/AcademyCarousel";

import { createClient } from "@/lib/supabase/client";
import { formatPlanPrice, formatAmountFromXOF } from "@/config/pricing.config";
import { normalizeCurrency, type Currency } from "@/lib/currency";

const partnerLogos = [
  { name: "Meta", icon: SiMeta, color: "#0866FF" },
  { name: "Google", icon: SiGoogle, color: "#4285F4" },
  { name: "TikTok", icon: SiTiktok, color: "#FFFFFF" },
  { name: "Instagram", icon: SiInstagram, color: "#E1306C" },
  { name: "WhatsApp", icon: SiWhatsapp, color: "#25D366" },
  { name: "Telegram", icon: SiTelegram, color: "#0088CC" },
  { name: "LinkedIn", icon: FaLinkedin, color: "#0A66C2" },
  { name: "YouTube", icon: SiYoutube, color: "#FF0000" },
  { name: "X", icon: SiX, color: "#FFFFFF" },
  { name: "Pinterest", icon: SiPinterest, color: "#E60023" },
];

const mediaLogos = [
  { name: "TechCrunch", src: "https://upload.wikimedia.org/wikipedia/commons/b/b9/TechCrunch_logo.svg" },
  { name: "Forbes", src: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Forbes.svg" },
  { name: "CNBC Africa", src: "https://upload.wikimedia.org/wikipedia/en/9/9f/CNBC_Africa.svg" },
  { name: "France 24", src: "https://upload.wikimedia.org/wikipedia/commons/e/ea/24-title.svg" },
  { name: "RFI", src: "https://upload.wikimedia.org/wikipedia/commons/d/dd/RFI_logo_2013.svg" },
  { name: "TV5Monde", src: "https://upload.wikimedia.org/wikipedia/commons/5/54/Logo_TV5Monde_2025.svg" },
  { name: "Le Monde", src: "https://upload.wikimedia.org/wikipedia/commons/4/43/Le_Monde.svg" },
  { name: "BBC News", src: "https://upload.wikimedia.org/wikipedia/commons/4/41/BBC_Logo_2021.svg" },
  { name: "TechCabal", src: "https://c76c7bbc41.mjedge.net/wp-content/uploads/tc/2025/11/tc-logo-3-300x67-1.png" },
];

const faqData = [
  { question: "Comment obtenir mon analyse ?", answer: "Cliquez sur 'Voir les tarifs' pour accéder au Dashboard. Un expert analysera votre cas sous 24 à 48h." },
  { question: "La stratégie gratuite est-elle vraiment gratuite ?", answer: "Oui, à 100%. C'est notre façon de vous prouver notre qualité avant tout investissement." },
  { question: "Que se passe-t-il si mes crédits sont épuisés ?", answer: "Vous pouvez soit attendre le renouvellement mensuel, soit recharger via des packs de crédits supplémentaires." },
  { question: "Le paiement est-il sécurisé ?", answer: "Absolument. Nous acceptons le Mobile Money (Orange, Wave, MTN, Moov) et les cartes bancaires." },
  { question: "Puis-je annuler mon abonnement ?", answer: "Oui, à tout moment sans frais cachés. Nous croyons en la rétention par la qualité." },
  { question: "Est-ce adapté au marché africain ?", answer: "Oui, c'est notre ADN. Calibré pour les budgets en FCFA et les leviers de confiance locaux." },
];

const pricingPlans = [
  {
    id: "pro", 
    name: "MakeItAds Pro", 
    subtitle: "Pour découvrir l’IA et lancer vos premières stratégies publicitaires.",
    savings: "5 000 FCFA",
    durationNote: "12 mois d'accès",
    features: ["50 crédits renouvelés chaque mois", "5 Stratégies Complètes / mois", "12 sections détaillées", "Scripts WhatsApp prêts à l'emploi", "Allocation budgétaire sur 7 jours", "Ciblage précis par ville", "Guide créatif", "Support email (48h)"],
    ctaText: "Je choisis le plan Pro", link: "https://makeitads.mychariow.com/plan-pro/checkout", isExternal: true,
  },
  {
    id: "premium", 
    name: "MakeItAds Premium", 
    subtitle: "Pour affiner vos campagnes et accélérer vos performances.",
    savings: "15.000 FCFA",
    durationNote: "12 mois d'accès",
    features: ["150 crédits renouvelés chaque mois", "15 Stratégies Complètes / mois", "Analyse concurrentielle", "5 variantes de hooks", "Analyse d'audience avancée", "Stratégie de croissance 3 mois", "Support prioritaire (12h)", "Rapports avancés"],
    popular: true, 
    ctaText: "Je choisis le plan Premium", link: "https://makeitads.mychariow.com/plan-prem/checkout", isExternal: true,
  },
  {
    id: "elite", 
    name: "MakeItAds Élite", 
    subtitle: "Pour piloter intensivement votre acquisition et développer votre activité.",
    savings: "50.000 FCFA",
    durationNote: "12 mois d'accès",
    features: ["500 crédits renouvelés chaque mois", "50 Stratégies Complètes / mois", "Consulting stratégique mensuel", "Formation personnalisée", "Accompagnement avancé", "Rapports white-label", "Support prioritaire 24/7", "Accès API"],
    popular: false, 
    ctaText: "Je choisis le plan Élite", link: "https://makeitads.mychariow.com/plan-elit/checkout", isExternal: true,
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(value);
    };
    requestAnimationFrame(tick);
  }, [isInView, value]);

  return <span ref={ref}>{display.toLocaleString("fr-FR")}{suffix}</span>;
}

const aboutBlocks = [
  { badge: "01", title: "Notre mission", text: "MakeItAds a été fondé avec une conviction profonde. Les entrepreneurs africains méritent les mêmes outils d'intelligence marketing que les entreprises des grandes capitales mondiales. Nous construisons une infrastructure technologique adaptée aux réalités locales." },
  { badge: "02", title: "Notre vision", text: "Devenir la plateforme de référence en acquisition client pour l'Afrique francophone. Nous croyons que la croissance d'une entreprise ne doit pas dépendre du génie d'un seul individu, mais de la fiabilité d'un système reproductible." },
  { badge: "03", title: "Notre engagement", text: "Nous ne vendons pas de la publicité. Nous construisons l'infrastructure qui permet à chaque entrepreneur africain de prendre des décisions éclairées, armé de données, de méthode et d'intelligence." },
];

function PricingCard({ plan, currency, currentUser, router }: { plan: any, currency: Currency, currentUser: any, router: any }) {
  const displayPrice = formatPlanPrice(plan.id as "pro" | "premium" | "enterprise", currency, "/an");
  const originalPrice = { pro: 15000, premium: 40000, elite: 250000 }[plan.id as "pro" | "premium" | "elite"] || 0;
  const originalDisplayPrice = formatAmountFromXOF(originalPrice, currency);
  
  const isPopular = plan.id === "premium";
  const isElite = plan.id === "elite";

  const theme = {
    pro: { banner: "bg-gray-700 text-white", button: "bg-gray-700 hover:bg-gray-800 text-white", icon: "text-gray-700" },
    premium: { banner: "bg-[#F4511E] text-white", button: "bg-[#F4511E] hover:bg-[#D93A10] text-white", icon: "text-[#F4511E]" },
    elite: { banner: "bg-blue-600 text-white", button: "bg-blue-600 hover:bg-blue-700 text-white", icon: "text-blue-600" },
  }[plan.id as "pro" | "premium" | "elite"];

  const handlePlanClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!currentUser) {
      router.push(`/signup?redirect=plan-${plan.id}`);
    } else {
      let url = plan.link;
      try {
        const parsedUrl = new URL(url);
        parsedUrl.searchParams.set('userId', currentUser.id);
        if (currentUser.email) parsedUrl.searchParams.set('email', currentUser.email);
        url = parsedUrl.toString();
      } catch {}
      window.location.href = url;
    }
  };

  const creditFeature = plan.features.find((f: string) => f.includes("crédits"));
  const creditsText = creditFeature ? creditFeature.split(" ")[0] : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      style={{ fontFamily: "'Poppins', sans-serif" }}
      className={`relative flex flex-col h-full rounded-2xl overflow-hidden border transition-all duration-300 bg-white ${
        isElite ? 'border-blue-600/30 shadow-md' :
        isPopular ? 'border-[#F4511E]/30 shadow-lg' :
        'border-gray-200 shadow-sm'
      }`}
    >
      {isElite && <div className={`${theme.banner} text-[10px] font-bold py-1.5 px-4 capitalize tracking-wider text-left`}>Meilleur choix</div>}
      {isPopular && <div className={`${theme.banner} text-[10px] font-bold py-1.5 px-4 capitalize tracking-wider text-left`}>Populaire</div>}

      <div className="p-3 md:p-6 flex flex-col flex-1">
        <h3 className="text-base md:text-xl font-bold text-black mb-1">{plan.name}</h3>
        
        <p className="text-[11px] md:text-[15px] text-black font-medium mb-3 h-10 md:h-14 leading-snug">
          {plan.subtitle}
        </p>

        <div className="flex items-baseline gap-1.5 mb-1.5">
          <span className="text-[10px] text-gray-400 line-through font-medium">{originalDisplayPrice}</span>
          <span className="text-2xl md:text-4xl font-bold text-black tracking-tight">{displayPrice.replace('/an', '')}</span>
          <span className="text-[10px] md:text-sm text-gray-500 font-medium">/an</span>
        </div>

        <div className="mb-3">
          <span className="inline-block bg-green-100 text-green-700 text-[10px] md:text-xs font-bold px-2 py-0.5 md:py-1 rounded-full">
            Économisez {plan.savings}
          </span>
        </div>

        <div className="text-sm md:text-lg font-bold text-black mb-3 md:mb-5 border-b border-gray-100 pb-2 md:pb-4 flex items-baseline gap-1">
          {creditsText} crédits <span className="text-[10px] md:text-sm font-normal text-gray-500">/ mois</span>
        </div>

        <button
          onClick={handlePlanClick}
          className={`w-full py-2.5 md:py-4 rounded-full text-[11px] md:text-base font-semibold transition-all mb-2 md:mb-3 flex items-center justify-center gap-1.5 ${theme.button}`}
        >
          {plan.ctaText} <MoveRight className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} />
        </button>

        <Link
          href="/dashboard/credits/recharge"
          className="w-full py-2.5 md:py-4 rounded-full text-center text-[11px] md:text-base font-semibold text-white bg-black hover:bg-gray-900 transition-colors mb-4 md:mb-5 flex items-center justify-center gap-1.5 group"
        >
          Je veux tester à petit prix <MoveRight className="h-3.5 w-3.5 md:h-4 md:w-4 text-white transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
        </Link>

        <ul className="space-y-2 md:space-y-3 flex-1">
          {plan.features.filter((f: string) => !f.includes("crédits")).map((feature: string, i: number) => (
            <li key={i} className="flex items-start gap-2 text-[11px] md:text-[15px] text-black leading-snug">
              <Check className={`w-3.5 h-3.5 md:w-4 md:h-4 flex-shrink-0 mt-0.5 ${theme.icon}`} strokeWidth={3} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function LandingPage() {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currency, setCurrency] = useState<Currency>("XOF");
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);
  const scrollToPricing = () => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const loadUserAndCurrency = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) setCurrentUser(user);
        if (!user) return;
        const { data: profile } = await supabase.from("profiles").select("currency").eq("id", user.id).maybeSingle();
        if (profile?.currency) setCurrency(normalizeCurrency(profile.currency));
      } catch {}
    };
    loadUserAndCurrency();
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <main className="min-h-screen overflow-x-hidden selection:bg-[#F4511E]/20 bg-[var(--bg-deep)]">
      
      {/* Wrapper pour augmenter la hauteur de la navbar UNIQUEMENT sur desktop (md:) */}
      <div className="[&_nav]:md:min-h-[76px] [&_nav]:md:py-2">
        <GlobalNavbar />
      </div>
      
      <div className="
        [&_a:last-of-type]:!bg-white [&_a:last-of-type]:!text-black [&_a:last-of-type]:hover:!bg-gray-100 
        [&_button:last-of-type]:!bg-white [&_button:last-of-type]:!text-black [&_button:last-of-type]:hover:!bg-gray-100
        [&_a]:!py-2.5 [&_a]:!text-sm md:[&_a]:!py-4 md:[&_a]:!text-base
        [&_button]:!py-2.5 [&_button]:!text-sm md:[&_button]:!py-4 md:[&_button]:!text-base
      ">
        <HeroSection />
      </div>

      {/* SECTION : ILS PARLENT DE NOUS */}
      <section className="relative z-10 py-16 md:py-24 overflow-hidden bg-[var(--bg-deep)]">
        {/* Conteneur identique à la navbar pour un alignement parfait */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-left mb-8 md:mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Ils <span className="text-[var(--accent-primary)]">parlent</span> de nous
            </h2>
            <p className="text-base md:text-lg text-gray-300 max-w-2xl font-medium">
              MakeItAds au cœur de l&apos;écosystème entrepreneurial, médiatique et digital.
            </p>
          </motion.div>

          {/* Bannière blanche alignée sur la navbar, padding vertical réduit */}
          <div className="relative w-full bg-white rounded-2xl shadow-xl py-4 md:py-6 overflow-hidden">
            
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 md:w-24 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 md:w-24 bg-gradient-to-l from-white to-transparent" />

            <div 
              className="flex w-max items-center gap-10 md:gap-16 animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]"
              style={{ animationDuration: '40s' }}
            >
              {[...mediaLogos, ...mediaLogos].map((media, index) => (
                <div key={index} className="flex-shrink-0 flex items-center justify-center h-8 md:h-10">
                  <img
                    src={media.src}
                    alt={`Logo ${media.name}`}
                    // Taille réduite au maximum pour ne pas être coupé et rester discret
                    className="max-h-5 md:max-h-6 w-auto object-contain transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                </div>
              ))}
            </div>

            <style jsx>{`
              @keyframes marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              @media (prefers-reduced-motion: reduce) {
                .animate-\\[marquee_40s_linear_infinite\\] {
                  animation: none !important;
                  transform: none !important;
                }
              }
            `}</style>
          </div>
        </div>
      </section>

      <section id="avis" className="scroll-mt-24 bg-[var(--bg-deep)]">
        <TrustpilotCarousel reviews={section1Reviews} title={<span className="block text-left text-xl md:text-3xl font-semibold leading-tight text-[var(--text-primary)]">Ne nous croyez pas, <span className="text-[var(--accent-primary)]">Croyez-les</span></span>} footerNote="Note de 4.8/5 sur 312 avis." />
      </section>

      <section className="relative z-10 py-16 md:py-24 overflow-hidden bg-[var(--bg-deep)]">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full blur-3xl opacity-20 halo-blue" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-left mb-10 md:mb-16">
            <span className="block text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-3 text-[var(--accent-primary)]">Nos chiffres</span>
            <h2 className="text-2xl md:text-4xl font-semibold leading-tight mb-3 max-w-3xl text-[var(--text-primary)]">Des résultats <span className="text-[var(--accent-primary)]">concrets</span>,<br />mesurés sur le terrain.</h2>
            <div className="h-0.5 w-16 mb-4 bg-[var(--accent-primary)]" />
            <p className="text-xs md:text-sm leading-relaxed max-w-2xl text-[var(--text-secondary)]">MakeItAds transforme la façon dont les entrepreneurs africains abordent leur marketing, avec méthode, rigueur et impact mesurable.</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { value: 200, suffix: "+", label: "Entrepreneurs formés" },
              { value: 18, suffix: "", label: "Pays africains" },
              { value: 10000, suffix: "+", label: "Stratégies générées" },
              { value: 92, suffix: "%", label: "Taux de satisfaction" },
            ].map((stat, index) => {
              const borderClass = index === 1 ? "border-l border-[var(--border-subtle)]" : index === 2 ? "border-t md:border-t-0 md:border-l border-[var(--border-subtle)]" : index === 3 ? "border-l border-t md:border-t-0 border-[var(--border-subtle)]" : "";
              return (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className={`flex flex-col items-center justify-center px-3 sm:px-4 md:px-6 py-7 md:py-4 text-center ${borderClass}`}>
                  <p className="text-3xl sm:text-4xl md:text-6xl font-semibold leading-none tracking-tight text-[var(--text-primary)]"><AnimatedCounter value={stat.value} suffix={stat.suffix} /></p>
                  <p className="mt-2.5 md:mt-4 text-[10px] md:text-xs uppercase tracking-[0.15em] font-medium leading-snug text-[var(--text-muted)]">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="relative overflow-hidden bg-[var(--bg-deep)]">
        <EntrepreneursCarousel />
      </div>

      <section className="bg-[var(--bg-deep)]">
        <TrustpilotCarousel reviews={section2Reviews} title={<span className="block text-left text-xl md:text-3xl font-semibold leading-tight text-[var(--text-primary)]">Des résultats qui parlent <span className="text-[var(--accent-primary)]">d&apos;eux-mêmes</span></span>} footerNote="Note de 4.7/5 sur 289 avis." />
      </section>

      <section className="relative z-10 py-16 md:py-24 overflow-hidden bg-[var(--bg-deep)]">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full blur-[120px] opacity-15 halo-violet" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-left mb-12 md:mb-20">
            <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-3 text-[var(--accent-primary)]">Qui sommes-nous</p>
            <h2 className="text-2xl md:text-4xl font-semibold leading-tight text-[var(--text-primary)] mb-3 max-w-3xl">Construire l&apos;infrastructure de<br /><span className="text-[var(--accent-primary)]">croissance de l&apos;Afrique</span></h2>
            <p className="text-xs md:text-sm leading-relaxed max-w-2xl text-[var(--text-secondary)]">Découvrez notre mission, notre vision et l&apos;engagement qui guide chaque ligne de code que nous écrivons.</p>
          </motion.div>
          <div className="relative">
            {aboutBlocks.map((block, index) => (
              <div key={index} className="sticky" style={{ top: `${100 + index * 24}px` }}>
                <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.6, ease: "easeOut" }} className="relative mb-8 overflow-hidden rounded-[var(--radius-lg)] border border-gray-100 bg-white p-6 md:p-10 shadow-xl transition-transform hover:-translate-y-1 duration-300">
                  <span className="pointer-events-none absolute -top-4 right-2 select-none font-bold leading-none text-[#F4511E]/10" style={{ fontSize: "clamp(120px, 22vw, 220px)", fontWeight: 900, letterSpacing: "-0.05em" }} aria-hidden="true">{block.badge}</span>
                  <div className="relative text-left">
                    <h3 className="mb-3 text-lg md:text-2xl font-bold text-[#050A2B] leading-tight">{block.title}</h3>
                    <p className="text-xs md:text-sm leading-relaxed max-w-3xl text-gray-600">{block.text}</p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-16 md:py-24 bg-[var(--bg-deep)] overflow-hidden">
        <div className="pointer-events-none absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full blur-[100px] opacity-10 halo-blue" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-left">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-sm md:text-base font-serif italic mb-2 text-[var(--text-secondary)]">Une lettre de notre fondateur</p>
            <h2 className="text-3xl md:text-5xl font-serif text-[var(--text-primary)] leading-tight mb-8">L'exigence au service de <span className="text-[var(--accent-primary)]">l'Afrique</span></h2>
            <div className="space-y-5 text-left text-[15px] md:text-[16px] leading-relaxed text-[var(--text-secondary)]">
              <p>J'ai passé des années aux urgences de l'hôpital. Dans ce milieu, l'improvisation n'existe pas. On pose un diagnostic, on analyse les faits, on prescrit la solution la plus rigoureuse.</p>
              <p>En arrivant dans le monde de l'entrepreneuriat en Afrique, j'ai vu des entrepreneurs talentueux brûler leur capital par manque de méthode. Ils faisaient confiance à des agences ou des outils pensés pour le marché américain, totalement déconnectés de notre réalité.</p>
              <p>MakeItAds est né de cette conviction : vous ne méritez pas des promesses non tenues, vous méritez des <strong className="text-[var(--text-primary)]">protocoles d'action clairs</strong>. Chaque stratégie que nous générons est conçue avec la même rigueur que celle que j'appliquais pour sauver des vies : des données précises, un ciblage chirurgical et une exécution sans faille.</p>
              <p>Nous ne vendons pas des "likes" ou de la visibilité. Nous construisons l'infrastructure qui permet à votre entreprise de croître de manière prévisible et rentable, en utilisant les leviers qui fonctionnent réellement ici : WhatsApp, Mobile Money et la confiance locale.</p>
            </div>
            <div className="mt-12 flex flex-col items-start justify-start">
              <span className="text-4xl md:text-5xl text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-caveat, cursive)', transform: 'rotate(-3deg)' }}>Darrell Kamga</span>
              <span className="mt-3 text-[10px] md:text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">Fondateur & CEO de MakeItAds</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section Pricing */}
      <section id="pricing" className="relative z-10 py-12 md:py-20 px-4 sm:px-6 overflow-hidden bg-[var(--bg-deep)]">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full blur-3xl opacity-20 halo-violet" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 md:mb-14">
            <h2 className="text-2xl md:text-4xl font-semibold leading-tight text-[var(--text-primary)] mb-3">
              Investissez dans votre <span className="text-[var(--accent-primary)]">croissance</span>
            </h2>
            <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-xl mx-auto">
              Des formules annuelles avec crédits mensuels, conçues pour scaler.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full items-stretch max-w-md mx-auto md:max-w-none">
            <PricingCard plan={pricingPlans[0]} currency={currency} currentUser={currentUser} router={router} />
            <PricingCard plan={pricingPlans[1]} currency={currency} currentUser={currentUser} router={router} />
            <PricingCard plan={pricingPlans[2]} currency={currency} currentUser={currentUser} router={router} />
          </div>
        </div>
      </section>

      {/* Section Articles (AcademyCarousel) */}
      <div className="bg-[var(--bg-deep)] relative academy-overrides">
        <style jsx global>{`
          .academy-overrides article, 
          .academy-overrides .border, 
          .academy-overrides [class*="rounded-"] {
            border: none !important;
            background: transparent !important;
            box-shadow: none !important;
          }
          .academy-overrides button[aria-label*="Next"], 
          .academy-overrides button[aria-label*="Prev"],
          .academy-overrides .slick-arrow,
          .academy-overrides .embla__button,
          .academy-overrides button.absolute {
            display: none !important;
          }
          .academy-overrides p,
          .academy-overrides span,
          .academy-overrides h3,
          .academy-overrides h4 {
            color: #ffffff !important;
          }
          .academy-overrides h2 {
            color: #ffffff !important;
          }
          .academy-overrides h2 span {
            color: var(--accent-primary) !important;
          }
          .academy-overrides a[href*="academy"],
          .academy-overrides .cta-button,
          .academy-overrides a.bg-primary {
            background-color: var(--accent-primary) !important;
            color: #ffffff !important;
          }
        `}</style>
        <AcademyCarousel />
      </div>

      {/* Section FAQ */}
      <section id="faq" className="relative z-10 py-12 md:py-20 px-4 sm:px-6 bg-[var(--bg-deep)]">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-left mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl font-semibold leading-tight text-[var(--text-primary)] mb-2">Questions <span className="text-[var(--accent-primary)]">fréquentes</span></h2>
            <p className="text-xs md:text-sm leading-relaxed text-[var(--text-secondary)]">Tout ce que vous devez savoir avant de commencer.</p>
          </motion.div>
          <div className="space-y-3">
            {faqData.map((faq, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-3xl border border-gray-200 overflow-hidden bg-white shadow-sm">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-gray-50 transition-colors">
                  <span className="text-xs md:text-sm font-semibold text-black pr-4 leading-snug">{faq.question}</span>
                  <motion.div animate={{ rotate: openFaq === index ? 45 : 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}>
                    <Plus className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0 text-gray-500" strokeWidth={2} />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                      <div className="px-4 md:px-5 pb-4 md:pb-5"><p className="text-xs md:text-sm leading-relaxed text-left text-gray-600">{faq.answer}</p></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section "Prêt à préparer..." */}
      <section className="relative z-10 py-16 md:py-20 px-4 sm:px-6 overflow-hidden bg-[var(--bg-deep)]">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-6 md:p-10 bg-[var(--surface-card)] shadow-[var(--shadow-card)]">
            <div className="text-left mb-6">
              <h2 className="text-xl md:text-3xl font-bold leading-tight mb-3 text-[var(--text-primary)]">Prêt à préparer votre <span className="text-[var(--accent-primary)]">prochaine campagne ?</span></h2>
              <p className="text-sm md:text-base max-w-xl leading-relaxed text-[var(--text-secondary)]">Votre stratégie commence ici. Obtenez une intelligence marché et un plan d&apos;exécution complet.</p>
            </div>
            <div className="flex flex-col gap-3">
              <button onClick={scrollToPricing} className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-[22px] h-[40px] md:h-[48px] text-[13px] md:text-[15px] font-bold text-white shadow-[var(--shadow-glow-orange)] transition-all duration-200 hover:bg-[var(--accent-secondary)] hover:scale-[1.02]">
                Voir les tarifs <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
              </button>
              <Link href="/signup" className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white px-[22px] h-[40px] md:h-[48px] text-[13px] md:text-[15px] font-semibold text-black transition-all duration-200 hover:bg-gray-100">
                Accéder au Dashboard
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer original */}
      <div className="bg-[var(--bg-secondary)]">
        <GlobalFooter />
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.2 }} onClick={scrollToTop} aria-label="Remonter en haut" className="fixed left-4 bottom-24 md:left-6 md:bottom-6 z-[60] flex h-10 w-10 items-center justify-center rounded-full border bg-[var(--surface-card)]/95 text-[var(--text-primary)] shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:border-[var(--accent-primary)]" style={{ borderColor: "var(--border-subtle)" }}>
            <ArrowUp className="h-4 w-4" strokeWidth={2} />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
}