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
        <svg key={star} viewBox="0 0 24 24" className="w-3.5 h-3.5" fill={star <= rating ? "#00B67A" : "#DCDCE6"}>
          <path d={starPath} />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[320px] bg-white border border-[#E8E8E8] rounded-2xl p-5 flex flex-col shadow-[0_2px_12px_rgba(0,0,0,0.04)] mx-2">
      <div className="flex items-center justify-between mb-3">
        <StarRating rating={review.rating} />
        <div className="flex items-center gap-1.5">
          <div className="flex items-center justify-center w-4 h-4 rounded-full bg-[#1877F2] shrink-0">
            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="text-[10px] font-semibold text-[#1877F2]">Avis certifié</span>
        </div>
      </div>
      
      <h3 className="text-xs md:text-sm font-bold text-[#1A1A1A] mb-2 leading-snug">{review.title}</h3>
      <p className="text-[11px] md:text-xs text-[#4A4A4A] leading-relaxed flex-1 line-clamp-3">{review.text}</p>
      
      <div className="border-t border-[#F0F0F0] pt-3 mt-3 flex items-center gap-3">
        <div className="w-[50px] h-[50px] rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
          <span className="text-[16px] font-bold text-[#4B5563]">{getInitials(review.author)}</span>
        </div>
        <div className="flex flex-col min-w-0">
          <p className="text-[12px] md:text-[13px] text-[#1A1A1A] font-semibold truncate">{review.author}</p>
          {review.company && (
            <p className="text-[11px] text-[#6B7280] truncate">{review.company}</p>
          )}
          <p className="text-[10px] text-[#9CA3AF] mt-0.5">{review.time}</p>
        </div>
      </div>
    </div>
  );
}

export default function TrustpilotCarousel({ reviews, title, footerNote }: TrustpilotCarouselProps) {
  const row1 = reviews.slice(0, 8);
  const row2 = reviews.slice(8, 15);

  return (
    <section className="relative z-10 w-full py-12 md:py-16 bg-[#FFFFFF] overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 mb-8 text-left">
        <h2 className="text-xl md:text-3xl font-semibold text-[#18181B] leading-tight">{title}</h2>
      </div>

      <div className="marquee-container mb-4">
        <div className="marquee-content animate-marquee-left">
          {[...row1, ...row1].map((review, i) => (
            <ReviewCard key={`r1-${i}`} review={review} />
          ))}
        </div>
      </div>

      <div className="marquee-container">
        <div className="marquee-content animate-marquee-right">
          {[...row2, ...row2].map((review, i) => (
            <ReviewCard key={`r2-${i}`} review={review} />
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 mt-8 flex flex-col items-start gap-2 text-left md:flex-row md:items-center md:gap-3">
        <p className="text-xs md:text-sm text-[#4A4A4A] font-medium">{footerNote}</p>
        <span className="text-[#00B67A] font-bold text-base md:text-lg tracking-tight flex items-center gap-1">
          <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-5 md:h-5" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          Trustpilot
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
  { rating: 5, title: "Mes ventes ont doublé!", text: "Je vendais des vêtements depuis 8 mois avec très peu de résultats. MakeItAds m'a donné une stratégie TikTok.", author: "Awa Sylla", company: "Créatrice de mode - Sénégal", time: "Il y a 5 jours" },
  { rating: 3, title: "Bon mais peut faire mieux!", text: "La stratégie était correcte mais j'aurais souhaité plus de variantes de messages.", author: "Samuel Mensah", company: "Informatique - Ghana", time: "Il y a 1 semaine" },
  { rating: 5, title: "Transformation totale!", text: "Je ne savais pas par où commencer. Le diagnostic gratuit m'a donné une feuille de route claire.", author: "Omar Diop", company: "Services B2B - Sénégal", time: "Il y a 3 jours" },
  { rating: 5, title: "Enfin de la clarté!", text: "Avant, je jetais l'argent par les fenêtres. Maintenant, chaque franc est investi avec intention.", author: "Aïcha Koné", company: "Artisanat - Côte d'Ivoire", time: "Il y a 4 jours" },
  { rating: 4, title: "Service client au top", text: "J'ai eu une question sur mon ciblage et l'équipe a répondu en moins d'une heure sur Telegram.", author: "David Mensah", company: "Tech Startup - Ghana", time: "Il y a 1 semaine" },
  { rating: 5, title: "Rentabilité au rendez-vous", text: "Dès la première semaine d'application, mon coût par acquisition a chuté de 40%.", author: "Fatima Zahra", company: "E-commerce - Maroc", time: "Il y a 2 jours" },
  { rating: 5, title: "Simple, efficace, africain!", text: "Pas de jargon compliqué, juste des actions concrètes adaptées à notre réalité de Mobile Money.", author: "Issa Ouédraogo", company: "Commerce - Burkina Faso", time: "Il y a 1 semaine" },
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
  { rating: 5, title: "La meilleure décision!", text: "J'hésitais entre payer une agence à 500.000 FCFA ou essayer MakeItAds. J'ai bien fait.", author: "Fatima Zahra El Idrissi", company: "Boutique - Maroc", time: "Il y a 2 jours" },
  { rating: 5, title: "Simple, efficace, africain!", text: "Ce qui me plaît c'est qu'ils comprennent notre contexte. Le Mobile Money, les budgets modestes.", author: "Issa Ouédraogo", company: "Commerçant - Burkina Faso", time: "Il y a 1 semaine" },
  { rating: 5, title: "Un gain de temps énorme", text: "Je n'avais pas le temps de me former au marketing. MakeItAds m'a mâché le travail.", author: "Koffi N'Guessan", company: "Services - Côte d'Ivoire", time: "Il y a 4 jours" },
  { rating: 4, title: "Très bon rapport qualité-prix", text: "Pour le prix d'un repas, j'ai eu une stratégie qui a généré 15 nouveaux clients la première semaine.", author: "Aminata Sow", company: "Esthétique - Sénégal", time: "Il y a 1 semaine" },
  { rating: 5, title: "Enfin des résultats concrets", text: "Fini les likes inutiles. MakeItAds m'a appris à viser les ventes. +30% de CA ce mois.", author: "Jean-Marc Ebogo", company: "Formation - Cameroun", time: "Il y a 3 jours" },
  { rating: 5, title: "Support réactif et bienveillant", text: "J'ai posé des questions bêtes et on m'a répondu avec patience et pédagogie.", author: "Mariama Diallo", company: "Mode - Mali", time: "Il y a 5 jours" },
  { rating: 4, title: "Je recommande vivement", text: "La stratégie était solide. J'ai juste dû adapter légèrement le ton pour ma niche.", author: "Ousmane Traoré", company: "Agroalimentaire - Burkina Faso", time: "Il y a 1 semaine" },
];