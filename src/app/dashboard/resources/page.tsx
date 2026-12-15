import Link from 'next/link';
import { ArrowRight, BookOpen, BrainCircuit, CheckCircle2, ExternalLink, HelpCircle, Sparkles, Target, Zap } from 'lucide-react';
import { BackButton } from '@/components/ui/BackButton';

const workflow = [
  {
    title: '1. Définissez votre objectif',
    description: 'Renseignez votre activité, votre audience et le résultat recherché. La plateforme transforme ce brief en stratégie exploitable en quelques minutes.',
    icon: Target,
  },
  {
    title: '2. Choisissez votre type de stratégie',
    description: 'Vous pouvez lancer un diagnostic flash rapide ou une stratégie complète plus profonde, avec scripts, angle de communication et recommandations.',
    icon: Sparkles,
  },
  {
    title: '3. Laissez l’IA analyser le marché',
    description: 'MakeItAds compare votre niche, vos concurrents et vos leviers de conversion pour orienter les bonnes décisions de croissance.',
    icon: BrainCircuit,
  },
  {
    title: '4. Recevez votre plan prêt à l’emploi',
    description: 'Chaque stratégie inclut un angle marketing, des messages, des idées de visuels et des recommandations d’activation concrètes.',
    icon: CheckCircle2,
  },
  {
    title: '5. Lancez et optimisez',
    description: 'Utilisez les recommandations pour vos campagnes, vos contenus ou votre script WhatsApp et ajustez selon vos résultats.',
    icon: Zap,
  },
];

const quickGuides = [
  {
    title: 'Créer une première stratégie',
    description: 'Un guide simple pour démarrer sans hésitation et générer votre premier plan de marketing.',
    href: '/dashboard/generate',
  },
  {
    title: 'Comprendre vos crédits',
    description: 'Découvrez comment votre solde est consommé et quand il faut recharger.',
    href: '/dashboard/credits',
  },
  {
    title: 'Voir les plans disponibles',
    description: 'Choisissez le plan qui correspond à votre volume de génération et vos besoins de croissance.',
    href: '/pricing',
  },
];

export default function ResourcesPage() {
  return (
    <div className="px-3 py-4 sm:px-6 sm:py-6 max-w-6xl mx-auto">
      <BackButton href="/dashboard" label="Retour au dashboard" />

      <div className="mb-4 sm:mb-5">
        <h1 className="text-base sm:text-xl font-semibold text-[#050A2B] mb-1">Ressources</h1>
        <p className="text-[11px] sm:text-sm text-[#475569] leading-relaxed">
          Tout ce qu’il faut savoir pour utiliser MakeItAds efficacement et obtenir des résultats rapides.
        </p>
      </div>

      {/* Bloc support */}
      <div className="bg-white border border-gray-200 rounded-xl p-3 sm:p-5 mb-5 sm:mb-6 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        <div className="flex items-start gap-2.5 sm:gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#F4511E] sm:h-9 sm:w-9">
            <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-[13px] sm:text-sm font-semibold text-[#050A2B] mb-1">
              Besoin d’aide rapide ?
            </h2>
            <p className="text-[11px] sm:text-xs text-[#475569] mb-2.5 sm:mb-3 leading-relaxed">
              Notre équipe répond rapidement pour vous aider à lancer votre première stratégie ou à corriger un point précis.
            </p>
            <a
              href="mailto:support@makeitads.pro"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 text-[11px] sm:text-xs font-semibold text-white bg-[#F4511E] rounded-full hover:bg-[#d93a10] transition-colors"
            >
              Contacter le support
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Comment ça fonctionne */}
      <section id="how-it-works" className="mb-6 sm:mb-8">
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-orange-50 text-[#F4511E] sm:h-7 sm:w-7">
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <h2 className="text-[13px] sm:text-sm font-semibold text-[#050A2B]">
            Comment ça fonctionne
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {workflow.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="bg-white border border-gray-200 rounded-xl p-3 sm:p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:border-[#F4511E] transition-colors"
              >
                <div className="mb-2.5 sm:mb-3 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-orange-50 text-[#F4511E]">
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <h3 className="text-[13px] sm:text-sm font-semibold text-[#050A2B] mb-1.5 sm:mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-[11px] sm:text-xs leading-relaxed text-[#475569]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Guides utiles */}
      <section className="mb-6 sm:mb-8">
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-orange-50 text-[#F4511E] sm:h-7 sm:w-7">
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <h2 className="text-[13px] sm:text-sm font-semibold text-[#050A2B]">
            Guides utiles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {quickGuides.map((guide) => (
            <Link
              key={guide.title}
              href={guide.href}
              className="group rounded-xl border border-gray-200 bg-white p-3 sm:p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-colors hover:border-[#F4511E]"
            >
              <p className="text-[13px] sm:text-sm font-semibold text-[#050A2B] group-hover:text-[#F4511E] transition-colors mb-1.5 sm:mb-2 leading-snug">
                {guide.title}
              </p>
              <p className="text-[11px] sm:text-xs leading-relaxed text-[#475569] mb-2.5 sm:mb-3">
                {guide.description}
              </p>
              <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-[#F4511E]">
                Ouvrir
                <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Bon à savoir */}
      <div className="bg-white rounded-xl border border-gray-200 p-3 sm:p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        <h2 className="text-[13px] sm:text-sm font-semibold text-[#050A2B] mb-2">
          Bon à savoir
        </h2>
        <ul className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs text-[#475569] leading-relaxed">
          <li>• Les diagnostics flash sont idéaux pour une première prise de température rapide.</li>
          <li>• Les stratégies complètes offrent un plan plus détaillé, orienté croissance et conversion.</li>
          <li>• Le support est disponible par email à <a href="mailto:support@makeitads.pro" className="text-[#F4511E] hover:underline font-semibold">support@makeitads.pro</a> pour une réponse rapide et personnalisée.</li>
        </ul>
      </div>
    </div>
  );
}