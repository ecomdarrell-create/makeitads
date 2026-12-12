'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { useState, useEffect, useTransition } from 'react';
import { WHATSAPP_URL } from '@/config/contact';

const TYPED_WORDS = ['où trouver vos clients.', 'quoi publier.', 'quel budget investir.'];

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    if (!deleting && display === word) {
      const t = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(t);
    }
    if (deleting && display === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () =>
        setDisplay((prev) =>
          deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1)
        ),
      deleting ? 35 : 75
    );
    return () => clearTimeout(t);
  }, [display, deleting, index, words]);

  return (
    <span className="inline">
      <span style={{ color: "var(--accent-primary)" }}>
        {display}
      </span>
      <span
        aria-hidden="true"
        className="blink-cursor ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.1em]"
        style={{ backgroundColor: "var(--accent-primary)" }}
      />
      <style>{`@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}.blink-cursor{animation:blink 1s steps(1) infinite}`}</style>
    </span>
  );
}

export default function HeroSection() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    router.prefetch('/signup');
    router.prefetch('/dashboard/generate');
  }, [router]);

  const handleStartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    startTransition(() => router.push('/dashboard/generate'));
  };

  const whatsappMessage = encodeURIComponent("Bonjour, je souhaite un diagnostic gratuit pour mon entreprise avec MakeItAds.");
  const finalWhatsappUrl = WHATSAPP_URL.includes('?')
    ? `${WHATSAPP_URL}&text=${whatsappMessage}`
    : `${WHATSAPP_URL}?text=${whatsappMessage}`;

  return (
    <section className="relative w-full overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-32 lg:pt-48 bg-[var(--bg-deep)]">
      
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full blur-3xl opacity-30 halo-blue" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full blur-3xl opacity-20 halo-violet" aria-hidden="true" />

      {/* Conteneur élargi sur PC (max-w-6xl) pour réduire l'espacement latéral */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl lg:max-w-6xl flex-col items-center text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl lg:max-w-4xl w-full flex flex-col items-center"
        >
          {/* Titre plus imposant sur PC */}
          <h1 className="text-[2rem] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-[4.5rem] lg:leading-[1.1]">
            Dites-nous ce que vous vendez.
            <span className="mt-2 block min-h-[1.2em] sm:min-h-[1.2em]">
              MakeItAds vous dit <Typewriter words={TYPED_WORDS} />
            </span>
          </h1>

          {/* Paragraphe plus large sur PC */}
          <p className="mt-6 max-w-2xl lg:max-w-3xl mx-auto text-base leading-relaxed sm:text-lg md:text-xl lg:text-2xl text-[var(--text-secondary)]">
            MakeItAds génère pour vous une stratégie publicitaire complète, calibrée pour le marché africain. En quelques minutes, obtenez votre ciblage, vos textes et votre budget optimisé, sans aucune compétence technique requise.
          </p>

          {/* Bloc CTA : Beaucoup plus large et imposant sur PC */}
          <div className="mt-10 md:mt-14 w-full max-w-md md:max-w-xl lg:max-w-2xl rounded-[2rem] border border-white/10 bg-[var(--surface-card)] p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden text-center mx-auto">
            
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-[#F4511E]/20 blur-3xl rounded-full pointer-events-none" />
            
            {/* Texte du bloc plus grand sur PC */}
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-6 lg:mb-8 relative z-10 leading-snug text-center">
              Et si on faisait décoller vos prochaines publicités ?
            </h2>

            <div className="flex flex-col gap-3 lg:gap-4 relative z-10">
              {/* Bouton Principal (Orange) - Pilule, plus épais sur PC */}
              <Link
                href="/dashboard/generate"
                onClick={handleStartClick}
                className="group w-full inline-flex h-[48px] lg:h-[56px] items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 text-[15px] lg:text-lg font-bold text-white shadow-[var(--shadow-glow-orange)] transition-all duration-200 hover:scale-[1.02] hover:bg-[var(--accent-secondary)]"
              >
                {isPending ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    Créer ma stratégie
                    <ArrowRight className="h-4 w-4 lg:h-5 lg:w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Link>

              {/* Bouton Secondaire (Blanc) - Pilule, plus épais sur PC */}
              <a
                href={finalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex h-[48px] lg:h-[56px] items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] lg:text-lg font-semibold text-black transition-all duration-200 hover:bg-gray-100"
              >
                <SiWhatsapp className="h-4 w-4 lg:h-5 lg:w-5" style={{ color: '#25D366' }} />
                Nous contacter
                <ArrowRight className="h-4 w-4 lg:h-5 lg:w-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}