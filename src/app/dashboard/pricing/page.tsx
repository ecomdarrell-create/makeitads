'use client';

import { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, Tag, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { formatPlanPrice, formatAmountFromXOF } from '@/config/pricing.config';
import { normalizeCurrency, type Currency } from '@/lib/currency';

const pricingPlans = [
  {
    id: 'pro',
    name: 'MakeItAds Pro',
    durationNote: "12 mois d'accès",
    features: ['50 crédits renouvelés chaque mois', '5 Stratégies Complètes / mois', '12 sections détaillées', 'Scripts WhatsApp prêts à l\'emploi', 'Allocation budgétaire sur 7 jours', 'Ciblage précis par ville', 'Guide créatif', 'Support email (48h)'],
    popular: false,
    ctaText: 'Choisir le Plan Pro',
    link: 'https://makeitads.mychariow.com/plan-pro/checkout',
    isInternal: false,
  },
  {
    id: 'premium',
    name: 'MakeItAds Premium',
    durationNote: "12 mois d'accès",
    features: ['150 crédits renouvelés chaque mois', '15 Stratégies Complètes / mois', 'Analyse concurrentielle', '5 variantes de hooks', 'Analyse d\'audience avancée', 'Stratégie de croissance 3 mois', 'Support prioritaire (12h)', 'Rapports avancés'],
    popular: true,
    ctaText: 'Choisir le Plan Premium',
    link: 'https://makeitads.mychariow.com/plan-prem/checkout',
    isInternal: false,
  },
  {
    id: 'elite',
    name: 'MakeItAds Élite',
    durationNote: "12 mois d'accès",
    features: ['500 crédits renouvelés chaque mois', '50 Stratégies Complètes / mois', 'Consulting stratégique mensuel', 'Formation personnalisée', 'Accompagnement avancé', 'Rapports white-label', 'Support prioritaire 24/7', 'Accès API'],
    popular: false,
    ctaText: 'Choisir le Plan Élite',
    link: 'https://makeitads.mychariow.com/plan-elit/checkout',
    isInternal: false,
  },
];

const comparisonRows = [
  { feature: 'Crédits / mois', pro: '50', premium: '150', enterprise: '500' },
  { feature: 'Stratégies complètes / mois', pro: '5', premium: '15', enterprise: '50' },
  { feature: 'Analyse concurrentielle', pro: false, premium: true, enterprise: true },
  { feature: 'Variantes de hooks', pro: false, premium: '5', enterprise: '5' },
  { feature: 'Analyse d\'audience avancée', pro: false, premium: true, enterprise: true },
  { feature: 'Stratégie de croissance 3 mois', pro: false, premium: true, enterprise: true },
  { feature: 'Support prioritaire', pro: '48h', premium: '12h', enterprise: '< 1h' },
  { feature: 'Rapports avancés', pro: false, premium: true, enterprise: true },
  { feature: 'Rapports white-label', pro: false, premium: false, enterprise: true },
  { feature: 'Accès API', pro: false, premium: false, enterprise: true },
];

const faqData = [
  { q: 'Les crédits non utilisés sont-ils perdus à la fin du mois ?', a: 'Ils sont reportés dans la limite du plafond de votre plan pour vous encourager à rester actif chaque mois.' },
  { q: 'Puis-je changer de plan en cours d\'année ?', a: 'Oui, vous pouvez upgrader à tout moment. La différence de prix sera ajustée au prorata.' },
  { q: 'Le paiement est-il sécurisé ?', a: 'Absolument. Nous utilisons une plateforme sécurisée qui accepte le Mobile Money (Orange, Wave, MTN, Moov) ainsi que les cartes bancaires internationales.' },
  { q: 'Que se passe-t-il juste après le paiement ?', a: 'Vous recevez immédiatement un message de confirmation, vos crédits sont crédités et vous accédez au MakeItAds Business Club.' },
  { q: 'Les stratégies sont-elles adaptées à mon budget réel ?', a: 'Absolument. Chaque stratégie est calibrée de manière réaliste en fonction du budget que vous nous indiquez.' },
  { q: 'Puis-je annuler mon abonnement à tout moment ?', a: 'Oui, vous pouvez mettre fin à votre abonnement à tout moment sans frais cachés ni pénalité.' },
];

function buildCheckoutUrl(baseUrl: string, userId: string | null, userEmail: string | null): string {
  if (!baseUrl.startsWith('http')) return baseUrl;
  try {
    const url = new URL(baseUrl);
    if (userId) url.searchParams.set('userId', userId);
    if (userEmail) url.searchParams.set('email', userEmail);
    return url.toString();
  } catch {
    return baseUrl;
  }
}

// ✅ COMPOSANT PRICINGCARD PREMIUM HARMONISÉ (Dashboard)
function PricingCard({ plan, userId, userEmail, currency }: { plan: any, userId: string | null, userEmail: string | null, currency: Currency }) {
  const router = useRouter();
  const isWide = plan.id === 'elite';
  const isExternal = !plan.isInternal;
  const finalHref = isExternal ? buildCheckoutUrl(plan.link, userId, userEmail) : plan.link;
  const displayPrice = formatPlanPrice(plan.id as 'pro' | 'premium' | 'enterprise', currency, '/an');
  const originalPrice = { pro: 15000, premium: 40000, elite: 250000 }[plan.id as 'pro' | 'premium' | 'elite'] || 0;
  const originalDisplayPrice = formatAmountFromXOF(originalPrice, currency);
  const isPopular = plan.popular;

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`relative group flex flex-col h-full bg-white rounded-2xl transition-all duration-300 ${
        isPopular 
          ? 'border-2 border-[#F4511E] shadow-xl shadow-orange-500/10' 
          : 'border border-gray-200 shadow-md hover:shadow-lg hover:border-gray-300'
      } ${isWide ? 'md:flex-row md:items-center md:gap-8' : 'p-6 md:p-8'}`}
    >
      {isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-[10px] md:text-[11px] font-bold text-white uppercase tracking-wider shadow-md flex items-center gap-1.5 z-10 bg-[#F4511E]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          Le plus choisi
        </div>
      )}

      <div className={`${isWide ? 'md:w-1/3 md:border-r md:border-gray-100 md:pr-8 mb-6 md:mb-0' : 'mb-6'}`}>
        <h3 className="text-lg md:text-xl font-bold text-[#080808] mb-2 leading-tight">{plan.name}</h3>
        
        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-3xl md:text-4xl font-bold text-[#080808] leading-none">{displayPrice}</span>
            <span className="text-sm text-gray-400 line-through font-medium">{originalDisplayPrice}/an</span>
          </div>

          {plan.id === 'elite' ? (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[10px] md:text-[11px] font-bold text-white shadow-sm bg-[#080808]">
              <Tag className="h-3 w-3" /> Économisez 50 000 FCFA
            </span>
          ) : (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[10px] md:text-[11px] font-bold text-gray-600 bg-gray-100">
              <Tag className="h-3 w-3" /> Offre annuelle
            </span>
          )}
        </div>

        {plan.durationNote && (
          <span className="inline-block mb-6 px-3 py-1 rounded-full text-[10px] md:text-[11px] font-semibold text-gray-500 bg-gray-50 border border-gray-200 whitespace-nowrap">
            {plan.durationNote}
          </span>
        )}

        <button 
          onClick={handlePlanClick} 
          className="block w-full rounded-full py-3.5 text-center text-sm font-semibold text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-lg flex items-center justify-center min-h-[48px] bg-[#F4511E] hover:bg-[#D93A10]"
        >
          {plan.ctaText}
        </button>

        <div className="mt-5 pt-5 border-t border-dashed border-gray-200 flex flex-col items-center text-center">
          <p className="text-[11px] md:text-xs text-gray-500 font-medium mb-3">Vous préférez tester avec un petit budget ?</p>
          <Link 
            href="/dashboard/credits/recharge" 
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#080808] px-4 py-3 text-xs font-semibold text-white transition-all hover:bg-[#1A1A1A] min-h-[44px]"
          >
            Obtenez des crédits à l'unité <ArrowRight className="h-3.5 w-3.5 text-white" />
          </Link>
        </div>
      </div>

      <div className={`flex-1 ${isWide ? 'md:w-2/3 md:pl-8' : ''}`}>
        <ul className="grid grid-cols-1 gap-y-3">
          {plan.features.map((feature: string, i: number) => (
            <li key={i} className="flex items-start gap-3 text-sm leading-snug">
              <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full mt-0.5 bg-orange-50 text-[#F4511E]">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              <span className="font-medium text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function FaqItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] overflow-hidden bg-[var(--surface-card)]">
      <button onClick={onClick} className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-[var(--surface-secondary)] transition-colors">
        <span className="text-xs md:text-sm font-semibold text-[var(--text-primary)] pr-4 leading-snug">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>
          <ChevronDown className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0 text-[var(--accent-primary)]" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="overflow-hidden">
            <div className="px-4 md:px-5 pb-4 md:pb-5">
              <p className="text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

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
    <main className="min-h-screen bg-[var(--bg-deep)]">
      <section className="relative z-10 py-10 md:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-left mb-6 md:mb-10">
            <h1 className="text-xl md:text-3xl font-semibold leading-tight text-[var(--text-primary)] mb-2">
              Investissez dans votre <span className="text-[var(--accent-primary)]">croissance</span>
            </h1>
            <p className="text-xs md:text-sm leading-relaxed text-[var(--text-secondary)] max-w-xl">
              Des formules annuelles avec crédits mensuels, conçues pour scaler.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 w-full">
            <PricingCard plan={pricingPlans[0]} userId={userId} userEmail={userEmail} currency={currency} />
            <PricingCard plan={pricingPlans[1]} userId={userId} userEmail={userEmail} currency={currency} />
            <div className="md:col-span-2">
              <PricingCard plan={pricingPlans[2]} userId={userId} userEmail={userEmail} currency={currency} />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-10 md:py-16 px-4 sm:px-6 bg-[var(--bg-deep)]">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-left mb-6 md:mb-10">
            <h2 className="text-xl md:text-3xl font-semibold leading-tight text-[var(--text-primary)] mb-2">
              Comparez les <span className="text-[var(--accent-primary)]">formules</span>
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[var(--text-secondary)]">
              Comprenez rapidement ce que chaque niveau débloque.
            </p>
          </motion.div>

          <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
            <div className="min-w-[640px] md:min-w-0 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-sm overflow-hidden">
              <div className="grid grid-cols-4 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
                <div className="p-4 md:p-5 border-r border-[var(--border-subtle)]"><span className="text-xs md:text-sm font-bold text-[var(--text-primary)]">Fonctionnalités</span></div>
                <div className="p-4 md:p-5 border-r border-[var(--border-subtle)] text-center"><span className="text-xs md:text-sm font-bold text-[var(--text-secondary)]">Pro</span></div>
                <div className="p-4 md:p-5 border-r border-[var(--border-subtle)] bg-orange-500/5 text-center"><span className="text-xs md:text-sm font-bold text-[#F4511E]">Premium</span></div>
                <div className="p-4 md:p-5 text-center"><span className="text-xs md:text-sm font-bold text-[var(--text-primary)]">Élite</span></div>
              </div>
              {comparisonRows.map((row, i) => (
                <Fragment key={i}>
                  <div className={`grid grid-cols-4 ${i < comparisonRows.length - 1 ? 'border-b border-[var(--border-subtle)]' : ''}`}>
                    <div className="p-4 md:p-5 border-r border-[var(--border-subtle)] flex items-center"><span className="text-xs md:text-sm font-medium text-[var(--text-primary)]">{row.feature}</span></div>
                    <div className="p-4 md:p-5 border-r border-[var(--border-subtle)] flex items-center justify-center">
                      {typeof row.pro === 'boolean' ? (row.pro ? <Check className="w-4 h-4 text-[#F4511E]" /> : <span className="text-[var(--text-muted)] opacity-30">—</span>) : <span className="text-xs md:text-sm text-[var(--text-primary)] font-medium text-center">{row.pro}</span>}
                    </div>
                    <div className="p-4 md:p-5 border-r border-[var(--border-subtle)] bg-orange-500/5 flex items-center justify-center">
                      {typeof row.premium === 'boolean' ? (row.premium ? <Check className="w-4 h-4 text-[#F4511E]" /> : <span className="text-[var(--text-muted)] opacity-30">—</span>) : <span className="text-xs md:text-sm font-semibold text-[#F4511E] text-center">{row.premium}</span>}
                    </div>
                    <div className="p-4 md:p-5 flex items-center justify-center">
                      {typeof row.enterprise === 'boolean' ? (row.enterprise ? <Check className="w-4 h-4 text-[#F4511E]" /> : <span className="text-[var(--text-muted)] opacity-30">—</span>) : <span className="text-xs md:text-sm font-semibold text-[var(--text-primary)] text-center">{row.enterprise}</span>}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-10 md:py-16 px-4 sm:px-6 bg-[var(--bg-deep)]">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-left mb-6 md:mb-10">
            <h2 className="text-lg md:text-2xl font-semibold leading-tight text-[var(--text-primary)] mb-2">
              Questions sur les <span className="text-[var(--accent-primary)]">formules</span>
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[var(--text-secondary)]">
              Tout ce que vous devez savoir avant de commencer.
            </p>
          </motion.div>
          <div className="space-y-3">
            {faqData.map((faq, index) => (
              <FaqItem key={index} question={faq.q} answer={faq.a} isOpen={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}