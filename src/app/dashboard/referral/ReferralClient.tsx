'use client';

import { useState } from 'react';
import { Copy, Check, TrendingUp, Users, ShieldCheck, Link as LinkIcon, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ✅ Interface mise à jour pour inclure mailtoLink
interface ReferralClientProps {
  referralCode: string | null;
  partnerStatus: string;
  firstName: string | null;
  userEmail: string | null;
  stats: { pending: number; available: number; paid: number; totalReferees: number };
  mailtoLink: string;
}

const PLAN_PRICES = { pro: 15000, premium: 40000, elite: 250000 };
const COMMISSION_RATE = 0.20;

export function ReferralClient({ 
  referralCode, 
  partnerStatus, 
  stats, 
  mailtoLink 
}: ReferralClientProps) {
  const [copied, setCopied] = useState(false);
  const [clients, setClients] = useState(10);
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'premium' | 'elite'>('premium');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const referralLink = referralCode
    ? `https://makeitads.pro/signup?ref=${referralCode}`
    : 'En attente de validation';

  const handleCopy = () => {
    if (!referralCode) return;
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const commissionPerClient = Math.round(PLAN_PRICES[selectedPlan] * COMMISSION_RATE);
  const totalEstimated = clients * commissionPerClient;
  const formulaText = `${clients} filleul${clients > 1 ? 's' : ''} × ${commissionPerClient.toLocaleString('fr-FR')} FCFA = ${totalEstimated.toLocaleString('fr-FR')} FCFA`;

  const faqData = [
    { q: "Quel est le taux de commission ?", a: "Vous recevez 20 % du montant réellement encaissé pour chaque souscription éligible (Pro, Premium, Élite) générée via votre lien." },
    { q: "Les commissions sont-elles récurrentes ?", a: "Oui. Vous gagnez 20 % à chaque renouvellement annuel payé et confirmé de vos filleuls." },
    { q: "Le plan Free génère-t-il des commissions ?", a: "Non. Seules les souscriptions aux plans payants sont éligibles aux commissions financières." },
    { q: "Comment et quand suis-je payé ?", a: "Les commissions sont calculées automatiquement, validées manuellement par notre équipe, puis versées une fois le statut 'Disponible' atteint." },
  ];

  const steps = [
    { step: '01', title: 'Partagez votre lien', desc: 'Diffusez votre lien de parrainage unique à votre réseau d\'entrepreneurs.' },
    { step: '02', title: 'Ils s\'abonnent', desc: 'Lorsqu\'un filleul s\'inscrit et souscrit à un plan payant via votre lien.' },
    { step: '03', title: 'Vous encaissez 20 %', desc: 'Votre commission est automatiquement calculée et créditée sur votre tableau de bord.' }
  ];

  return (
    <div className="space-y-6">
      
      {/* ✅ 2. COMMENT ÇA MARCHE — design éditorial, aligné à gauche */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        <div className="mb-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4511E] mb-1.5">
            Le processus
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[#050A2B]">
            Comment ça marche
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((item, i) => (
            <li key={i} className="relative flex flex-col text-left">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[11px] font-bold tracking-wider text-[#F4511E]">
                  {item.step}
                </span>
                <span
                  className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-base font-semibold text-[#050A2B] mb-1.5 leading-snug">
                {item.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-[#475569]">
                {item.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* ✅ 3. SIMULATEUR DE GAINS */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        <h2 className="text-lg font-bold mb-6 text-[#050A2B]">Simulateur de gains</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-[#050A2B]">Nombre de clients payants</span>
                <span className="text-lg font-bold text-[#F4511E]">{clients}</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={clients}
                onChange={(e) => setClients(parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-gray-200 accent-[#F4511E]"
              />
              <div className="flex justify-between text-[10px] mt-1 text-[#475569]">
                <span>1</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            <div>
              <span className="text-sm font-medium block mb-3 text-[#050A2B]">Formule recommandée</span>
              <div className="grid grid-cols-3 gap-2">
                {(['pro', 'premium', 'elite'] as const).map((plan) => (
                  <button
                    key={plan}
                    onClick={() => setSelectedPlan(plan)}
                    className={`py-2.5 px-2 rounded-lg text-xs sm:text-sm font-semibold border transition-all ${
                      selectedPlan === plan
                        ? 'border-[#F4511E] bg-orange-50 text-[#F4511E]'
                        : 'border-gray-200 bg-white text-[#475569] hover:border-gray-300'
                    }`}
                  >
                    {plan === 'pro' ? 'Pro' : plan === 'premium' ? 'Premium' : 'Élite'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="text-sm text-[#475569]">Tarif annuel</span>
                <span className="font-semibold text-[#050A2B]">{PLAN_PRICES[selectedPlan].toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="text-sm text-[#475569]">Taux de commission</span>
                <span className="font-semibold text-[#F4511E]">20 %</span>
              </div>
              <div className="pt-2">
                <p className="text-xs text-[#475569] mb-1 text-center">Formule de calcul</p>
                <p className="text-sm font-mono font-bold text-[#050A2B] text-center bg-white p-3 rounded-lg border border-gray-200">
                  {formulaText}
                </p>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <span className="text-base font-bold text-[#050A2B]">Total estimé</span>
                <span className="text-2xl font-extrabold text-[#F4511E]">{totalEstimated.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ 4. LIEN DE PARRAINAGE ET PARTAGE (ou Candidature) */}
      {partnerStatus === 'approved' && referralCode ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-[#F4511E]" />
            <h2 className="text-lg font-bold text-[#050A2B]">Votre tableau de bord partenaire</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[
              { label: 'Filleuls inscrits', value: stats.totalReferees, icon: Users, color: '#050A2B' },
              { label: 'En attente', value: `${stats.pending.toLocaleString('fr-FR')} F`, icon: TrendingUp, color: '#F4511E' },
              { label: 'Disponible', value: `${stats.available.toLocaleString('fr-FR')} F`, icon: ShieldCheck, color: '#10B981' },
              { label: 'Déjà payé', value: `${stats.paid.toLocaleString('fr-FR')} F`, icon: Check, color: '#050A2B' },
            ].map((stat, i) => (
              <div key={i} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <stat.icon className="h-5 w-5 mb-2" style={{ color: stat.color }} />
                <p className="text-lg font-bold text-[#050A2B]">{stat.value}</p>
                <p className="text-[10px] mt-1 text-[#475569]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl border border-orange-200 bg-orange-50">
            <p className="text-xs font-semibold mb-2 flex items-center gap-1.5 text-[#D93A10]">
              <LinkIcon className="h-3.5 w-3.5" />
              Votre lien de parrainage unique
            </p>
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2.5">
              <span className="text-xs sm:text-sm font-mono truncate flex-1 text-[#050A2B]">{referralLink}</span>
              <button
                onClick={handleCopy}
                className="shrink-0 flex items-center gap-1.5 text-xs font-semibold transition-colors bg-[#000000] text-white px-3 py-1.5 rounded-md hover:bg-[#1a1a1a]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copié' : 'Copier'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
          <h3 className="text-xl font-bold mb-3 text-[#050A2B]">Devenez partenaire MakeItAds</h3>
          <p className="text-sm mb-6 max-w-lg mx-auto text-[#475569]">
            Votre statut est actuellement : <span className="font-semibold capitalize">{partnerStatus === 'none' ? 'Non candidat' : partnerStatus}</span>. 
            Soumettez votre candidature pour obtenir votre lien de parrainage unique et commencer à générer des revenus.
          </p>
          <a
            href={mailtoLink}
            className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-all hover:scale-[1.02] shadow-md bg-[#F4511E] hover:bg-[#D93A10]"
          >
            Soumettre ma candidature
          </a>
        </div>
      )}

      {/* ✅ FAQ */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        <h3 className="text-lg font-bold mb-4 text-[#050A2B]">Questions fréquentes</h3>
        <div className="space-y-3">
          {faqData.map((faq, index) => (
            <div key={index} className="rounded-xl border border-gray-200 overflow-hidden bg-white">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left transition-colors hover:bg-gray-50"
              >
                <span className="text-sm font-semibold pr-4 text-[#050A2B]">{faq.q}</span>
                <motion.div animate={{ rotate: openFaq === index ? 45 : 0 }} transition={{ duration: 0.2 }}>
                  <Plus className="h-4 w-4 shrink-0 text-[#475569]" strokeWidth={2} />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === index && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                    <div className="px-4 pb-4">
                      <p className="text-sm leading-relaxed text-[#475569]">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}