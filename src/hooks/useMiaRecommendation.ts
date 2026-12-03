'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

// ═══════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════

export interface MiaRecommendation {
  advice: string;
  tip: string;
  examples?: string[];
  source: 'deepseek' | 'fallback';
}

interface CacheEntry {
  data: MiaRecommendation;
  timestamp: number;
}

interface UseMiaRecommendationOptions {
  step: number;
  formData: Record<string, string>;
  enabled?: boolean; // Permet de désactiver temporairement
  debounceMs?: number;
}

// ═══════════════════════════════════════════════════════════
// CACHE GLOBAL (partagé entre tous les hooks)
// ═══════════════════════════════════════════════════════════

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const globalCache = new Map<string, CacheEntry>();

function getCacheKey(step: number, formData: Record<string, string>): string {
  // On ne hache que les champs non-vides pour éviter les changements inutiles
  const relevantData: Record<string, string> = {};
  Object.entries(formData).forEach(([key, value]) => {
    if (value && value.trim() !== '') {
      relevantData[key] = value.trim();
    }
  });
  return `mia-step-${step}-${JSON.stringify(relevantData)}`;
}

function getFromCache(key: string): MiaRecommendation | null {
  const entry = globalCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL) {
    globalCache.delete(key);
    return null;
  }
  return entry.data;
}

function setInCache(key: string, data: MiaRecommendation) {
  globalCache.set(key, { data, timestamp: Date.now() });
}

// ═══════════════════════════════════════════════════════════
// HOOK PRINCIPAL
// ═══════════════════════════════════════════════════════════

export function useMiaRecommendation({
  step,
  formData,
  enabled = true,
  debounceMs = 1500,
}: UseMiaRecommendationOptions) {
  const [advice, setAdvice] = useState<MiaRecommendation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const lastStepRef = useRef<number>(step);

  // ═══════════════════════════════════════════════════════
  // FONCTION D'APPEL API
  // ═══════════════════════════════════════════════════════

  const fetchRecommendation = useCallback(
    async (currentStep: number, currentData: Record<string, string>, forceRefresh = false) => {
      const cacheKey = getCacheKey(currentStep, currentData);

      // Vérification du cache (sauf si refresh forcé)
      if (!forceRefresh) {
        const cached = getFromCache(cacheKey);
        if (cached) {
          setAdvice(cached);
          setLoading(false);
          setError(null);
          return;
        }
      }

      setLoading(true);
      setError(null);

      // Annulation de la requête précédente si elle est encore en cours
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      try {
        const response = await fetch('/api/mia/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            step: currentStep,
            formData: currentData,
          }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`Erreur API (${response.status})`);
        }

        const data: MiaRecommendation = await response.json();

        // Mise en cache
        setInCache(cacheKey, data);
        setAdvice(data);
        setError(null);
      } catch (err: any) {
        if (err.name === 'AbortError') {
          return; // Requête annulée volontairement, on ignore
        }
        console.error('[useMiaRecommendation] Erreur:', err);
        setError(err.message || 'Erreur inconnue');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // ═══════════════════════════════════════════════════════
  // EFFET PRINCIPAL AVEC DEBOUNCE
  // ═══════════════════════════════════════════════════════

  useEffect(() => {
    if (!enabled) return;

    // Si l'étape a changé, on annule tout et on charge immédiatement
    if (lastStepRef.current !== step) {
      lastStepRef.current = step;
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      fetchRecommendation(step, formData);
      return;
    }

    // Sinon, on applique le debounce sur les changements de formData
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      fetchRecommendation(step, formData);
    }, debounceMs);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [step, formData, enabled, debounceMs, fetchRecommendation]);

  // ═══════════════════════════════════════════════════════
  // NETTOYAGE AU DÉMONTAGE
  // ═══════════════════════════════════════════════════════

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // ═══════════════════════════════════════════════════════
  // FONCTION REFRESH (BOUTON "ACTUALISER LE CONSEIL")
  // ═══════════════════════════════════════════════════════

  const refresh = useCallback(() => {
    fetchRecommendation(step, formData, true);
  }, [step, formData, fetchRecommendation]);

  return {
    advice,
    loading,
    error,
    refresh,
  };
}