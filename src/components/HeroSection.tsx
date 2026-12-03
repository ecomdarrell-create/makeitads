'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useState, useEffect, useTransition } from 'react';

function TypewriterWord({ text = 'stratégie.' }: { text?: string }) {
  const [display, setDisplay] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = 110;
    const deletingSpeed = 60;
    const pauseBeforeDelete = 2200;
    const pauseBeforeTyping = 400;

    if (!isDeleting && display === text) {
      const t = setTimeout(() => setIsDeleting(true), pauseBeforeDelete);
      return () => clearTimeout(t);
    }

    if (isDeleting && display === '') {
      const t = setTimeout(() => setIsDeleting(false), pauseBeforeTyping);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setDisplay((prev) => isDeleting ? text.substring(0, prev.length - 1) : text.substring(0, prev.length + 1));
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(t);
  }, [display, isDeleting, text]);

  return (
    <span className="inline-flex items-baseline">
      <span className="bg-gradient-to-r from-[#6366F1] via-[#7C3AED] to-[#8B5CF6] bg-clip-text text-transparent">
        {display}
      </span>
      <span aria-hidden="true" className="blink-cursor ml-0.5 inline-block w-[2px] self-stretch bg-[#6366F1] align-middle" />
      <style>{`@keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } } .blink-cursor { animation: blink 1s steps(1) infinite; }`}</style>
    </span>
  );
}

export default function HeroSection() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    router.prefetch('/signup');
    router.prefetch('/pricing');
    router.prefetch('/dashboard/generate');
  }, [router]);

  const handleStartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    startTransition(() => router.push('/dashboard/generate'));
  };

  const handleDiscoverMiaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('decouvrir-mia')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full bg-white pt-20 sm:pt-24 lg:pt-28 pb-14 sm:pb-20 lg:pb-24 overflow-hidden">
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* 📱 COMPOSITION MOBILE */}
        <div className="flex flex-col items-center text-center lg:hidden">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} className="w-full max-w-md">
            <h1 className="mb-6 text-[1.75rem] font-bold leading-[1.25] tracking-[-0.03em] text-[#191936]">
              <span className="block">
                Arrêtez de{' '}
                <span className="bg-gradient-to-r from-[#6366F1] via-[#7C3AED] to-[#8B5CF6] bg-clip-text text-transparent">deviner.</span>
              </span>
              <span className="block mt-1">Passez à la <TypewriterWord text="stratégie." /></span>
            </h1>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#475569] mb-8">
              MakeItAds analyse votre activité, votre audience et votre marché pour construire la stratégie publicitaire complète derrière votre prochaine campagne, prête à copier-coller.
            </p>

            <div className="w-full rounded-3xl bg-[#F8FAFC] border border-slate-200 p-4 shadow-sm">
              <p className="text-xs font-semibold text-[#191936] mb-3">Votre prochaine stratégie commence avec MIA.</p>
              <div className="flex flex-col gap-2">
                <Link 
                  href="/dashboard/generate" 
                  onClick={handleStartClick}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6366F1] px-[22px] h-[42px] text-[15px] font-semibold text-white shadow-md shadow-[#6366F1]/25 transition-all duration-200 hover:bg-[#5558e6] hover:scale-[1.02]"
                >
                  {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Créer ma stratégie <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></>}
                </Link>
                <button 
                  onClick={handleDiscoverMiaClick}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-[22px] h-[42px] text-[15px] font-semibold text-[#191936] transition-all duration-200 hover:bg-slate-50"
                >
                  Découvrir MIA
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 💻 COMPOSITION DESKTOP (Centrée, sans image MIA) */}
        <div className="hidden lg:flex flex-col items-center justify-center text-center mx-auto max-w-4xl pt-10">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
            <h1 className="mb-6 text-[3.5rem] font-bold leading-[1.15] tracking-[-0.03em] text-[#191936]">
              Arrêtez de <span className="bg-gradient-to-r from-[#6366F1] via-[#7C3AED] to-[#8B5CF6] bg-clip-text text-transparent">deviner.</span><br />
              Passez à la <TypewriterWord text="stratégie." />
            </h1>
            <p className="mx-auto max-w-2xl text-[1.125rem] leading-relaxed text-[#475569] mb-10">
              MakeItAds analyse votre activité, votre audience et votre marché pour construire la stratégie publicitaire complète derrière votre prochaine campagne, prête à copier-coller.
            </p>

            <div className="flex items-center justify-center gap-4">
              <Link 
                href="/dashboard/generate" 
                onClick={handleStartClick} 
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] px-8 h-[42px] text-[15px] font-semibold text-white shadow-lg shadow-[#6366F1]/25 transition-all duration-200 hover:bg-[#5558e6] hover:scale-[1.02]"
              >
                {isPending ? <><Loader2 className="h-4 w-4 animate-spin" /> Chargement…</> : <>Commencer maintenant <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></>}
              </Link>
              <button 
                onClick={handleDiscoverMiaClick} 
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-8 h-[42px] text-[15px] font-semibold text-[#191936] transition-all duration-200 hover:bg-slate-50"
              >
                Voir comment ça marche
              </button>
            </div>
          </motion.div>
        </div>
        
      </div>
    </section>
  );
}