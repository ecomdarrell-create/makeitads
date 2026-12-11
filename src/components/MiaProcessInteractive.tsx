'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

const STEP_DURATION = 8000; // 8 secondes par étape

const steps = [
  {
    num: "01",
    title: "Comprenez votre activité",
    description: "MIA commence par découvrir votre entreprise, votre secteur d'activité, votre produit ou service et votre offre. Vous lui fournissez les informations nécessaires pour comprendre votre positionnement et votre marché."
  },
  {
    num: "02",
    title: "Définissez votre stratégie",
    description: "Précisez votre audience cible, votre budget publicitaire, vos objectifs et les informations complémentaires demandées dans le parcours de création de stratégie."
  },
  {
    num: "03",
    title: "Laissez MIA analyser",
    description: "MIA exploite les informations renseignées pour structurer votre approche marketing, identifier les opportunités et préparer des recommandations adaptées à votre activité."
  },
  {
    num: "04",
    title: "Découvrez votre stratégie",
    description: "Découvrez votre analyse, vos recommandations de ciblage, vos propositions de textes publicitaires, vos idées créatives et les autres livrables disponibles selon votre formule."
  }
];

export default function MiaProcessInteractive() {
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const pausedProgressRef = useRef<number>(0);

  // Détection de prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Gestion de la visibilité de l'onglet
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsPaused(true);
      } else {
        setIsPaused(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Animation du timer circulaire
  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(100);
      return;
    }

    if (isPaused) {
      pausedProgressRef.current = progress;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      return;
    }

    // Reprendre depuis la progression sauvegardée
    const initialProgress = pausedProgressRef.current;
    startTimeRef.current = Date.now() - (initialProgress / 100) * STEP_DURATION;

    const animate = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const newProgress = Math.min((elapsed / STEP_DURATION) * 100, 100);
      
      setProgress(newProgress);

      if (newProgress >= 100) {
        // Passer à l'étape suivante
        setActiveStep((prev) => (prev + 1) % steps.length);
        setProgress(0);
        pausedProgressRef.current = 0;
        startTimeRef.current = Date.now();
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [activeStep, isPaused, prefersReducedMotion]);

  const handleStepClick = useCallback((index: number) => {
    setActiveStep(index);
    setProgress(0);
    pausedProgressRef.current = 0;
    startTimeRef.current = Date.now();
  }, []);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  // Calcul du stroke-dashoffset pour le cercle SVG
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div 
      className="w-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="space-y-3 md:space-y-4">
        {steps.map((step, index) => {
          const isActive = index === activeStep;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              // ✅ CHANGEMENT : Dégradé orange pâle et bordure orange pour l'état actif
              className={`relative rounded-2xl border transition-all duration-300 cursor-pointer ${
                isActive 
                  ? 'border-[#F4511E]/30 bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] shadow-md' 
                  : 'border-[#E2E8F0] bg-white hover:border-[#F4511E]/20 hover:shadow-sm'
              }`}
              onClick={() => handleStepClick(index)}
            >
              <div className="flex items-start gap-4 md:gap-6 p-4 md:p-6">
                {/* Cercle avec numéro et progression */}
                <div className="relative flex-shrink-0">
                  <div className="relative w-14 h-14 md:w-16 md:h-16">
                    {/* Cercle de fond */}
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 64 64">
                      <circle
                        cx="32"
                        cy="32"
                        r={radius}
                        fill="none"
                        // ✅ CHANGEMENT : Fond du cercle en orange très pâle quand actif
                        stroke={isActive ? '#FFEDD5' : '#F1F5F9'}
                        strokeWidth="3"
                      />
                    </svg>
                    
                    {/* Cercle de progression (uniquement si actif) */}
                    {isActive && (
                      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 64 64">
                        <defs>
                          {/* ✅ CHANGEMENT : Dégradé Orange Principal -> Orange Secondaire */}
                          <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#F4511E" />
                            <stop offset="100%" stopColor="#FF693B" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="32"
                          cy="32"
                          r={radius}
                          fill="none"
                          stroke={`url(#gradient-${index})`}
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                          style={{ transition: prefersReducedMotion ? 'none' : 'stroke-dashoffset 0.1s linear' }}
                        />
                      </svg>
                    )}
                    
                    {/* Numéro */}
                    <div className={`absolute inset-0 flex items-center justify-center font-bold text-sm md:text-base ${
                      // ✅ CHANGEMENT : Texte du numéro en orange quand actif
                      isActive ? 'text-[#F4511E]' : 'text-[#64748B]'
                    }`}>
                      {step.num}
                    </div>
                  </div>
                </div>

                {/* Contenu */}
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm md:text-base font-bold mb-1 md:mb-2 transition-colors ${
                    isActive ? 'text-[#0F172A]' : 'text-[#475569]'
                  }`}>
                    {step.title}
                  </h4>
                  
                  {/* Description (visible uniquement si actif) */}
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-xs md:text-sm text-[#64748B] leading-relaxed"
                    >
                      {step.description}
                    </motion.p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}