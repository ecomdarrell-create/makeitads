'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Brain, Users, Target, Globe, MessageSquare, Search, 
  ArrowRight, Sparkles, FileText, CheckCircle2
} from 'lucide-react';
import MiaProcessInteractive from './MiaProcessInteractive';

const capabilities = [
  { icon: Brain, title: "Analyse du marché", desc: "Étude approfondie de votre secteur et de vos concurrents directs pour identifier les leviers de croissance." },
  { icon: Users, title: "Segmentation de l'audience", desc: "Identification précise de votre client idéal, de ses motivations et de ses freins à l'achat." },
  { icon: Target, title: "Structuration de l'offre", desc: "Positionnement clair de votre produit ou service pour qu'il se démarque immédiatement." },
  { icon: Globe, title: "Stratégies Multi-plateformes", desc: "Plans d'action concrets pour Meta Ads, TikTok Ads et Google Ads, adaptés à vos objectifs." },
  { icon: MessageSquare, title: "Création de contenus", desc: "Recommandations de textes publicitaires (copies) et d'angles créatifs prêts à être utilisés." },
  { icon: Search, title: "Analyse SWOT", desc: "Identification claire de vos forces, faiblesses et opportunités concurrentielles (selon votre forfait)." },
];

const outputs = [
  "Analyse détaillée de l'activité",
  "Recommandations de ciblage précis",
  "Suggestions géographiques optimisées",
  "Positionnement publicitaire clair",
  "Variantes de textes publicitaires",
  "Recommandations créatives (visuels)",
  "Analyse concurrentielle (selon forfait)",
  "Calendrier de campagnes (selon forfait)",
];

export default function DiscoverMiaSection() {
  return (
    <section id="decouvrir-mia" className="relative z-10 py-16 md:py-24 bg-white overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* BLOC A : PRÉSENTATION DE MIA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center mb-16 md:mb-24">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-left">
            <h2 className="text-2xl md:text-4xl font-bold text-[#191936] leading-tight mb-3">
              Découvrez <span className="text-[#6366F1]">MIA</span>
            </h2>
            <h3 className="text-base md:text-xl font-semibold text-[#475569] mb-4">
              Votre intelligence marketing. Votre avantage stratégique.
            </h3>
            <p className="text-sm md:text-base text-[#64748B] leading-relaxed mb-6">
              MIA est l'assistante intelligente intégrée à MakeItAds. Elle accompagne les entrepreneurs dans l'analyse de leur activité, la compréhension de leur marché et la préparation de stratégies publicitaires structurées, adaptées à leurs objectifs réels et au contexte local.
            </p>
            <Link href="/dashboard/generate" className="inline-flex items-center gap-2 rounded-full bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#6366F1]/25 transition-all hover:bg-[#5558e6] hover:scale-[1.02]">
              Tester MIA <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.8 }} 
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] md:max-w-[450px]">
              <Image 
                src="/images/mia-avatar.png" 
                alt="MIA, assistante marketing MakeItAds" 
                width={500} 
                height={500} 
                className="w-full h-auto object-contain drop-shadow-2xl animate-fade-in-up"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 65%, rgba(0,0,0,0.6) 80%, rgba(0,0,0,0.2) 90%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 0%, black 65%, rgba(0,0,0,0.6) 80%, rgba(0,0,0,0.2) 90%, transparent 100%)'
                }}
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* BLOC B : LES 6 CAPACITÉS DE MIA */}
        <div className="mb-16 md:mb-24">
          <div className="text-left mb-8 md:mb-12">
            <h3 className="text-xl md:text-3xl font-bold text-[#191936] mb-3">Ce que <span className="text-[#6366F1]">MIA</span> sait faire</h3>
            <p className="text-sm md:text-base text-[#64748B] max-w-2xl">Une suite complète d'outils d'analyse pour transformer vos idées en plan d'action.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
            {capabilities.map((cap, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 md:p-6 shadow-sm transition-all duration-300 hover:border-[#6366F1]/30 hover:shadow-md hover:-translate-y-1"
              >
                <h4 className="text-sm md:text-lg font-bold text-[#191936] mb-1.5 md:mb-2">{cap.title}</h4>
                <p className="text-[11px] md:text-sm text-[#64748B] leading-relaxed">{cap.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* BLOC C : COMMENT FONCTIONNE MIA ? */}
        <div className="mb-16 md:mb-24">
          <div className="text-left mb-8 md:mb-12">
            <h3 className="text-xl md:text-3xl font-bold text-[#191936] mb-3">Comment fonctionne <span className="text-[#6366F1]">MIA</span> ?</h3>
            <p className="text-sm md:text-base text-[#64748B] max-w-2xl">Un processus simple en 4 étapes pour passer de l'idée à la stratégie.</p>
          </div>
          <MiaProcessInteractive />
        </div>

        {/* BLOC D & E : CE QUE MIA PRODUIT & BÉNÉFICES */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 mb-16 md:mb-24">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl md:rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 md:p-8">
            <h3 className="text-lg md:text-xl font-bold text-[#191936] mb-5 md:mb-6">Ce que vous recevez concrètement</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {outputs.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] mt-0.5 shrink-0" />
                  <span className="text-[11px] md:text-sm font-medium text-[#334155]">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl md:rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 md:p-8 shadow-sm">
            <h3 className="text-lg md:text-xl font-bold text-[#191936] mb-5 md:mb-6">La différence MakeItAds</h3>
            <div className="space-y-3 md:space-y-4">
              {[
                { title: "Plus de clarté", desc: "Fini le brouillard. Vous savez exactement où aller et comment y parvenir." },
                { title: "Une meilleure préparation", desc: "Une stratégie structurée vaut mieux que 100 heures d'improvisation." },
                { title: "Un ciblage réfléchi", desc: "Arrêtez de parler à tout le monde. Parlez à la bonne personne, au bon moment." },
                { title: "Des décisions informées", desc: "Basez vos choix sur des données et une méthode, pas sur des intuitions." }
              ].map((benefit, i) => (
                <div key={i} className="border-l-2 border-[#8B5CF6]/30 pl-3 md:pl-4">
                  <h4 className="text-sm md:text-base font-bold text-[#191936] mb-1">{benefit.title}</h4>
                  <p className="text-[11px] md:text-sm text-[#64748B] leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}