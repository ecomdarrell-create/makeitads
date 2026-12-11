"use client";

import Image from "next/image";

const entrepreneurs = [
  { image: "/images/entrepreneurs/aminata-d.jpg" },
  { image: "/images/entrepreneurs/kwame-a.jpg" },
  { image: "/images/entrepreneurs/fatoumata-k.jpg" },
  { image: "/images/entrepreneurs/jean-baptiste-m.jpg" },
  { image: "/images/entrepreneurs/blessing-o.jpg" },
  { image: "/images/entrepreneurs/mariam-t.jpg" },
  { image: "/images/entrepreneurs/awa-s.jpg" },
  { image: "/images/entrepreneurs/samuel-m.jpg" },
  { image: "/images/entrepreneurs/rokhaya-f.jpg" },
  { image: "/images/entrepreneurs/moussa-c.jpg" },
];

const duplicatedEntrepreneurs = [...entrepreneurs, ...entrepreneurs, ...entrepreneurs];

export default function EntrepreneursCarousel() {
  return (
    // ✅ FOND SOMBRE avec halo lumineux subtil pour la profondeur
    <section className="relative z-10 py-12 md:py-20 overflow-hidden bg-[var(--bg-deep)]">
      <div className="pointer-events-none absolute top-0 right-0 h-[400px] w-[400px] rounded-full blur-[100px] opacity-15 halo-orange" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* ✅ TITRE : Blanc avec accent Orange */}
        <h2 className="text-xl md:text-3xl font-semibold tracking-tight text-left mb-3 md:mb-5 leading-tight text-[var(--text-primary)]">
          <span className="text-[var(--accent-primary)]">Validé</span> par nos entrepreneurs
        </h2>

        {/* ✅ PARAGRAPHE : Gris bleuté clair pour une lisibilité parfaite sur fond sombre */}
        <div className="max-w-[800px] mb-8 md:mb-12">
          <p className="text-xs md:text-sm leading-relaxed text-left text-[var(--text-secondary)]">
            MakeItAds est la référence en stratégie publicitaire pour entrepreneurs africains. Confirmé par des centaines d&apos;entrepreneurs à travers toute l&apos;Afrique francophone : Cameroun, Côte d&apos;Ivoire, Sénégal, Mali, RDC, Burkina Faso, Togo et bien d&apos;autres. On ne te promet pas de faire exploser ton business du jour au lendemain, mais on te garantit une stratégie claire et immédiatement actionnable. Découvre les témoignages de notre communauté.
          </p>
        </div>

        {/* ✅ CARROUSEL : Conteneurs d'images avec bordure subtile pour ressortir du fond */}
        <div className="relative w-full overflow-hidden group">
          <div className="flex gap-2.5 md:gap-4 animate-[scroll-entrepreneurs_35s_linear_infinite] group-hover:[animation-play-state:paused] w-max">
            {duplicatedEntrepreneurs.map((entrepreneur, index) => (
              <div 
                key={index} 
                // ✅ CHANGEMENT : Remplacement du dégradé sombre par une carte de surface avec bordure blanche subtile
                className="flex-shrink-0 w-[140px] md:w-[200px] h-[187px] md:h-[267px] rounded-2xl overflow-hidden border border-white/10 bg-[var(--surface-card)] relative transition-transform duration-300 hover:scale-[1.02]"
              >
                <Image
                  src={entrepreneur.image}
                  alt="Entrepreneur MakeItAds"
                  fill
                  sizes="(max-width: 768px) 140px, 200px"
                  className="object-cover object-top"
                  unoptimized
                />
              </div>
            ))}
          </div>
          <style jsx>{`
            @keyframes scroll-entrepreneurs {
              0% { transform: translateX(0); }
              100% { transform: translateX(calc(-100% / 3)); }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}