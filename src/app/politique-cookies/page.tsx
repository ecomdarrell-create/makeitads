import Link from 'next/link';
import { CookieManagerLink } from '@/components/consent/CookieManagerLink';

export const metadata = {
  title: 'Politique de cookies | MakeItAds',
  description:
    'Découvrez comment MakeItAds utilise les cookies, pourquoi, et comment gérer vos préférences.',
};

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-deep)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4511E] mb-2">
          Données personnelles
        </p>
        <h1 className="text-2xl md:text-4xl font-bold text-white mb-4">
          Politique de cookies
        </h1>
        <p className="text-sm md:text-base text-[#AEB8D4] leading-relaxed mb-10">
          Cette page explique ce que sont les cookies, pourquoi MakeItAds les utilise,
          les catégories concernées et comment modifier ou retirer votre consentement.
        </p>

        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#101633]/70 p-6 md:p-8 text-[#AEB8D4] text-sm leading-relaxed">
          <h2 className="text-lg font-semibold text-white">1. Qu’est-ce qu’un cookie ?</h2>
          <p>
            Un cookie est un petit fichier déposé sur votre appareil lors de la visite d’un site.
            Il permet de mémoriser des informations relatives à votre navigation, à votre session
            ou à vos préférences.
          </p>

          <h2 className="text-lg font-semibold text-white mt-8">2. Pourquoi MakeItAds utilise des cookies</h2>
          <p>
            MakeItAds utilise des cookies pour assurer le fonctionnement de la plateforme
            (authentification, sessions), mémoriser certaines préférences et analyser l’utilisation
            du site via Google Analytics 4.
          </p>

          <h2 className="text-lg font-semibold text-white mt-8">3. Catégories de cookies</h2>
          <ul className="space-y-2 list-disc pl-5">
            <li>
              <strong className="text-white">Cookies essentiels</strong> : nécessaires à
              l’authentification, à la sécurité et au fonctionnement des fonctionnalités
              indispensables. Ils sont toujours actifs.
            </li>
            <li>
              <strong className="text-white">Cookies de préférences</strong> : mémorisation de la
              langue, des préférences d’affichage et des paramètres de navigation.
            </li>
            <li>
              <strong className="text-white">Cookies analytiques</strong> : analyse du trafic, des
              pages consultées, du parcours des visiteurs et des abandons dans le tunnel de
              conversion. Ils ne sont activés qu’avec votre consentement.
            </li>
          </ul>

          <h2 className="text-lg font-semibold text-white mt-8">4. Outils tiers</h2>
          <p>
            MakeItAds utilise Google Analytics 4 pour mesurer l’audience et comprendre l’utilisation
            du site. Google Analytics 4 n’est chargé qu’après votre consentement pour la catégorie
            analytique. Aucun autre outil de suivi publicitaire n’est activé.
          </p>

          <h2 className="text-lg font-semibold text-white mt-8">5. Durée de conservation</h2>
          <p>
            Le consentement est conservé pendant 6 mois. Google Analytics 4 configure par défaut
            une durée de 14 mois pour les cookies _ga. Vous pouvez les supprimer à tout moment
            depuis les réglages de votre navigateur.
          </p>

          <h2 className="text-lg font-semibold text-white mt-8">6. Gérer ou retirer votre consentement</h2>
          <p>
            Vous pouvez modifier vos préférences à tout moment via le lien « Gérer mes cookies »
            présent dans le pied de page, ou via le bouton ci-dessous.
          </p>
          <div className="pt-2">
            <CookieManagerLink className="rounded-full bg-[#F4511E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#D93A10] border border-transparent" />
          </div>

          <h2 className="text-lg font-semibold text-white mt-8">7. Contact</h2>
          <p>
            Pour toute question relative à vos données personnelles, vous pouvez nous écrire à{' '}
            <a href="mailto:support@makeitads.pro" className="text-[#F4511E] hover:underline">
              support@makeitads.pro
            </a>
            .
          </p>

          <div className="mt-8 flex flex-wrap gap-4 text-xs text-[#AEB8D4]">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Politique de confidentialité
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Conditions d’utilisation
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}