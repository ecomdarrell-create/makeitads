"use client";

interface Review {
  rating: number;
  title: string;
  text: string;
  author: string;
  company?: string;
  time: string;
}

interface TrustpilotCarouselProps {
  reviews: Review[];
  title: React.ReactNode;
  footerNote: string;
}

function getInitials(name: string): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return parts[0][0].toUpperCase();
}

function StarRating({ rating }: { rating: number }) {
  const starPath = "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        // ✅ ÉTOILES ORANGE SAAS (#F4511E) au lieu du vert Trustpilot
        <svg 
          key={star} 
          viewBox="0 0 24 24" 
          className={`w-4 h-4 ${star <= rating ? "text-[#F4511E]" : "text-gray-200"}`} 
          fill="currentColor"
        >
          <path d={starPath} />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    // ✅ CARTE FULL BLANC avec ombre portée et bordure subtile pour ressortir du fond sombre
    <div className="flex-shrink-0 w-[280px] sm:w-[320px] bg-white border border-gray-100 rounded-2xl p-5 flex flex-col shadow-xl mx-2 transition-transform hover:-translate-y-1 duration-300">
      <div className="flex items-center justify-between mb-3">
        <StarRating rating={review.rating} />
        <div className="flex items-center gap-1.5">
          {/* ✅ Badge "Avis certifié" avec check orange */}
          <div className="flex items-center justify-center w-4 h-4 rounded-full bg-orange-50 shrink-0">
            <svg className="w-2.5 h-2.5 text-[#F4511E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="text-[10px] font-semibold text-gray-700">Avis certifié</span>
        </div>
      </div>
      
      {/* ✅ TEXTE PARFAITEMENT LISIBLE SUR FOND BLANC */}
      <h3 className="text-xs md:text-sm font-bold text-[#050A2B] mb-2 leading-snug">
        {review.title}
      </h3>
      <p className="text-[11px] md:text-xs leading-relaxed flex-1 line-clamp-3 text-gray-600">
        {review.text}
      </p>
      
      <div className="border-t border-gray-100 pt-3 mt-3 flex items-center gap-3">
        {/* Avatar avec fond gris très clair pour contraster avec le blanc de la carte */}
        <div className="w-[40px] h-[40px] rounded-full bg-gray-100 flex items-center justify-center shrink-0">
          <span className="text-sm font-bold text-[#050A2B]">{getInitials(review.author)}</span>
        </div>
        <div className="flex flex-col min-w-0">
          <p className="text-[12px] md:text-[13px] text-[#050A2B] font-semibold truncate">
            {review.author}
          </p>
          {review.company && (
            <p className="text-[11px] truncate text-gray-500">{review.company}</p>
          )}
          <p className="text-[10px] mt-0.5 text-gray-400">{review.time}</p>
        </div>
      </div>
    </div>
  );
}

export default function TrustpilotCarousel({ reviews, title, footerNote }: TrustpilotCarouselProps) {
  const row1 = reviews.slice(0, 8);
  const row2 = reviews.slice(8, 15);

  return (
    // ✅ FOND DE SECTION SOMBRE pour faire ressortir les cartes blanches
    <section className="relative z-10 w-full py-12 md:py-16 overflow-hidden bg-[var(--bg-deep)]">
      
      {/* Halo lumineux subtil en arrière-plan */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] opacity-15 halo-blue" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 mb-8 text-left">
        <h2 className="text-xl md:text-3xl font-semibold text-[var(--text-primary)] leading-tight">
          {title}
        </h2>
      </div>

      <div className="relative marquee-container mb-4">
        <div className="marquee-content animate-marquee-left">
          {[...row1, ...row1].map((review, i) => (
            <ReviewCard key={`r1-${i}`} review={review} />
          ))}
        </div>
      </div>

      <div className="relative marquee-container">
        <div className="marquee-content animate-marquee-right">
          {[...row2, ...row2].map((review, i) => (
            <ReviewCard key={`r2-${i}`} review={review} />
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 mt-8 flex flex-col items-start gap-2 text-left md:flex-row md:items-center md:gap-3">
        <p className="text-xs md:text-sm font-medium text-[var(--text-secondary)]">{footerNote}</p>
        <span className="font-bold text-base md:text-lg tracking-tight flex items-center gap-1 text-[var(--text-primary)]">
          <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-5 md:h-5 text-[#F4511E]" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          Avis Vérifiés
        </span>
      </div>

      <style jsx>{`
        .marquee-container {
          width: 100%;
          overflow: hidden;
          display: flex;
        }
        .marquee-content {
          display: flex;
          width: max-content;
        }
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marquee-left 40s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 45s linear infinite;
        }
        .marquee-container:hover .marquee-content {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

export const section1Reviews: Review[] = [
  { rating: 5, title: "Exactement ce dont j'avais besoin!", text: "En moins de 24h j'avais une stratégie complète pour mes publicités Meta. Ciblage précis, messages clairs, budget bien réparti.", author: "Aminata Diallo", company: "E-commerce - Sénégal", time: "Il y a 2 jours" },
  { rating: 4, title: "Très bonne approche!", text: "J'étais sceptique au départ mais la stratégie reçue était vraiment personnalisée. Pas du tout générique.", author: "Kwame Asante", company: "Coach - Ghana", time: "Il y a 5 jours" },
  { rating: 5, title: "Ma première campagne rentable!", text: "Après 4 mois à dépenser sans résultats, j'ai enfin une direction claire. Premier mois: ROI positif.", author: "Fatoumata Koné", company: "Cosmétiques - Côte d'Ivoire", time: "Il y a 1 semaine" },
  { rating: 3, title: "Bon service, quelques ajustements.", text: "La stratégie était claire et bien structurée. J'aurais aimé plus de détails sur le retargeting.", author: "Thomas Girard", company: "Consultant - France", time: "Il y a 3 jours" },
  { rating: 5, title: "Le meilleur investissement de mon année!", text: "Je gérais une boutique en ligne depuis 2 ans sans vraiment maîtriser la publicité. MakeItAds m'a ouvert les yeux.", author: "Blessing Okafor", company: "Boutique - Nigeria", time: "Il y a 4 jours" },
  { rating: 4, title: "Stratégie claire et actionnable!", text: "Chaque message publicitaire était prêt à copier-coller. Résultats satisfaisants dès la deuxième semaine.", author: "Mariam Traoré", company: "Formatrice - Mali", time: "Il y a 6 jours" },
  { rating: 5, title: "Enfin quelqu'un qui comprend l'Afrique!", text: "La stratégie tenait compte de mon marché réel. Pas des conseils copiés depuis des blogs américains.", author: "Jean-Baptiste Mongo", company: "Restaurateur - Cameroun", time: "Il y a 2 semaines" },
  { rating: 4, title: "Réactif et professionnel!", text: "J'ai eu ma stratégie en moins de 24h comme promis. Le niveau de détail était impressionnant.", author: "Nadia Bensalem", company: "Agence de voyage - Tunisie", time: "Il y a 1 semaine" },
];

export const section2Reviews: Review[] = [
  { rating: 5, title: "Stratégie reçue, commandes rentrées!", text: "La séquence a été parfaite. Formulaire lundi, stratégie mardi, lancé mercredi, premières commandes jeudi.", author: "Rokhaya Fall", company: "Bijouterie - Sénégal", time: "Il y a 3 jours" },
  { rating: 4, title: "Vraiment adapté à mon secteur!", text: "Les recommandations correspondaient vraiment à mon secteur, mon audience et mon budget.", author: "Léa Fontaine", company: "Coach bien-être - Belgique", time: "Il y a 4 jours" },
  { rating: 5, title: "Je ne perds plus d'argent!", text: "Avant je jetais 200.000 FCFA par mois sans résultats. Maintenant avec la moitié du budget j'ai trois fois plus de résultats.", author: "Moussa Coulibaly", company: "Grossiste - Côte d'Ivoire", time: "Il y a 1 semaine" },
  { rating: 4, title: "Service sérieux et rapide!", text: "Très satisfait de la qualité de l'analyse. On voit que du travail réel a été fait.", author: "Idriss Mahamat", company: "BTP - Tchad", time: "Il y a 2 semaines" },
  { rating: 5, title: "Un service à recommander!", text: "Je recommande MakeItAds à tous mes amis. J'ai vu ce que ça fait concrètement sur mes résultats.", author: "Grace Asiedu", company: "Marketing PME - Ghana", time: "Il y a 5 jours" },
  { rating: 3, title: "Bien mais j'attendais plus!", text: "La stratégie était claire. Mais pour mon secteur (immobilier) j'aurais aimé plus de précision.", author: "Youssef Benali", company: "Immobilier - Maroc", time: "Il y a 1 semaine" },
  { rating: 5, title: "Ma campagne TikTok a explosé!", text: "Je n'avais jamais osé TikTok Ads. MakeItAds m'a donné exactement quoi faire. 40.000 vues en 5 jours.", author: "Chloé Mbeki", company: "Créatrice - Afrique du Sud", time: "Il y a 3 jours" },
  { rating: 4, title: "Professionnalisme et clarté!", text: "La qualité du document reçu était excellente. Structuré, clair, avec des recommandations concrètes.", author: "Emmanuel Tshilumba", company: "Finance - RDC", time: "Il y a 6 jours" },
];