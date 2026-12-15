'use client';

import { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Plus, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { formatPlanPrice, formatAmountFromXOF } from '@/config/pricing.config';
import { normalizeCurrency, type Currency } from '@/lib/currency';

// ─── DONNÉES ───
const pricingPlans = [
  {
    id: 'pro',
    name: 'MakeItAds Pro',
    subtitle: "Pour découvrir MakeItAds et lancer vos premières stratégies publicitaires.",
    savings: "5 000 FCFA",
    features: ['50 crédits renouvelés chaque mois', '5 Stratégies Complètes / mois', '12 sections détaillées', 'Scripts WhatsApp prêts à l\'emploi', 'Allocation budgétaire sur 7 jours', 'Ciblage précis par ville', 'Guide créatif', 'Support email (48h)'],
    popular: false,
    ctaText: 'Je choisis le plan Pro',
    link: 'https://makeitads.mychariow.com/plan-pro/checkout',
  },
  {
    id: 'premium',
    name: 'MakeItAds Premium',
    subtitle: "Pour affiner vos campagnes et accélérer vos performances.",
    savings: "15.000 FCFA",
    features: ['150 crédits renouvelés chaque mois', '15 Stratégies Complètes / mois', 'Analyse concurrentielle', '5 variantes de hooks', 'Analyse d\'audience avancée', 'Stratégie de croissance 3 mois', 'Support prioritaire (12h)', 'Rapports avancés'],
    popular: true,
    ctaText: 'Je choisis le plan Premium',
    link: 'https://makeitads.mychariow.com/plan-prem/checkout',
  },
  {
    id: 'elite',
    name: 'MakeItAds Élite',
    subtitle: "Pour piloter intensivement votre acquisition et développer votre activité.",
    savings: "150.000 FCFA",
    features: ['500 crédits renouvelés chaque mois', '50 Stratégies Complètes / mois', 'Consulting stratégique mensuel', 'Formation personnalisée', 'Accompagnement avancé', 'Rapports white-label', 'Support prioritaire 24/7', 'Accès API'],
    popular: false,
    ctaText: 'Je choisis le plan Élite',
    link: 'https://makeitads.mychariow.com/plan-elit/checkout',
  },
];

const comparisonData = [
  {
    category: 'Générations et Crédits',
    rows: [
      { feature: 'Crédits / mois', pro: '50', premium: '150', enterprise: '500' },
      { feature: 'Stratégies complètes / mois', pro: '5', premium: '15', enterprise: '50' },
    ]
  },
  {
    category: 'Fonctionnalités IA',
    rows: [
      { feature: 'Analyse concurrentielle', pro: false, premium: true, enterprise: true },
      { feature: 'Variantes de hooks', pro: false, premium: '5', enterprise: '5' },
      { feature: 'Analyse d\'audience avancée', pro: false, premium: true, enterprise: true },
      { feature: 'Stratégie de croissance 3 mois', pro: false, premium: true, enterprise: true },
    ]
  },
  {
    category: 'Support et Accès',
    rows: [
      { feature: 'Support prioritaire', pro: '48h', premium: '12h', enterprise: '< 1h' },
      { feature: 'Rapports avancés', pro: false, premium: true, enterprise: true },
      { feature: 'Rapports white-label', pro: false, premium: false, enterprise: true },
      { feature: 'Accès API', pro: false, premium: false, enterprise: true },
    ]
  }
];

const faqData = [
  { q: 'Les crédits non utilisés sont-ils perdus à la fin du mois ?', a: 'Ils sont reportés dans la limite du plafond de votre plan pour vous encourager à rester actif chaque mois.' },
  { q: 'Puis-je changer de plan en cours d\'année ?', a: 'Oui, vous pouvez upgrader à tout moment. La différence de prix sera ajustée au prorata.' },
  { q: 'Le paiement est-il sécurisé ?', a: 'Absolument. Nous utilisons une plateforme sécurisée qui accepte le Mobile Money (Orange, Wave, MTN, Moov) ainsi que les cartes bancaires internationales.' },
  { q: 'Que se passe-t-il juste après le paiement ?', a: 'Vous recevez immédiatement un message de confirmation, vos crédits sont crédités et vous accédez au MakeItAds Business Club.' },
  { q: 'Les stratégies sont-elles adaptées à mon budget réel ?', a: 'Absolument. Chaque stratégie est calibrée de manière réaliste en fonction du budget que vous nous indiquez.' },
  { q: 'Puis-je annuler mon abonnement à tout moment ?', a: 'Oui, vous pouvez mettre fin à votre abonnement à tout moment sans frais cachés ni pénalité.' },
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

// ─── COMPOSANT LOGO AVEC FALLBACK TEXTE (SANS FILOUTAGE) ───
function LogoWithFallback({ media }: { media: { name: string; src: string } }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span className="text-sm md:text-base font-bold text-[#050A2B] whitespace-nowrap tracking-wide">
        {media.name}
      </span>
    );
  }

  return (
    <img
      src={media.src}
      alt={`Logo ${media.name}`}
      // mixBlendMode: 'multiply' permet aux logos de s'intégrer parfaitement sur le fond clair 
      // (le blanc devient transparent, les couleurs restent nettes et lisibles, sans opacité réduite).
      className="max-h-6 md:max-h-8 w-auto object-contain transition-all duration-300 hover:scale-105"
      style={{ mixBlendMode: 'multiply' }}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}

// ─── CARTE DE PRICING ───
function PricingCard({ plan, userId, userEmail, currency }: { plan: any, userId: string | null, userEmail: string | null, currency: Currency }) {
  const router = useRouter();
  const isPopular = plan.popular;
  const isElite = plan.id === 'elite';

  const displayPrice = formatPlanPrice(plan.id as 'pro' | 'premium' | 'enterprise', currency, '/an');
  const originalPrice = { pro: 15000, premium: 40000, elite: 250000 }[plan.id as 'pro' | 'premium' | 'elite'] || 0;
  const originalDisplayPrice = formatAmountFromXOF(originalPrice, currency);

  const theme = {
    pro: { banner: "bg-gray-700 text-white", button: "bg-gray-700 hover:bg-gray-800 text-white", icon: "text-gray-700" },
    premium: { banner: "bg-[#F4511E] text-white", button: "bg-[#F4511E] hover:bg-[#D93A10] text-white", icon: "text-[#F4511E]" },
    elite: { banner: "bg-blue-600 text-white", button: "bg-blue-600 hover:bg-blue-700 text-white", icon: "text-blue-600" },
  }[plan.id as "pro" | "premium" | "elite"];

  const handlePlanClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!userId) {
      router.push(`/signup?redirect=plan-${plan.id}`);
    } else {
      let url = plan.link;
      try {
        const parsedUrl = new URL(url);
        parsedUrl.searchParams.set('userId', userId);
        if (userEmail) parsedUrl.searchParams.set('email', userEmail);
        url = parsedUrl.toString();
      } catch {}
      window.location.href = url;
    }
  };

  const creditFeature = plan.features.find((f: string) => f.includes("crédits"));
  const creditsText = creditFeature ? creditFeature.split(" ")[0] : "";

  return (
    <div
      className={`relative flex flex-col h-full rounded-2xl overflow-hidden border transition-all duration-300 bg-white ${
        isElite ? 'border-blue-600/30 shadow-md' :
        isPopular ? 'border-[#F4511E]/30 shadow-lg' :
        'border-gray-200 shadow-sm'
      }`}
    >
      {isElite && <div className={`${theme.banner} text-[10px] md:text-[11px] font-bold py-1.5 px-4 capitalize tracking-wider text-left`}>Meilleur choix</div>}
      {isPopular && <div className={`${theme.banner} text-[10px] md:text-[11px] font-bold py-1.5 px-4 capitalize tracking-wider text-left`}>Populaire</div>}

      <div className="p-4 md:p-6 flex flex-col flex-1">
        <h3 className="text-base md:text-xl font-bold text-black mb-1">{plan.name}</h3>
        
        <p className="text-[11px] md:text-[15px] text-black font-medium mb-4 h-10 md:h-12 leading-snug">
          {plan.subtitle}
        </p>

        <div className="flex items-baseline gap-1.5 mb-1.5">
          <span className="text-[11px] text-red-500 line-through font-semibold">{originalDisplayPrice}</span>
          <span className="text-2xl md:text-4xl font-bold text-black tracking-tight">{displayPrice.replace('/an', '')}</span>
          <span className="text-[11px] md:text-sm text-black font-bold">/an</span>
        </div>

        <div className="mb-3">
          <span className="inline-block bg-green-100 text-green-700 text-[10px] md:text-xs font-bold px-2 py-0.5 md:py-1 rounded-full">
            Économisez {plan.savings}
          </span>
        </div>

        <div className="text-sm md:text-lg font-bold text-black mb-4 md:mb-5 border-b border-gray-100 pb-3 md:pb-4 flex items-baseline gap-1">
          {creditsText} crédits <span className="text-[11px] md:text-sm text-black font-bold">/ mois</span>
        </div>

        <button
          onClick={handlePlanClick}
          className={`w-full py-2.5 md:py-3.5 rounded-full text-xs md:text-sm font-semibold transition-all mb-2 md:mb-3 flex items-center justify-center gap-1.5 ${theme.button}`}
        >
          {plan.ctaText} <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} />
        </button>

        <Link
          href="/dashboard/credits/recharge"
          style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
          className="w-full py-2.5 md:py-3.5 rounded-full text-center text-xs md:text-sm font-semibold hover:bg-gray-800 transition-colors mb-4 md:mb-5 flex items-center justify-center gap-1.5 group"
        >
          Je veux tester à petit prix <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
        </Link>

        <ul className="space-y-2 md:space-y-2.5 flex-1">
          {plan.features.filter((f: string) => !f.includes("crédits")).map((feature: string, i: number) => (
            <li key={i} className="flex items-start gap-2 text-[11px] md:text-[13px] text-black leading-snug">
              <Check className={`w-3.5 h-3.5 md:w-4 md:h-4 flex-shrink-0 mt-0.5 ${theme.icon}`} strokeWidth={3} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ─── FAQ ITEM ───
function FaqItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-3xl border border-gray-200 overflow-hidden bg-white shadow-sm">
      <button onClick={onClick} className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-gray-50 transition-colors">
        <span className="text-xs md:text-sm font-semibold text-black pr-4 leading-snug">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>
          <Plus className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0 text-gray-500" strokeWidth={2} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="overflow-hidden">
            <div className="px-4 md:px-5 pb-4 md:pb-5">
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── PAGE PRINCIPALE ───
export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [currency, setCurrency] = useState<Currency>('XOF');

  useEffect(() => {
    const loadUser = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        setUserId(user.id);
        setUserEmail(user.email ?? null);
        const { data: profile } = await supabase.from('profiles').select('currency').eq('id', user.id).maybeSingle();
        if (profile?.currency) setCurrency(normalizeCurrency(profile.currency));
      } catch {}
    };
    loadUser();
  }, []);

  return (
    <main className="min-h-screen">
      
      {/* ─── SECTION HEADER ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 md:pt-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-left mb-6 md:mb-10">
          <h1 className="text-xl md:text-3xl font-semibold leading-tight text-[var(--dash-title)] mb-2">
            Investissez dans votre <span className="text-[#F4511E]">croissance</span>
          </h1>
          <p className="text-xs md:text-sm leading-relaxed text-[var(--dash-muted)] max-w-xl">
            Des formules annuelles avec crédits mensuels, conçues pour scaler.
          </p>
        </motion.div>
      </div>

      {/* ─── MARQUEE LOGOS (NOYÉ DANS LE THÈME, SANS FOND NI FILOUTAGE) ─── */}
      <div className="relative w-full bg-transparent py-4 mb-8 md:mb-12 overflow-hidden">
        <div className="flex w-max items-center gap-10 md:gap-16 animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]" style={{ animationDuration: '40s' }}>
          {[...mediaLogos, ...mediaLogos].map((media, index) => (
            <div key={index} className="flex-shrink-0 flex items-center justify-center">
              <LogoWithFallback media={media} />
            </div>
          ))}
        </div>
        <style jsx>{`
          @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
          @media (prefers-reduced-motion: reduce) {
            .animate-\\[marquee_40s_linear_infinite\\] { animation: none !important; transform: none !important; }
          }
        `}</style>
      </div>

      {/* ─── CARTES DE PRICING ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full items-stretch">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} userId={userId} userEmail={userEmail} currency={currency} />
          ))}
        </div>
      </div>

      {/* ─── TABLEAU DE COMPARAISON ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 md:mt-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-semibold leading-tight text-[var(--dash-title)] mb-3">
            Comparez les <span className="text-[#F4511E]">formules</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-[var(--dash-muted)] max-w-xl mx-auto">
            Comprenez rapidement ce que chaque niveau débloque.
          </p>
        </motion.div>

        {/* VERSION DESKTOP : VRAI TABLEAU HTML POUR ALIGNEMENT PARFAIT */}
        <div className="hidden md:block w-full border border-gray-200 rounded-2xl bg-white shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse table-fixed">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-200">
                <th className="w-1/4 p-6 text-sm font-semibold text-gray-500 align-bottom">Fonctionnalités</th>
                <th className="w-1/4 p-6 border-l border-gray-200 align-bottom">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Pro</h3>
                  <p className="text-xs text-gray-500 font-normal">Pour démarrer</p>
                </th>
                <th className="w-1/4 p-6 border-l border-gray-200 bg-orange-50/30 align-bottom">
                  <h3 className="text-lg font-bold text-[#F4511E] mb-1">Premium</h3>
                  <p className="text-xs text-[#F4511E]/70 font-normal">Le plus populaire</p>
                </th>
                <th className="w-1/4 p-6 border-l border-gray-200 align-bottom">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Élite</h3>
                  <p className="text-xs text-gray-500 font-normal">Pour les experts</p>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((category, catIndex) => (
                <Fragment key={catIndex}>
                  {/* Titre de la catégorie */}
                  <tr className="bg-gray-100/80">
                    <td colSpan={4} className="px-6 py-3 text-xs font-bold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                      {category.category}
                    </td>
                  </tr>
                  {/* Lignes */}
                  {category.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className={rowIndex < category.rows.length - 1 ? 'border-b border-gray-100' : ''}>
                      <td className="p-6 text-sm font-medium text-gray-700 truncate">{row.feature}</td>
                      <td className="p-6 border-l border-gray-100 text-center">
                        {typeof row.pro === 'boolean' ? (row.pro ? <Check className="w-5 h-5 text-[#F4511E] mx-auto" /> : <span className="text-gray-300">—</span>) : <span className="text-sm text-gray-900 font-medium">{row.pro}</span>}
                      </td>
                      <td className="p-6 border-l border-gray-100 bg-orange-50/10 text-center">
                        {typeof row.premium === 'boolean' ? (row.premium ? <Check className="w-5 h-5 text-[#F4511E] mx-auto" /> : <span className="text-gray-300">—</span>) : <span className="text-sm font-semibold text-[#F4511E]">{row.premium}</span>}
                      </td>
                      <td className="p-6 border-l border-gray-100 text-center">
                        {typeof row.enterprise === 'boolean' ? (row.enterprise ? <Check className="w-5 h-5 text-[#F4511E] mx-auto" /> : <span className="text-gray-300">—</span>) : <span className="text-sm font-semibold text-gray-900">{row.enterprise}</span>}
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* VERSION MOBILE : CARTES EMPILÉES */}
        <div className="md:hidden flex flex-col gap-6">
          <div className="sticky top-[60px] z-10 bg-white/95 backdrop-blur-md rounded-xl border border-gray-200 shadow-sm p-3 mb-2">
            <div className="grid grid-cols-4 gap-1 text-center">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-center">Plans</div>
              <div className="text-xs font-bold text-gray-900 flex items-center justify-center">Pro</div>
              <div className="text-xs font-bold text-[#F4511E] flex items-center justify-center">Premium</div>
              <div className="text-xs font-bold text-gray-900 flex items-center justify-center">Élite</div>
            </div>
          </div>

          {comparisonData.map((category, catIndex) => (
            <div key={catIndex} className="flex flex-col gap-3">
              <h4 className="px-2 text-xs font-bold text-gray-500 uppercase tracking-wider">{category.category}</h4>
              {category.rows.map((row, rowIndex) => (
                <div key={rowIndex} className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50">
                    <span className="text-xs font-semibold text-gray-900">{row.feature}</span>
                  </div>
                  <div className="grid grid-cols-3 text-center divide-x divide-gray-100">
                    <div className="py-3 flex items-center justify-center">
                      {typeof row.pro === 'boolean' ? (row.pro ? <Check className="w-4 h-4 text-[#F4511E]" /> : <span className="text-gray-300">—</span>) : <span className="text-xs text-gray-900 font-medium">{row.pro}</span>}
                    </div>
                    <div className="py-3 flex items-center justify-center bg-orange-50/10">
                      {typeof row.premium === 'boolean' ? (row.premium ? <Check className="w-4 h-4 text-[#F4511E]" /> : <span className="text-gray-300">—</span>) : <span className="text-xs font-bold text-[#F4511E]">{row.premium}</span>}
                    </div>
                    <div className="py-3 flex items-center justify-center">
                      {typeof row.enterprise === 'boolean' ? (row.enterprise ? <Check className="w-4 h-4 text-[#F4511E]" /> : <span className="text-gray-300">—</span>) : <span className="text-xs font-bold text-gray-900">{row.enterprise}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ─── FAQ ─── */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-16 md:mt-24 mb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 md:mb-10">
          <h2 className="text-xl md:text-3xl font-semibold leading-tight text-[var(--dash-title)] mb-2">
            Questions sur les <span className="text-[#F4511E]">formules</span>
          </h2>
          <p className="text-xs md:text-sm leading-relaxed text-[var(--dash-muted)]">
            Tout ce que vous devez savoir avant de commencer.
          </p>
        </motion.div>
        <div className="space-y-3">
          {faqData.map((faq, index) => (
            <FaqItem key={index} question={faq.q} answer={faq.a} isOpen={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)} />
          ))}
        </div>
      </div>
    </main>
  );
}