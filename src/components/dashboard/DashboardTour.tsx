'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import {
  DASHBOARD_TOUR_STEPS,
  hasCompletedTour,
  markTourCompleted,
} from '@/config/dashboard-tour.config';

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export function DashboardTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [targetRect, setTargetRect] = useState<Rect | null>(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    markTourCompleted();
  }, []);

  useEffect(() => {
    if (hasCompletedTour()) return;
    const timer = setTimeout(() => setIsOpen(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const step = DASHBOARD_TOUR_STEPS[currentStep];
    if (!step) return;

    const updateRect = () => {
      const el = document.querySelector(`[data-tour="${step.target}"]`);
      if (el) {
        const rect = el.getBoundingClientRect();
        setTargetRect({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        });
      } else {
        if (currentStep < DASHBOARD_TOUR_STEPS.length - 1) {
          setCurrentStep((prev) => prev + 1);
        } else {
          handleClose();
        }
      }
    };

    updateRect();

    window.addEventListener('resize', updateRect);
    window.addEventListener('scroll', updateRect, true);
    return () => {
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect, true);
    };
  }, [isOpen, currentStep, handleClose]);

  const handleNext = useCallback(() => {
    if (currentStep < DASHBOARD_TOUR_STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleClose();
    }
  }, [currentStep, handleClose]);

  const handlePrev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, handleClose, handleNext, handlePrev]);

  if (!isOpen || !targetRect) return null;

  const step = DASHBOARD_TOUR_STEPS[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === DASHBOARD_TOUR_STEPS.length - 1;

  const tooltipWidth = 320;
  const tooltipHeight = 200;
  const padding = 12;
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 768;

  let tooltipTop = 0;
  let tooltipLeft = 0;

  switch (step.position) {
    case 'bottom':
      tooltipTop = targetRect.top + targetRect.height + padding;
      tooltipLeft = targetRect.left + targetRect.width / 2 - tooltipWidth / 2;
      break;
    case 'top':
      tooltipTop = targetRect.top - tooltipHeight - padding;
      tooltipLeft = targetRect.left + targetRect.width / 2 - tooltipWidth / 2;
      break;
    case 'left':
      tooltipTop = targetRect.top + targetRect.height / 2 - tooltipHeight / 2;
      tooltipLeft = targetRect.left - tooltipWidth - padding;
      break;
    case 'right':
      tooltipTop = targetRect.top + targetRect.height / 2 - tooltipHeight / 2;
      tooltipLeft = targetRect.left + targetRect.width + padding;
      break;
  }

  tooltipLeft = Math.max(16, Math.min(tooltipLeft, viewportWidth - tooltipWidth - 16));
  tooltipTop = Math.max(16, Math.min(tooltipTop, viewportHeight - tooltipHeight - 16));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay sombre avec découpe */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-slate-900/60 backdrop-blur-[1px]"
            style={{
              clipPath: `polygon(
                0% 0%, 
                0% 100%, 
                ${targetRect.left - 8}px 100%, 
                ${targetRect.left - 8}px ${targetRect.top - 8}px, 
                ${targetRect.left + targetRect.width + 8}px ${targetRect.top - 8}px, 
                ${targetRect.left + targetRect.width + 8}px ${targetRect.top + targetRect.height + 8}px, 
                ${targetRect.left - 8}px ${targetRect.top + targetRect.height + 8}px, 
                ${targetRect.left - 8}px 100%, 
                100% 100%, 
                100% 0%
              )`,
            }}
            onClick={handleClose}
          />

          {/* Anneau de mise en évidence */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed z-[201] rounded-xl pointer-events-none"
            style={{
              top: targetRect.top - 8,
              left: targetRect.left - 8,
              width: targetRect.width + 16,
              height: targetRect.height + 16,
              boxShadow: `0 0 0 4px #F4511E`,
            }}
          />

          {/* Tooltip principal */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            className="fixed z-[202] w-[320px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
            style={{ 
              top: tooltipTop, 
              left: tooltipLeft,
            }}
          >
            <div className="flex items-start justify-between gap-2 border-b border-gray-100 bg-orange-50/50 p-4">
              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4511E] text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold leading-tight text-[#050A2B]">
                    {step.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Fermer le tutoriel"
                className="rounded-full p-1.5 text-gray-500 transition-colors hover:bg-gray-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4">
              <p className="text-xs leading-relaxed text-[#475569]">
                {step.description}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 p-3">
              <div className="flex items-center gap-1">
                {DASHBOARD_TOUR_STEPS.map((_, i: number) => (
                  <span
                    key={i}
                    className="h-1.5 rounded-full transition-all"
                    style={{
                      width: i === currentStep ? '16px' : '6px',
                      backgroundColor: i === currentStep ? "#F4511E" : "#CBD5E1",
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                {!isFirst && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1 rounded-full bg-black px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-gray-900 h-[36px]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Préc.
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 rounded-full bg-[#F4511E] px-4 py-1.5 text-[11px] font-bold text-white shadow-md transition-all hover:bg-[#D93A10] h-[36px]"
                >
                  {isLast ? 'Terminer' : 'Suivant'}
                  {!isLast && <ArrowRight className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}