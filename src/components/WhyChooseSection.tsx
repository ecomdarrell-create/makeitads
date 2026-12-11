"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, Check } from "lucide-react";

const values = [
  {
    num: 1,
    title: "Analyser avant tout",
    desc: "Chaque stratégie commence par une analyse complète de votre business, votre marché et vos concurrents. Pas de générique. Jamais.",
  },
  {
    num: 2,
    title: "Cibler avec précision",
    desc: "Nous identifions exactement qui est votre client idéal, où il se trouve, ce qui le motive et ce qui le retient d'acheter.",
  },
  {
    num: 3,
    title: "Messages qui convertissent",
    desc: "Des copies publicitaires prêtes à copier-coller, testées sur votre secteur spécifique, adaptées à votre audience réelle.",
  },
  {
    num: 4,
    title: "Maximiser chaque franc",
    desc: "Allocation budgétaire intelligente, KPIs clairs, erreurs à éviter. Chaque franc compte et nous le traitons comme tel.",
  },
];

export default function WhyChooseSection() {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  const gridOrder = [values[0], values[1], values[3], values[2]];

  return (
    // ✅ 1. FOND DE SECTION : Bleu nuit très profond (#050A2B)
    <section id="fonctionnalites" className="relative z-10 py-12 md:py-20 bg-[var(--bg-deep)] overflow-hidden">
      
      {/* Halo lumineux subtil en arrière-plan pour l'effet premium */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full blur-[100px] opacity-20 halo-violet" aria-hidden="true" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* ✅ 2. TITRES DE SECTION : Blanc et Gris clair pour ressortir sur le fond sombre */}
        <div className="text-center mb-8 md:mb-12 max-w-3xl mx-auto">
          <h2 className="text-xl md:text-3xl font-semibold text-[var(--text-primary)] mb-2 md:mb-3 leading-tight">
            Pourquoi choisir <span className="text-[var(--accent-primary)]">MakeItAds</span> ?
          </h2>
          <p className="text-xs md:text-sm leading-relaxed text-[var(--text-secondary)]">
            Depuis le premier jour, notre engagement n&apos;a jamais changé :
            donner à chaque entrepreneur africain une stratégie publicitaire
            claire, précise et immédiatement actionnable.
          </p>
        </div>

        <div className="relative grid grid-cols-2 gap-2.5 md:gap-6 max-w-[600px] md:max-w-4xl mx-auto">
          {gridOrder.map((val, i) => (
            <motion.div
              key={val.num}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              // ✅ 3. CARTES : Blanc pur (bg-white), avec une ombre portée pour les détacher du fond sombre
              className="relative bg-white rounded-[var(--radius-lg)] p-3.5 md:p-7 shadow-xl z-10 flex flex-col border border-gray-100 transition-transform hover:-translate-y-1 duration-300"
            >
              {/* ✅ 4. NUMÉRO : Fond Orange pour le contraste sur la carte blanche */}
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-white font-extrabold text-xs md:text-lg mb-2.5 md:mb-4 shadow-md shadow-orange-500/20">
                {val.num}
              </div>
              
              {/* ✅ 5. TEXTE DANS LA CARTE : Noir profond et Gris foncé pour une lisibilité parfaite sur le blanc */}
              <h3 className="text-[12px] md:text-base font-bold text-[#050A2B] mb-1.5 md:mb-3 leading-tight">
                {val.title}
              </h3>
              <p className="text-[10px] md:text-xs leading-relaxed text-gray-600">
                {val.desc}
              </p>
            </motion.div>
          ))}

          {/* Flèches décoratives adaptées au thème */}
          <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[25%] z-20 hidden md:flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[var(--surface-secondary)] shadow-sm text-[var(--accent-primary)]">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
          <span aria-hidden="true" className="pointer-events-none absolute right-[25%] top-1/2 z-20 hidden md:flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[var(--surface-secondary)] shadow-sm text-[var(--accent-primary)]">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-[25%] left-1/2 z-20 hidden md:flex h-6 w-6 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[var(--surface-secondary)] shadow-sm text-[var(--accent-primary)]">
            <ArrowLeft className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="flex justify-center mt-10 md:mt-16 px-4">
          {/* ✅ 6. BOUTON D'ACTION : Orange vif, bien visible */}
          <button
            onClick={scrollToPricing}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] text-white font-bold text-xs md:text-sm px-6 md:px-10 py-3 md:py-3.5 shadow-lg shadow-orange-500/20 transition-all hover:scale-[1.02] hover:bg-[var(--accent-secondary)]"
          >
            Voir nos offres et choisir mon plan
            <Check className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}