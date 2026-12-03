'use client';

import { useState } from 'react';
import { Copy, Check, TrendingUp, Users, ShieldCheck, Mail, ChevronDown, Link as LinkIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReferralClientProps {
  referralCode: string | null;
  partnerStatus: string;
  firstName: string | null;
  userEmail: string | null;
  stats: { pending: number; available: number; paid: number; totalReferees: number };
}

const PLAN_PRICES = { pro: 10000, premium: 25000, elite: 100000 };
const COMMISSION_RATE = 0.20;

export function ReferralClient({ referralCode, partnerStatus, firstName, userEmail, stats }: ReferralClientProps) {
  const [copied, setCopied] = useState(false);
  const [clients, setClients] = useState(25);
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

  const commissionPerClient = PLAN_PRICES[selectedPlan] * COMMISSION_RATE;
  const totalEstimated = clients * commissionPerClient;

  // ✅ Unification des deux boutons vers la même action mailto
  const mailtoBody = `Bonjour l'équipe MakeItAds,

Je souhaite rejoindre le programme partenaire MakeItAds afin de recommander votre plateforme à mon réseau.

Voici quelques informations me concernant :
- Prénom et nom : ${firstName || ''}
- Adresse email associée à mon compte MakeItAds : ${userEmail || ''}
- Pays : 
- Activité ou profession : 
- Audience ou réseau : 
- Canaux de recommandation envisagés : 

Je serais heureux de recevoir les informations concernant les conditions de participation, le fonctionnement des commissions et les prochaines étapes pour devenir partenaire.

Merci pour votre attention.

Cordialement,
${firstName || '[Votre nom]'}`;

  const mailtoLink = `mailto:support@makeitads.pro?subject=${encodeURIComponent('Candidature au programme partenaire MakeItAds')}&body=${encodeURIComponent(mailtoBody)}`;

  const faqData = [
    { q: "Quel est le taux de commission ?", a: "Vous recevez 20 % du montant réellement encaissé pour chaque souscription éligible (Pro, Premium, Élite) générée via votre lien." },
    { q: "Les commissions sont-elles récurrentes ?", a: "Oui. Vous gagnez 20 % à chaque renouvellement annuel payé et confirmé de vos filleuls." },
    { q: "Le plan Free génère-t-il des commissions ?", a: "Non. Seules les souscriptions aux plans payants sont éligibles aux commissions financières." },
    { q: "Comment et quand suis-je payé ?", a: "Les commissions sont calculées automatiquement, validées manuellement par notre équipe, puis versées manuellement (ex: Mobile Money) une fois le statut 'Disponible' atteint." },
  ];

  return (
    <div className="space-y-8">
      {/* 1. HERO CLAIR (Plus de fond sombre) */}
      <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 sm:p-10 shadow-sm">
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-[#6366F1]/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[#8B5CF6]/5 blur-3xl" />
        
        <div className="relative z-10">
          <span className="inline-block rounded-full bg-[#6366F1]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#6366F1] mb-4">
            Programme Partenaire MakeItAds
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight mb-4 text-[#111827]">
            Faites grandir votre réseau.<br />
            <span className="text-[#6366F1]">Gagnez grâce à vos recommandations.</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mb-6 leading-relaxed">
            Recommandez MakeItAds aux entrepreneurs. Chaque souscription payante éligible générée via votre lien vous rapporte une commission récurrente de 20 %.
          </p>
          
          {/* ✅ Bouton unifié (Devenir partenaire = Soumettre candidature) */}
          <a 
            href={mailtoLink} 
            className="inline-flex items-center gap-2 rounded-full bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5558E6] transition-colors shadow-sm shadow-[#6366F1]/20"
          >
            <Mail className="h-4 w-4" />
            Soumettre ma candidature
          </a>
        </div>
      </div>

      {/* 2. ÉCRAN DE VISUALISATION DES GAINS (Dashboard Partenaire) */}
      {partnerStatus === 'approved' && referralCode && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-[#6366F1]" />
            <h2 className="text-lg font-bold text-[#111827]">Suivi de vos revenus en temps réel</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Filleuls inscrits', value: stats.totalReferees, icon: Users, color: 'text-gray-600' },
              { label: 'Commissions en attente', value: `${stats.pending.toLocaleString('fr-FR')} FCFA`, icon: TrendingUp, color: 'text-amber-600' },
              { label: 'Disponible au versement', value: `${stats.available.toLocaleString('fr-FR')} FCFA`, icon: ShieldCheck, color: 'text-emerald-600' },
              { label: 'Total déjà payé', value: `${stats.paid.toLocaleString('fr-FR')} FCFA`, icon: Check, color: 'text-[#6366F1]' },
            ].map((stat, i) => (
              <div key={i} className="rounded-xl border border-gray-100 bg-[#F8FAFC] p-4">
                <stat.icon className={`h-5 w-5 mb-2 ${stat.color}`} />
                <p className="text-xl sm:text-2xl font-bold text-[#111827]">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Zone du lien unique */}
          <div className="mt-6 p-4 rounded-xl bg-[#EEF2FF] border border-[#6366F1]/20">
            <p className="text-xs font-semibold text-[#6366F1] mb-2 flex items-center gap-1.5">
              <LinkIcon className="h-3.5 w-3.5" />
              Votre lien de parrainage unique
            </p>
            <div className="flex items-center gap-2 bg-white rounded-lg border border-[#6366F1]/20 px-3 py-2.5">
              <span className="text-xs sm:text-sm font-mono text-gray-700 truncate flex-1">{referralLink}</span>
              <button 
                onClick={handleCopy} 
                className="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-[#6366F1] hover:text-[#5558E6] transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copié !' : 'Copier'}
              </button>
            </div>
            <p className="text-[10px] text-gray-500 mt-2">
              Partagez ce lien. Lorsqu'un filleul s'inscrit et souscrit à un plan payant, le système le reconnaîtra automatiquement et créditera votre compte.
            </p>
          </div>
        </div>
      )}

      {/* 3. SIMULATEUR DE REVENUS (Thème Clair) */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#111827] mb-2">Simulez votre potentiel de revenus</h2>
          <p className="text-sm text-gray-600">Ajustez le nombre de clients et découvrez le montant de vos commissions potentielles.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Nombre de clients payants</span>
                <span className="text-lg font-bold text-[#6366F1]">{clients}</span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                step="1"
                value={clients}
                onChange={(e) => setClients(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#6366F1]"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>0</span>
                <span>250</span>
                <span>500</span>
              </div>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-700 block mb-3">Formule recommandée</span>
              <div className="grid grid-cols-3 gap-2">
                {(['pro', 'premium', 'elite'] as const).map((plan) => (
                  <button
                    key={plan}
                    onClick={() => setSelectedPlan(plan)}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                      selectedPlan === plan
                        ? 'border-[#6366F1] bg-[#6366F1]/5 text-[#6366F1]'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {plan === 'pro' ? 'Pro' : plan === 'premium' ? 'Premium' : 'Élite'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FAFC] border border-gray-200 p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-sm text-gray-600">Tarif annuel</span>
                <span className="font-semibold text-[#111827]">{PLAN_PRICES[selectedPlan].toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-sm text-gray-600">Taux de commission</span>
                <span className="font-semibold text-[#6366F1]">20 %</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-sm text-gray-600">Commission / client</span>
                <span className="font-semibold text-[#111827]">{commissionPerClient.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-base font-medium text-[#111827]">Total estimé</span>
                <span className="text-2xl font-bold text-[#6366F1]">{totalEstimated.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>
            <p className="text-[10px] text-gray-500 mt-4 leading-relaxed">
              * Simulation indicative. Vos commissions se renouvellent chaque année lorsque vos filleuls reconduisent leur abonnement et que leur paiement est confirmé.
            </p>
          </div>
        </div>
      </div>

      {/* 4. À QUI S'ADRESSE LE PROGRAMME ? (Nouvelle section) */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
        <h2 className="text-xl font-bold text-[#111827] mb-6 text-center">À qui s'adresse le programme partenaire ?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Créateurs de contenu", desc: "Vous avez une audience engagée sur les réseaux sociaux ou un blog." },
            { title: "Consultants Marketing", desc: "Vous accompagnez des entreprises et cherchez à leur offrir un outil concret." },
            { title: "Entrepreneurs", desc: "Vous connaissez d'autres chefs d'entreprise qui luttent avec leur acquisition client." },
            { title: "Formateurs & Communautés", desc: "Vous animez des groupes d'entrepreneurs et souhaitez leur apporter de la valeur." }
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#F8FAFC] border border-gray-100 hover:border-[#6366F1]/30 transition-colors">
              <h3 className="text-sm font-bold text-[#111827] mb-2">{item.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-gray-500 mt-6 max-w-2xl mx-auto">
          Aucun besoin d'être une agence ou un expert technique pour candidater. Ce qui compte, c'est votre capacité à recommander MakeItAds de manière pertinente et transparente.
        </p>
      </div>

      {/* 5. FAQ */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-[#111827] mb-4">Questions fréquentes</h3>
        <div className="space-y-3">
          {faqData.map((faq, index) => (
            <div key={index} className="rounded-xl border border-gray-100 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50/50 transition-colors"
              >
                <span className="text-sm font-semibold text-[#111827] pr-4">{faq.q}</span>
                <motion.div animate={{ rotate: openFaq === index ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === index && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                    <div className="px-4 pb-4">
                      <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* 6. CTA FINAL (Unifié avec le haut de page) */}
      <div className="rounded-2xl bg-[#EEF2FF] border border-[#6366F1]/20 p-8 text-center">
        <h3 className="text-xl font-bold text-[#111827] mb-2">Votre réseau peut devenir une opportunité.</h3>
        <p className="text-sm text-gray-600 mb-6 max-w-lg mx-auto">
          Faites découvrir MakeItAds aux entrepreneurs qui en ont besoin. Rejoignez notre programme partenaire dès aujourd'hui.
        </p>
        <a 
          href={mailtoLink}
          className="inline-flex items-center gap-2 rounded-full bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5558E6] transition-colors shadow-sm shadow-[#6366F1]/20"
        >
          <Mail className="h-4 w-4" />
          Soumettre ma candidature
        </a>
      </div>
    </div>
  );
}