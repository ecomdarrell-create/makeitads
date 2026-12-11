'use client';

import { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, Tag } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { formatPlanPrice, formatPlanSavings, formatAmountFromXOF } from '@/config/pricing.config';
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

// ✅ COMPOSANT CARTE REFINÉ : Compact, élégant, 3 colonnes alignées
function PricingCard({ plan, userId, userEmail, currency }: { plan: any, userId: string | null, userEmail: string | null, currency: Currency }) {
  const isExternal = !plan.isInternal;
  const finalHref = isExternal ? buildCheckoutUrl(plan.link, userId, userEmail) : plan.link;
  const displayPrice = formatPlanPrice(plan.id as 'pro' | 'premium' | 'enterprise', currency, '/an');
  
  // Force l'économie à 50 000 FCFA pour l'Élite comme demandé
  const rawSavings = formatPlanSavings(plan.id as 'pro' | 'premium' | 'enterprise', currency);
  const savingsDisplay = plan.id === 'elite' ? '50 000 FCFA' : (rawSavings || 'Offre annuelle');

  const originalPrice = { pro: 15000, premium: 40000, elite: 250000 }[plan.id as 'pro' | 'premium' | 'elite'] || 0;
  const originalDisplayPrice = formatAmountFromXOF(originalPrice, currency);
  const isPopular = plan.popular;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`relative flex flex-col h-full bg-white rounded-2xl border transition-all duration-300 ${
        isPopular ? 'border-[#F4511E]/40 shadow-lg' : 'border-gray-200 shadow-sm hover:shadow-md'
      } p-5 md:p-6`}
    >
      {isPopular && (
        <span className="text-[10px] font-semibold text-[#F4511E] uppercase tracking-wider mb-2 block">
          Le plus choisi
        </span>
      )}

      <div className="mb-5">
        <h3 className="text-base font-semibold text-[#050A2B] mb-2">{plan.name}</h3>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-2xl font-bold text-[#050A2B] tracking-tight">{displayPrice}</span>
          <span className="text-xs text-gray-400 line-through font-medium">{originalDisplayPrice}/an</span>
        </div>
        <div className="mb-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-[10px] font-medium text-gray-700">
            <Tag className="h-3 w-3" /> Économisez {savingsDisplay}
          </span>
        </div>
        <p className="text-[10px] text-gray-500 font-medium flex items-center gap-1">
          <Check className="w-3 h-3 text-[#F4511E]" strokeWidth={3} />
          {plan.durationNote}
        </p>
      </div>

      <ul className="space-y-2.5 mb-6 flex-1">
        {plan.features.map((feature: string, i: number) => (
          <li key={i} className="flex items-start gap-2.5 text-xs font-medium text-gray-700 leading-snug">
            <Check className="h-3.5 w-3.5 text-[#F4511E] flex-shrink-0 mt-0.5" strokeWidth={2.5} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="space-y-2.5 mt-auto">
        <a
          href={finalHref}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="block w-full rounded-lg py-2.5 text-center text-xs font-semibold text-white bg-[#F4511E] hover:bg-[#D93A10] transition-colors"
        >
          {plan.ctaText}
        </a>
        <Link
          href="/dashboard/credits/recharge"
          className="block w-full rounded-lg py-2.5 text-center text-xs font-semibold text-white bg-[#080808] hover:bg-[#1A1A1A] transition-colors"
        >
          Crédits à l'unité
        </Link>
      </div>
    </motion.div>
  );
}

function FaqItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      className="rounded-xl border border-gray-800 bg-[#0B1238] overflow-hidden"
    >
      <button onClick={onClick} className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-white/5 transition-colors">
        <span className="text-sm font-medium text-gray-200 pr-4 leading-snug">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2, ease: 'easeInOut' }}>
          <ChevronDown className="h-4 w-4 text-[#F4511E] flex-shrink-0" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: 'auto', opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }} 
            transition={{ duration: 0.2, ease: 'easeInOut' }} 
            className="overflow-hidden"
          >
            <div className="px-4 md:px-5 pb-4 md:pb-5">
              <p className="text-xs md:text-sm text-gray-400 leading-relaxed">{answer}</p>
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
    <main className="min-h-screen bg-[#050A2B]">
      {/* SECTION TARIFS */}
      <section className="relative z-10 py-12 md:py-20 px-4 sm:px-6">
        {/* Halo lumineux subtil en arrière-plan */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full blur-[120px] opacity-15 bg-[#4F46E5]" aria-hidden="true" />
        
        <div className="relative max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-10 md:mb-14">
            <h1 className="text-2xl md:text-4xl font-semibold leading-tight text-white mb-3">
              Investissez dans votre <span className="text-[#F4511E]">croissance</span>
            </h1>
            <p className="text-sm md:text-base text-gray-400 max-w-xl mx-auto">
              Des formules annuelles avec crédits mensuels, conçues pour scaler.
            </p>
          </motion.div>

          {/* ✅ GRILLE 3 COLONNES ALIGNÉES SUR DESKTOP */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 w-full max-w-5xl mx-auto">
            <PricingCard plan={pricingPlans[0]} userId={userId} userEmail={userEmail} currency={currency} />
            <PricingCard plan={pricingPlans[1]} userId={userId} userEmail={userEmail} currency={currency} />
            <PricingCard plan={pricingPlans[2]} userId={userId} userEmail={userEmail} currency={currency} />
          </div>
        </div>
      </section>

      {/* TABLEAU COMPARATIF */}
      <section className="relative z-10 py-12 md:py-20 px-4 sm:px-6 bg-[#080E3A]">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-3xl font-semibold leading-tight text-white mb-2">
              Comparez les <span className="text-[#F4511E]">formules</span>
            </h2>
            <p className="text-xs md:text-sm text-gray-400">Comprenez rapidement ce que chaque niveau débloque.</p>
          </motion.div>

          <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
            <div className="min-w-[600px] md:min-w-0 rounded-2xl border border-gray-800 bg-[#050A2B] shadow-xl overflow-hidden">
              <div className="grid grid-cols-4 bg-[#0B1238] border-b border-gray-800">
                <div className="p-4 md:p-5 border-r border-gray-800"><span className="text-[11px] md:text-xs font-semibold text-gray-300 uppercase tracking-wider">Fonctionnalités</span></div>
                <div className="p-4 md:p-5 border-r border-gray-800 text-center"><span className="text-[11px] md:text-xs font-semibold text-gray-300">Pro</span></div>
                <div className="p-4 md:p-5 border-r border-gray-800 text-center bg-[#F4511E]/5"><span className="text-[11px] md:text-xs font-semibold text-[#F4511E]">Premium</span></div>
                <div className="p-4 md:p-5 text-center"><span className="text-[11px] md:text-xs font-semibold text-gray-300">Élite</span></div>
              </div>
              {comparisonRows.map((row, i) => (
                <Fragment key={i}>
                  <div className={`grid grid-cols-4 ${i < comparisonRows.length - 1 ? 'border-b border-gray-800' : ''} hover:bg-white/5 transition-colors`}>
                    <div className="p-4 md:p-5 border-r border-gray-800 flex items-center"><span className="text-xs md:text-sm font-medium text-gray-300">{row.feature}</span></div>
                    <div className="p-4 md:p-5 border-r border-gray-800 flex items-center justify-center">
                      {typeof row.pro === 'boolean' ? (row.pro ? <Check className="w-4 h-4 text-[#F4511E]" /> : <span className="text-gray-700 text-lg">—</span>) : <span className="text-xs md:text-sm font-medium text-white text-center">{row.pro}</span>}
                    </div>
                    <div className="p-4 md:p-5 border-r border-gray-800 bg-[#F4511E]/5 flex items-center justify-center">
                      {typeof row.premium === 'boolean' ? (row.premium ? <Check className="w-4 h-4 text-[#F4511E]" /> : <span className="text-gray-700 text-lg">—</span>) : <span className="text-xs md:text-sm font-semibold text-[#F4511E] text-center">{row.premium}</span>}
                    </div>
                    <div className="p-4 md:p-5 flex items-center justify-center">
                      {typeof row.enterprise === 'boolean' ? (row.enterprise ? <Check className="w-4 h-4 text-[#F4511E]" /> : <span className="text-gray-700 text-lg">—</span>) : <span className="text-xs md:text-sm font-medium text-white text-center">{row.enterprise}</span>}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 py-12 md:py-20 px-4 sm:px-6 bg-[#050A2B]">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 md:mb-10">
            <h2 className="text-xl md:text-3xl font-semibold leading-tight text-white mb-2">
              Questions <span className="text-[#F4511E]">fréquentes</span>
            </h2>
            <p className="text-xs md:text-sm text-gray-400">Tout ce que vous devez savoir avant de commencer.</p>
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