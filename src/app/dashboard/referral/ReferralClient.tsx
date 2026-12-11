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
      {/* 1. HERO CLAIR */}
      <div className="relative overflow-hidden rounded-[var(--ml-radius-lg)] border p-6 sm:p-10 shadow-sm" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}>
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full blur-3xl opacity-40" style={{ backgroundColor: "var(--ml-blue-soft)" }} />
        <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full blur-3xl opacity-30" style={{ backgroundColor: "var(--ml-orange-tint)" }} />
        
        <div className="relative z-10">
          <span className="inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-4" style={{ backgroundColor: "var(--ml-orange-tint)", color: "var(--ml-orange-btn)" }}>
            Programme Partenaire MakeItAds
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight mb-4" style={{ color: "var(--ml-navy)" }}>
            Faites grandir votre réseau.<br />
            <span style={{ color: "var(--ml-orange)" }}>Gagnez grâce à vos recommandations.</span>
          </h1>
          <p className="text-sm sm:text-base max-w-2xl mb-6 leading-relaxed" style={{ color: "var(--ml-navy-60)" }}>
            Recommandez MakeItAds aux entrepreneurs. Chaque souscription payante éligible générée via votre lien vous rapporte une commission récurrente de 20 %.
          </p>
          
          <a 
            href={mailtoLink} 
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-all hover:scale-[1.02] shadow-md"
            style={{ 
              backgroundColor: "var(--ml-orange-btn)",
              boxShadow: "0 4px 12px rgba(217,58,16,0.3)"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#b8300d")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-orange-btn)")}
          >
            <Mail className="h-4 w-4" />
            Soumettre ma candidature
          </a>
        </div>
      </div>

      {/* 2. ÉCRAN DE VISUALISATION DES GAINS (Dashboard Partenaire) */}
      {partnerStatus === 'approved' && referralCode && (
        <div className="rounded-[var(--ml-radius-lg)] border p-6 shadow-sm" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}>
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5" style={{ color: "var(--ml-orange)" }} />
            <h2 className="text-lg font-bold" style={{ color: "var(--ml-navy)" }}>Suivi de vos revenus en temps réel</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Filleuls inscrits', value: stats.totalReferees, icon: Users, color: 'var(--ml-navy)' },
              { label: 'Commissions en attente', value: `${stats.pending.toLocaleString('fr-FR')} FCFA`, icon: TrendingUp, color: 'var(--ml-orange)' },
              { label: 'Disponible au versement', value: `${stats.available.toLocaleString('fr-FR')} FCFA`, icon: ShieldCheck, color: '#10B981' }, // Vert universel pour l'argent disponible
              { label: 'Total déjà payé', value: `${stats.paid.toLocaleString('fr-FR')} FCFA`, icon: Check, color: 'var(--ml-navy)' },
            ].map((stat, i) => (
              <div key={i} className="rounded-[var(--ml-radius-md)] border p-4" style={{ backgroundColor: "var(--ml-bg)", borderColor: "var(--ml-border)" }}>
                <stat.icon className="h-5 w-5 mb-2" style={{ color: stat.color as any }} />
                <p className="text-xl sm:text-2xl font-bold" style={{ color: "var(--ml-navy)" }}>{stat.value}</p>
                <p className="text-xs mt-1" style={{ color: "var(--ml-navy-60)" }}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Zone du lien unique */}
          <div className="mt-6 p-4 rounded-[var(--ml-radius-md)] border" style={{ backgroundColor: "var(--ml-orange-tint)", borderColor: "var(--ml-orange)" }}>
            <p className="text-xs font-semibold mb-2 flex items-center gap-1.5" style={{ color: "var(--ml-orange-btn)" }}>
              <LinkIcon className="h-3.5 w-3.5" />
              Votre lien de parrainage unique
            </p>
            <div className="flex items-center gap-2 rounded-lg border px-3 py-2.5" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}>
              <span className="text-xs sm:text-sm font-mono truncate flex-1" style={{ color: "var(--ml-navy)" }}>{referralLink}</span>
              <button 
                onClick={handleCopy} 
                className="shrink-0 flex items-center gap-1.5 text-xs font-semibold transition-colors"
                style={{ color: "var(--ml-orange-btn)" }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copié !' : 'Copier'}
              </button>
            </div>
            <p className="text-[10px] mt-2" style={{ color: "var(--ml-navy-60)" }}>
              Partagez ce lien. Lorsqu'un filleul s'inscrit et souscrit à un plan payant, le système le reconnaîtra automatiquement et créditera votre compte.
            </p>
          </div>
        </div>
      )}

      {/* 3. SIMULATEUR DE REVENUS */}
      <div className="rounded-[var(--ml-radius-lg)] border p-6 sm:p-8 shadow-sm" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2" style={{ color: "var(--ml-navy)" }}>Simulez votre potentiel de revenus</h2>
          <p className="text-sm" style={{ color: "var(--ml-navy-60)" }}>Ajustez le nombre de clients et découvrez le montant de vos commissions potentielles.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium" style={{ color: "var(--ml-navy)" }}>Nombre de clients payants</span>
                <span className="text-lg font-bold" style={{ color: "var(--ml-orange)" }}>{clients}</span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                step="1"
                value={clients}
                onChange={(e) => setClients(parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                style={{ backgroundColor: "var(--ml-border)", accentColor: "var(--ml-orange-btn)" }}
              />
              <div className="flex justify-between text-[10px] mt-1" style={{ color: "var(--ml-navy-60)" }}>
                <span>0</span>
                <span>250</span>
                <span>500</span>
              </div>
            </div>

            <div>
              <span className="text-sm font-medium block mb-3" style={{ color: "var(--ml-navy)" }}>Formule recommandée</span>
              <div className="grid grid-cols-3 gap-2">
                {(['pro', 'premium', 'elite'] as const).map((plan) => (
                  <button
                    key={plan}
                    onClick={() => setSelectedPlan(plan)}
                    className="py-2.5 px-3 rounded-[var(--ml-radius-sm)] text-xs sm:text-sm font-semibold border transition-all"
                    style={selectedPlan === plan ? {
                      borderColor: "var(--ml-orange)",
                      backgroundColor: "var(--ml-orange-tint)",
                      color: "var(--ml-orange-btn)"
                    } : {
                      borderColor: "var(--ml-border)",
                      color: "var(--ml-navy-60)"
                    }}
                    onMouseEnter={(e) => {
                      if (selectedPlan !== plan) e.currentTarget.style.borderColor = "var(--ml-navy)";
                    }}
                    onMouseLeave={(e) => {
                      if (selectedPlan !== plan) e.currentTarget.style.borderColor = "var(--ml-border)";
                    }}
                  >
                    {plan === 'pro' ? 'Pro' : plan === 'premium' ? 'Premium' : 'Élite'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[var(--ml-radius-md)] border p-6" style={{ backgroundColor: "var(--ml-bg)", borderColor: "var(--ml-border)" }}>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b" style={{ borderColor: "var(--ml-border)" }}>
                <span className="text-sm" style={{ color: "var(--ml-navy-60)" }}>Tarif annuel</span>
                <span className="font-semibold" style={{ color: "var(--ml-navy)" }}>{PLAN_PRICES[selectedPlan].toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b" style={{ borderColor: "var(--ml-border)" }}>
                <span className="text-sm" style={{ color: "var(--ml-navy-60)" }}>Taux de commission</span>
                <span className="font-semibold" style={{ color: "var(--ml-orange)" }}>20 %</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b" style={{ borderColor: "var(--ml-border)" }}>
                <span className="text-sm" style={{ color: "var(--ml-navy-60)" }}>Commission / client</span>
                <span className="font-semibold" style={{ color: "var(--ml-navy)" }}>{commissionPerClient.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-base font-medium" style={{ color: "var(--ml-navy)" }}>Total estimé</span>
                <span className="text-2xl font-bold" style={{ color: "var(--ml-orange-btn)" }}>{totalEstimated.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>
            <p className="text-[10px] mt-4 leading-relaxed" style={{ color: "var(--ml-navy-60)" }}>
              * Simulation indicative. Vos commissions se renouvellent chaque année lorsque vos filleuls reconduisent leur abonnement et que leur paiement est confirmé.
            </p>
          </div>
        </div>
      </div>

      {/* 4. À QUI S'ADRESSE LE PROGRAMME ? */}
      <div className="rounded-[var(--ml-radius-lg)] border p-6 sm:p-8 shadow-sm" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}>
        <h2 className="text-xl font-bold mb-6 text-center" style={{ color: "var(--ml-navy)" }}>À qui s'adresse le programme partenaire ?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Créateurs de contenu", desc: "Vous avez une audience engagée sur les réseaux sociaux ou un blog." },
            { title: "Consultants Marketing", desc: "Vous accompagnez des entreprises et cherchez à leur offrir un outil concret." },
            { title: "Entrepreneurs", desc: "Vous connaissez d'autres chefs d'entreprise qui luttent avec leur acquisition client." },
            { title: "Formateurs & Communautés", desc: "Vous animez des groupes d'entrepreneurs et souhaitez leur apporter de la valeur." }
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-[var(--ml-radius-md)] border transition-colors" style={{ backgroundColor: "var(--ml-bg)", borderColor: "var(--ml-border)" }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--ml-navy)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--ml-border)")}
            >
              <h3 className="text-sm font-bold mb-2" style={{ color: "var(--ml-navy)" }}>{item.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ml-navy-60)" }}>{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm mt-6 max-w-2xl mx-auto" style={{ color: "var(--ml-navy-60)" }}>
          Aucun besoin d'être une agence ou un expert technique pour candidater. Ce qui compte, c'est votre capacité à recommander MakeItAds de manière pertinente et transparente.
        </p>
      </div>

      {/* 5. FAQ */}
      <div className="rounded-[var(--ml-radius-lg)] border p-6 shadow-sm" style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}>
        <h3 className="text-lg font-bold mb-4" style={{ color: "var(--ml-navy)" }}>Questions fréquentes</h3>
        <div className="space-y-3">
          {faqData.map((faq, index) => (
            <div key={index} className="rounded-[var(--ml-radius-md)] border overflow-hidden" style={{ borderColor: "var(--ml-border)" }}>
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left transition-colors"
                style={{ backgroundColor: "var(--ml-bg)" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-surface)")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-bg)")}
              >
                <span className="text-sm font-semibold pr-4" style={{ color: "var(--ml-navy)" }}>{faq.q}</span>
                <motion.div animate={{ rotate: openFaq === index ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown className="h-4 w-4 shrink-0" style={{ color: "var(--ml-orange)" }} />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === index && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                    <div className="px-4 pb-4" style={{ backgroundColor: "var(--ml-surface)" }}>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--ml-navy-60)" }}>{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* 6. CTA FINAL (Section sombre pour cohérence avec la landing page) */}
      <div className="rounded-[var(--ml-radius-lg)] border p-8 text-center" style={{ backgroundColor: "var(--ml-navy-deep)", borderColor: "var(--ml-navy-deep)" }}>
        <h3 className="text-xl font-bold mb-2 text-white">Votre réseau peut devenir une opportunité.</h3>
        <p className="text-sm mb-6 max-w-lg mx-auto" style={{ color: "var(--ml-on-dark-muted)" }}>
          Faites découvrir MakeItAds aux entrepreneurs qui en ont besoin. Rejoignez notre programme partenaire dès aujourd'hui.
        </p>
        <a 
          href={mailtoLink}
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-all hover:scale-[1.02] shadow-md"
          style={{ 
            backgroundColor: "var(--ml-orange-btn)",
            boxShadow: "0 4px 12px rgba(217,58,16,0.4)"
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#b8300d")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-orange-btn)")}
        >
          <Mail className="h-4 w-4" />
          Soumettre ma candidature
        </a>
      </div>
    </div>
  );
}