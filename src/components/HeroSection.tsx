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
      {/* ✅ Orange principal pour le texte dynamique */}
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
    // ✅ Fond bleu nuit profond (plus de dégradé clair)
    <section className="relative w-full overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-32 lg:pt-40 bg-[var(--bg-deep)]">
      
      {/* ✅ Halos lumineux subtils et diffus (utilisant les variables CSS du thème) */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full blur-3xl opacity-30 halo-blue" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full blur-3xl opacity-20 halo-violet" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {/* ✅ Titres en blanc pur pour un contraste maximal sur fond sombre */}
          <h1 className="text-[2rem] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]">
            Dites-nous ce que vous vendez.
            <span className="mt-2 block min-h-[1.2em] sm:min-h-[1.2em]">
              MakeItAds vous dit <Typewriter words={TYPED_WORDS} />
            </span>
          </h1>

          {/* ✅ Texte descriptif en gris bleuté clair pour une lisibilité parfaite */}
          <p className="mt-6 max-w-2xl mx-auto text-base leading-relaxed sm:text-lg md:text-xl text-[var(--text-secondary)]">
            MakeItAds génère pour vous une stratégie publicitaire complète, calibrée pour le marché africain. En quelques minutes, obtenez votre ciblage, vos textes et votre budget optimisé, sans aucune compétence technique requise.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            {/* ✅ Bouton Principal : Orange vif avec ombre lumineuse orange */}
            <Link
              href="/dashboard/generate"
              onClick={handleStartClick}
              className="group inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-8 text-[15px] font-bold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:bg-[var(--accent-secondary)]"
              style={{ boxShadow: "var(--shadow-glow-orange)" }}
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  Créer ma stratégie
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </Link>

            {/* ✅ Bouton Secondaire : Surface de carte sombre, bordure subtile, texte blanc */}
            <a
              href={finalWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full border bg-[var(--surface-card)] px-8 text-[15px] font-semibold text-[var(--text-primary)] transition-all duration-200 hover:bg-[var(--surface-secondary)] hover:border-[var(--border-hover)]"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <SiWhatsapp className="h-4 w-4" style={{ color: '#25D366' }} />
              Nous contacter
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}