'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface LoadingGenerationProps {
  strategyType?: 'flash' | 'complete';
}

export function LoadingGeneration({ strategyType }: LoadingGenerationProps) {
  const [progress, setProgress] = useState(0);

  // ✅ CONSERVATION INTÉGRALE DU MÉCANISME DE TIMER EXISTANT
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return 95;
        const increment = prev < 50 ? 2 : prev < 80 ? 1 : 0.5;
        return prev + increment;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Calcul pour l'anneau SVG (Rayon = 40, Circonférence ≈ 251.2)
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-[400px] sm:min-h-[500px] flex-col items-center justify-center px-4"
    >
      {/* Carte centrale premium */}
      <div className="relative w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 sm:p-10 shadow-[0_8px_30px_-12px_rgba(99,102,241,0.1)] text-center">
        
        {/* Indicateur circulaire avec Avatar MIA au centre */}
        <div className="relative mx-auto mb-8 flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center">
          {/* Halo lumineux discret */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#6366F1]/10 to-[#8B5CF6]/10 blur-2xl" />
          
          {/* Anneau SVG animé */}
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
            {/* Cercle de fond */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#F1F5F9"
              strokeWidth="4"
            />
            {/* Cercle de progression avec dégradé Indigo/Violet */}
            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="url(#progressGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Avatar MIA au centre */}
          <div className="relative z-10 h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-white shadow-sm">
            <Image
              src="/images/mia-avatar.png"
              alt="MIA"
              fill
              className="object-cover"
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 70%, rgba(0,0,0,0.4) 85%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, black 0%, black 70%, rgba(0,0,0,0.4) 85%, transparent 100%)'
              }}
            />
          </div>
        </div>

        {/* Pourcentage mis en valeur */}
        <motion.p 
          key={progress}
          initial={{ scale: 0.9, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-4xl sm:text-5xl font-bold tracking-tight text-[#6366F1]"
        >
          {Math.round(progress)}%
        </motion.p>

        {/* Titre et sous-titre statiques élégants */}
        <div className="mt-6 space-y-2">
          <h3 className="text-lg sm:text-xl font-semibold text-[#111827]">
            MIA construit votre stratégie
          </h3>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xs mx-auto">
            Votre brief est analysé. Votre stratégie personnalisée prend forme.
          </p>
        </div>

        {/* Barre de progression horizontale fine */}
        <div className="mt-8 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>

        {/* Message de réassurance discret */}
        <p className="mt-6 text-[11px] font-medium uppercase tracking-wider text-slate-400">
          Ne fermez pas cette page
        </p>
      </div>
    </motion.div>
  );
}