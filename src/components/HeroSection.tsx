'use client';

import Link from 'next/link';
import Image from 'next/image';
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
    <section className="relative w-full overflow-visible bg-[var(--bg-deep)] lg:min-h-[100svh] flex flex-col min-h-[100svh]">
      
      {/* ═══════════════════════════════════════════════════════
          MOBILE : PHOTO EN FOND PLEIN (inchangé)
          ═══════════════════════════════════════════════════════ */}
      <div className="lg:hidden absolute inset-x-0 top-0 h-[72%] min-h-[430px] w-full overflow-hidden">
        <Image
          src="/images/portrait-darrell.webp"
          alt="Darrell Kamga, fondateur de MakeItAds"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_32%]"
          style={{
            filter: 'grayscale(0.15) brightness(0.9) contrast(1.08) saturate(0.9)',
          }}
        />

        <div
          className="absolute left-1/2 top-[28%] -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full pointer-events-none opacity-70"
          style={{
            background: 'radial-gradient(circle, rgba(112,71,245,0.45) 0%, rgba(53,107,255,0.18) 45%, transparent 72%)',
            filter: 'blur(60px)',
          }}
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,10,43,0.92) 0%, rgba(5,10,43,0.32) 16%, rgba(5,10,43,0.05) 36%, rgba(5,10,43,0.35) 62%, rgba(5,10,43,0.88) 84%, #050A2B 100%)',
          }}
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen"
          style={{
            background:
              'linear-gradient(135deg, rgba(112,71,245,0.35) 0%, transparent 55%, rgba(53,107,255,0.2) 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* ═══════════════════════════════════════════════════════
          PC : PHOTO À DROITE (inchangé)
          ═══════════════════════════════════════════════════════ */}
      <div className="hidden lg:block absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-28 bottom-0 right-0 left-auto w-[55%] xl:w-[50%]">
          <Image
            src="/images/portrait-darrell.webp"
            alt="Darrell Kamga, fondateur de MakeItAds"
            fill
            priority
            sizes="55vw"
            className="object-cover object-[right_15%]"
            style={{
              filter: 'brightness(0.95) contrast(1.05) saturate(0.95)',
            }}
          />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to right, #050A2B 0%, #050A2B 35%, rgba(5,10,43,0.85) 55%, rgba(5,10,43,0.3) 75%, transparent 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, #050A2B 0%, transparent 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[500px] h-[500px] xl:w-[700px] xl:h-[700px] pointer-events-none opacity-60"
          style={{
            background: 'radial-gradient(circle at center, rgba(112, 71, 245, 0.35) 0%, rgba(163, 79, 242, 0.15) 35%, transparent 70%)',
            filter: 'blur(40px)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute top-[20%] right-[25%] w-[300px] h-[300px] xl:w-[400px] xl:h-[400px] pointer-events-none opacity-40"
          style={{
            background: 'radial-gradient(circle at center, rgba(53, 107, 255, 0.25) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(112, 71, 245, 0.08) 0%, rgba(5, 10, 43, 0.15) 50%, rgba(53, 107, 255, 0.05) 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* ═══════════════════════════════════════════════════════
          CONTENU
          Mobile : inchangé (ancré en bas)
          PC : colonne élargie, centrage vertical sous navbar
          ═══════════════════════════════════════════════════════ */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 pt-[44vh] lg:pt-24 pb-8 lg:pb-10 flex-1 flex flex-col justify-end lg:justify-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:max-w-[740px] xl:max-w-[820px] lg:w-full"
        >
          {/* ✅ Titre : mobile inchangé, desktop réduit et rééquilibré */}
          <h1 className="text-[1.85rem] sm:text-4xl lg:text-[2.6rem] xl:text-[2.9rem] font-bold leading-[1.15] lg:leading-[1.1] tracking-[-0.02em] text-white text-center lg:text-left [text-shadow:0_2px_24px_rgba(5,10,43,0.65)]">
            Dites-nous ce que vous vendez.
            <span className="mt-1.5 block min-h-[2.3em] lg:mt-2 lg:min-h-[2.15em]">
              MakeItAds vous dit <Typewriter words={TYPED_WORDS} />
            </span>
          </h1>

          {/* ✅ Sous-titre : mobile inchangé, desktop un peu plus compact */}
          <p className="mt-3.5 lg:mt-5 max-w-[34ch] sm:max-w-xl lg:max-w-[620px] mx-auto lg:mx-0 text-[15px] sm:text-base lg:text-base xl:text-[17px] leading-[1.55] lg:leading-relaxed text-[#E6EAF8] lg:text-[#AEB8D4] text-center lg:text-left [text-shadow:0_1px_16px_rgba(5,10,43,0.55)]">
            En quelques minutes, obtenez votre <span className="font-bold text-white">ciblage</span>, vos <span className="font-bold text-white">textes</span> et votre <span className="font-bold text-white">budget optimisé</span>, <span className="font-bold text-white">sans aucune compétence technique requise</span>.
          </p>

          {/* Bloc CTA : mobile inchangé, desktop légèrement resserré */}
          <div className="mt-5 lg:mt-8 w-full max-w-[340px] sm:max-w-sm lg:max-w-[440px] mx-auto lg:mx-0 rounded-2xl lg:rounded-[2rem] border border-white/10 bg-[#101633]/80 backdrop-blur-md p-3.5 sm:p-5 lg:p-6 xl:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-[#F4511E]/15 blur-3xl rounded-full pointer-events-none" />
            
            <h2 className="text-[13px] sm:text-base lg:text-lg xl:text-xl font-semibold text-white mb-2.5 sm:mb-4 lg:mb-5 xl:mb-8 relative z-10 leading-snug text-center">
              Et si on faisait décoller vos prochaines publicités ?
            </h2>

            <div className="flex flex-col gap-2 lg:gap-3 xl:gap-4 relative z-10">
              <Link
                href="/dashboard/generate"
                onClick={handleStartClick}
                className="group w-full inline-flex h-[42px] sm:h-[44px] lg:h-[50px] xl:h-[56px] items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 lg:px-6 text-[13.5px] sm:text-sm lg:text-base xl:text-lg font-bold text-white shadow-[var(--shadow-glow-orange)] transition-all duration-200 hover:scale-[1.02] hover:bg-[var(--accent-secondary)]"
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

              <a
                href={finalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex h-[42px] sm:h-[44px] lg:h-[50px] xl:h-[56px] items-center justify-center gap-2 rounded-full bg-white px-5 lg:px-6 text-[13.5px] sm:text-sm lg:text-base xl:text-lg font-semibold text-black transition-all duration-200 hover:bg-gray-100"
              >
                <SiWhatsapp className="h-4 w-4 lg:h-5 lg:w-5" style={{ color: '#25D366' }} />
                Nous contacter
                <ArrowRight className="h-4 w-4 lg:h-5 lg:w-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Décor PC conservé */}
      <div className="hidden lg:block pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full blur-3xl opacity-20 halo-blue" aria-hidden="true" />
      <div className="hidden lg:block pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full blur-3xl opacity-15 halo-violet" aria-hidden="true" />
    </section>
  );
}