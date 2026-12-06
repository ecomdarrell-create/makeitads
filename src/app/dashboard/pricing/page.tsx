'use client';

import { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // ✅ AJOUTÉ
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, Tag, ArrowRight } from 'lucide-react';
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
    checkColor: 'text-[#6366F1]',
    ctaBg: 'bg-[#6366F1]',
    ctaHover: 'hover:bg-[#5558e6]',
    ctaTextCol: 'text-white',
    bgCard: 'bg-white',
    badgeBg: 'bg-[#6366F1]',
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
    checkColor: 'text-rose-500',
    ctaBg: 'bg-rose-500',
    ctaHover: 'hover:bg-rose-600',
    ctaTextCol: 'text-white',
    bgCard: 'bg-white',
    badgeBg: 'bg-rose-500',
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
    checkColor: 'text-amber-500',
    ctaBg: 'bg-amber-500',
    ctaHover: 'hover:bg-amber-600',
    ctaTextCol: 'text-white',
    bgCard: 'bg-white',
    badgeBg: 'bg-amber-500',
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

function PricingCard({ plan, userId, userEmail, currency }: { plan: any, userId: string | null, userEmail: string | null, currency: Currency }) {
  const router = useRouter(); // ✅ AJOUTÉ
  const isWide = plan.id === 'elite';
  const isExternal = !plan.isInternal;
  const finalHref = isExternal ? buildCheckoutUrl(plan.link, userId, userEmail) : plan.link;
  const displayPrice = formatPlanPrice(plan.id as 'pro' | 'premium' | 'enterprise', currency, '/an');
  const savings = formatPlanSavings(plan.id as 'pro' | 'premium' | 'enterprise', currency);

  const originalPrice = {
    pro: 15000,
    premium: 40000,
    elite: 250000
  }[plan.id as 'pro' | 'premium' | 'elite'] || 0;
  
  const originalDisplayPrice = formatAmountFromXOF(originalPrice, currency);
  const isAuthenticated = !!userId;

  // ✅ NOUVELLE FONCTION POUR LES VISITEURS
  const handleVisitorClick = () => {
    localStorage.setItem('makeitads_pending_checkout', plan.id);
    localStorage.setItem('makeitads_pending_checkout_url', plan.link);
    router.push('/signup?redirect=/dashboard/generate');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`relative group rounded-2xl border border-slate-200 p-4 md:p-5 flex flex-col transition-all duration-300 h-full ${plan.bgCard} ${
        plan.popular ? 'border-rose-200 shadow-[0_8px_30px_-12px_rgba(244,63,94,0.25)]' : 'shadow-sm'
      } ${isWide ? 'md:flex-row md:items-center md:gap-6' : ''}`}
    >
      {plan.popular && (
        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[9px] md:text-[10px] font-bold text-white uppercase tracking-wider shadow-sm bg-rose-500 whitespace-nowrap z-10">
          Le plus choisi
        </div>
      )}

      <div className={`${isWide ? 'md:w-1/3 md:border-r md:border-slate-100 md:pr-5 mb-3 md:mb-0' : 'mb-3'}`}>
        <h3 className="text-sm md:text-base font-bold text-[#18181B] mb-1.5 leading-tight">{plan.name}</h3>
        
        <div className="flex flex-col gap-1.5 mb-2">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-lg md:text-2xl font-bold text-[#18181B] leading-none">{displayPrice}</span>
            {savings && (
              <span className="text-xs md:text-sm text-slate-400 line-through decoration-slate-400/70 font-medium">
                {originalDisplayPrice}/an
              </span>
            )}
          </div>

          {savings && (
            <span className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[9px] md:text-[10px] font-bold text-white shadow-sm ${plan.badgeBg}`}>
              <Tag className="h-2.5 w-2.5" />
              Économisez {savings}
            </span>
          )}
        </div>

        {plan.durationNote && (
          <span className="inline-block mt-1 px-2.5 py-1 rounded-full text-[10px] md:text-[11px] font-bold text-white bg-gray-800 whitespace-nowrap">
            {plan.durationNote}
          </span>
        )}

        {/* ✅ BOUTON PRINCIPAL CONDITIONNEL CORRIGÉ */}
        {!isAuthenticated ? (
          <button
            onClick={handleVisitorClick}
            className={`block w-full mt-4 rounded-full py-2.5 text-center text-[11px] md:text-xs font-bold transition-all duration-200 ${plan.ctaBg} ${plan.ctaHover} ${plan.ctaTextCol} shadow-sm flex items-center justify-center min-h-[38px] cursor-pointer`}
          >
            {plan.ctaText}
          </button>
        ) : (
          <a
            href={finalHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className={`block w-full mt-4 rounded-full py-2.5 text-center text-[11px] md:text-xs font-bold transition-all duration-200 ${plan.ctaBg} ${plan.ctaHover} ${plan.ctaTextCol} shadow-sm flex items-center justify-center min-h-[38px]`}
          >
            {plan.ctaText}
          </a>
        )}

        {/* ✅ LIEN CRÉDITS CONDITIONNEL CORRIGÉ */}
        <div className="mt-4 pt-4 border-t border-dashed border-slate-200 flex flex-col items-center text-center">
          <p className="text-[10px] md:text-[11px] text-slate-600 font-semibold mb-2.5">
            Vous préférez tester avec un petit budget ?
          </p>
          {!isAuthenticated ? (
            <button
              onClick={() => {
                localStorage.setItem('makeitads_pending_checkout', 'credits');
                router.push('/signup?redirect=/dashboard/credits/recharge');
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#6366F1]/30 bg-[#6366F1]/5 px-4 py-2.5 text-[10px] md:text-[11px] font-semibold text-[#6366F1] transition-all hover:bg-[#6366F1]/10 hover:border-[#6366F1]/50 min-h-[38px] cursor-pointer"
            >
              Obtenez des crédits à l'unité
              <ArrowRight className="h-3 w-3" />
            </button>
          ) : (
            <Link
              href="/dashboard/credits/recharge"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#6366F1]/30 bg-[#6366F1]/5 px-4 py-2.5 text-[10px] md:text-[11px] font-semibold text-[#6366F1] transition-all hover:bg-[#6366F1]/10 hover:border-[#6366F1]/50 min-h-[38px]"
            >
              Obtenez des crédits à l'unité
              <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      </div>

      <div className={`flex-1 ${isWide ? 'md:w-2/3' : ''}`}>
        <ul className="grid grid-cols-1 gap-x-3 gap-y-2">
          {plan.features.map((feature: string, i: number) => (
            <li key={i} className="flex items-start gap-1.5 text-[11px] md:text-xs text-[#475569] leading-snug">
              <Check className={`mt-0.5 flex-shrink-0 h-3.5 w-3.5 ${plan.checkColor}`} strokeWidth={3} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function FaqItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <button onClick={onClick} className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-slate-50/50 transition-colors">
        <span className="text-xs md:text-sm font-semibold text-[#18181B] pr-4 leading-snug">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>
          <ChevronDown className="h-4 w-4 md:h-5 md:w-5 text-[#6366F1] flex-shrink-0" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="overflow-hidden">
            <div className="px-4 md:px-5 pb-4 md:pb-5">
              <p className="text-xs md:text-sm text-[#71717A] leading-relaxed">{answer}</p>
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
    <main className="min-h-screen bg-white">
      <section className="relative z-10 py-10 md:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-left mb-6 md:mb-10">
            <h1 className="text-xl md:text-3xl font-semibold leading-tight text-[#18181B] mb-2">
              Investissez dans votre <span className="text-[#6366F1]">croissance</span>
            </h1>
            <p className="text-xs md:text-sm leading-relaxed text-[#71717A] max-w-xl">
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

      <section className="relative z-10 py-10 md:py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-left mb-6 md:mb-10">
            <h2 className="text-xl md:text-3xl font-semibold leading-tight text-[#18181B] mb-2">
              Comparez les <span className="text-[#6366F1]">formules</span>
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#71717A]">
              Comprenez rapidement ce que chaque niveau débloque.
            </p>
          </motion.div>

          <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
            <div className="min-w-[640px] md:min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="grid grid-cols-4 bg-[#F8FAFC] border-b border-slate-200">
                <div className="p-4 md:p-5 border-r border-slate-100"><span className="text-xs md:text-sm font-bold text-[#18181B]">Fonctionnalités</span></div>
                <div className="p-4 md:p-5 border-r border-slate-100 text-center"><span className="text-xs md:text-sm font-bold text-gray-600">Pro</span></div>
                <div className="p-4 md:p-5 border-r border-slate-100 bg-[#6366F1]/5 text-center"><span className="text-xs md:text-sm font-bold text-[#6366F1]">Premium</span></div>
                <div className="p-4 md:p-5 text-center"><span className="text-xs md:text-sm font-bold text-amber-500">Élite</span></div>
              </div>
              {comparisonRows.map((row, i) => (
                <Fragment key={i}>
                  <div className={`grid grid-cols-4 ${i < comparisonRows.length - 1 ? 'border-b border-slate-100' : ''}`}>
                    <div className="p-4 md:p-5 border-r border-slate-100 flex items-center"><span className="text-xs md:text-sm font-medium text-[#18181B]">{row.feature}</span></div>
                    <div className="p-4 md:p-5 border-r border-slate-100 flex items-center justify-center">
                      {typeof row.pro === 'boolean' ? (row.pro ? <Check className="w-4 h-4 text-[#6366F1]" /> : <span className="text-gray-300">—</span>) : <span className="text-xs md:text-sm text-[#475569] font-medium text-center">{row.pro}</span>}
                    </div>
                    <div className="p-4 md:p-5 border-r border-[#6366F1]/10 bg-[#6366F1]/5 flex items-center justify-center">
                      {typeof row.premium === 'boolean' ? (row.premium ? <Check className="w-4 h-4 text-[#6366F1]" /> : <span className="text-gray-300">—</span>) : <span className="text-xs md:text-sm font-semibold text-[#6366F1] text-center">{row.premium}</span>}
                    </div>
                    <div className="p-4 md:p-5 flex items-center justify-center">
                      {typeof row.enterprise === 'boolean' ? (row.enterprise ? <Check className="w-4 h-4 text-amber-500" /> : <span className="text-gray-300">—</span>) : <span className="text-xs md:text-sm font-semibold text-amber-600 text-center">{row.enterprise}</span>}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-10 md:py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-left mb-6 md:mb-10">
            <h2 className="text-lg md:text-2xl font-semibold leading-tight text-[#18181B] mb-2">
              Questions sur les <span className="text-[#6366F1]">formules</span>
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#71717A]">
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