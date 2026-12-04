'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Wallet, AlertTriangle, AlertCircle, ArrowRight, RotateCcw, Loader2, CheckCircle2, MessageSquare, Lock, Gift, CreditCard } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { FormData, initialFormData } from '@/components/generate/types';
import { WizardProgress } from '@/components/generate/WizardProgress';
import { PlanId, normalizePlanId, PRICING_CONFIG, CREDIT_COSTS } from '@/config/pricing.config';
import { Step1Company } from '@/components/generate/steps/Step1Company';
import { Step2Offer } from '@/components/generate/steps/Step2Offer';
import { Step3Audience } from '@/components/generate/steps/Step3Audience';
import { Step4Market } from '@/components/generate/steps/Step4Market';
import { Step5Objective } from '@/components/generate/steps/Step5Objective';
import { Step6Campaign } from '@/components/generate/steps/Step6Campaign';
import { Step7Creative } from '@/components/generate/steps/Step7Creative';
import { Step8Context } from '@/components/generate/steps/Step8Context';
import { Summary } from '@/components/generate/Summary';
import { LoadingGeneration } from '@/components/generate/LoadingGeneration';
import { PreGenerationModal } from '@/components/generate/PreGenerationModal';
import { UnlockStrategyModal } from '@/components/dashboard/UnlockStrategyModal';
import { BackButton } from '@/components/ui/BackButton';

import { ConversionModal } from '@/components/generate/ConversionModal';
import { MiaAssistantPanel } from '@/components/generate/MiaAssistantPanel';
import { MiaMobileBubble } from '@/components/generate/MiaMobileBubble';

const DRAFT_KEY = 'makeitads_draft';
const PENDING_STRATEGY_KEY = 'makeitads_pending_strategy';
const FIRST_GEN_KEY = 'makeitads_first_generation_seen';
const MAX_BOOTSTRAP_RETRIES = 2;
const FETCH_TIMEOUT_MS = 8000;

export default function GeneratePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showSummary, setShowSummary] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showServiceError, setShowServiceError] = useState(false);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [showConversionModal, setShowConversionModal] = useState(false);
  const [isRedirectingToCheckout, setIsRedirectingToCheckout] = useState(false);

  const [creditsBalance, setCreditsBalance] = useState<number | null>(null);
  const [initialLoadDone, setInitialLoadDone] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<PlanId>('free');
  const [supabaseError, setSupabaseError] = useState('');
  const [hasDraft, setHasDraft] = useState(false);
  const [refreshingCredits, setRefreshingCredits] = useState(false);
  const [currency, setCurrency] = useState<string>('XOF');
  const [showPreGeneration, setShowPreGeneration] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  const isFirstRender = useRef(true);
  const autoGenerateTriggered = useRef(false);
  const totalSteps = 8;
  
  const strategyType: 'complete' = 'complete';
  const generationCost = CREDIT_COSTS.STRATEGIE_COMPLETE;
  const planCreditsCap = PRICING_CONFIG[currentPlan]?.monthlyCredits || 10;
  const creditsLoaded = creditsBalance !== null;
  const safeBalance = creditsBalance ?? 0;
  const creditsPercent = planCreditsCap > 0 ? Math.min(100, Math.round((safeBalance / planCreditsCap) * 100)) : 0;

  const isNewFreeUser = isAuthenticated && currentPlan === 'free' && safeBalance > 0;
  const hasExhaustedCredits = isAuthenticated && safeBalance === 0 && currentPlan !== 'free';

  const alertLevel: 'normal' | 'attention' | 'critical' | 'exhausted' =
    safeBalance === 0 ? 'exhausted' : creditsPercent < 20 ? 'critical' : creditsPercent < 50 ? 'attention' : 'normal';

  const badgeStyle = {
    normal: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    attention: 'border-amber-200 bg-amber-50 text-amber-700',
    critical: 'border-red-200 bg-red-50 text-red-700',
    exhausted: 'border-red-300 bg-red-100 text-red-800',
  }[alertLevel];

  const loadCreditsBalance = async (retryCount = 0) => {
    setRefreshingCredits(true);
    try {
      const supabase = createClient();
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError && authError.message !== 'Auth session missing!') {
        console.error('Auth error:', authError.message);
      }

      if (!user) {
        setIsAuthenticated(false);
        setCreditsBalance(0);
        setCurrentPlan('free');
        setSupabaseError('');
        setInitialLoadDone(true);
        setRefreshingCredits(false);
        return;
      }

      setIsAuthenticated(true);

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('credits_balance, plan, currency')
        .eq('id', user.id)
        .maybeSingle();

      if (profileError) {
        setSupabaseError(`Lecture du profil impossible: ${profileError.message}`);
        return;
      }

      if (!profile) {
        if (retryCount >= MAX_BOOTSTRAP_RETRIES) {
          setSupabaseError('Impossible de charger votre profil. Veuillez recharger la page.');
          return;
        }
        try {
          await Promise.race([
            fetch('/api/profile/bootstrap', { method: 'POST' }),
            new Promise((_, reject) => setTimeout(() => reject(new Error('bootstrap timeout')), FETCH_TIMEOUT_MS)),
          ]);
        } catch (bootErr) {
          console.error('🚨 bootstrap failed:', bootErr);
        }
        return loadCreditsBalance(retryCount + 1);
      }

      const normalizedPlan = normalizePlanId(profile.plan);
      
      setCreditsBalance(profile.credits_balance ?? 0);
      setCurrentPlan(normalizedPlan);
      setSupabaseError('');
      if (profile.currency) setCurrency(profile.currency);

    } catch (error: any) {
      setSupabaseError(`Connexion Supabase impossible : ${error.message}`);
    } finally {
      setRefreshingCredits(false);
      setInitialLoadDone(true);
    }
  };

  useEffect(() => {
    const savedDraft = localStorage.getItem(DRAFT_KEY);
    if (savedDraft) {
      try {
        const parsed = JSON.parse(savedDraft);
        if (Object.values(parsed).some((v) => v && v !== '' && v !== 0)) {
          setFormData(parsed);
          setHasDraft(true);
        } else {
          localStorage.removeItem(DRAFT_KEY);
        }
      } catch {
        localStorage.removeItem(DRAFT_KEY);
      }
    }
    loadCreditsBalance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ✅ CORRECTION : Redirection directe vers Chariow avec écran de chargement élégant
  useEffect(() => {
    if (isAuthenticated && creditsLoaded && !autoGenerateTriggered.current) {
      const pending = localStorage.getItem(PENDING_STRATEGY_KEY);
      const pendingCheckout = localStorage.getItem('makeitads_pending_checkout');
      const pendingCheckoutUrl = localStorage.getItem('makeitads_pending_checkout_url');

      if (pending) {
        if (safeBalance >= generationCost) {
          // ✅ Assez de crédits : on génère automatiquement
          autoGenerateTriggered.current = true;
          try {
            const parsed = JSON.parse(pending);
            setFormData(parsed);
            setIsGenerating(true);
            
            setTimeout(() => {
              executeGeneration(parsed);
            }, 500);
          } catch (e) {
            localStorage.removeItem(PENDING_STRATEGY_KEY);
          }
        } else if (pendingCheckout && pendingCheckoutUrl) {
          // ✅ Pas de crédits + plan choisi = Redirection DIRECTE vers Chariow
          localStorage.removeItem('makeitads_pending_checkout');
          localStorage.removeItem('makeitads_pending_checkout_url');
          
          const redirectToChariow = async () => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
              try {
                const url = new URL(pendingCheckoutUrl);
                url.searchParams.set('userId', user.id);
                if (user.email) url.searchParams.set('email', user.email);
                // ✅ Affiche l'écran de redirection élégant
                setIsRedirectingToCheckout(true);
                // Petit délai pour que l'utilisateur voie l'écran de transition
                setTimeout(() => {
                  window.location.replace(url.toString());
                }, 800);
              } catch (e) {
                router.push('/dashboard/pricing');
              }
            }
          };
          redirectToChariow();
        } else {
          // Fallback : aucune intention enregistrée
          setShowUnlockModal(true);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, creditsLoaded, safeBalance, generationCost]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 80);
    return () => clearTimeout(timer);
  }, [currentStep, showSummary, isGenerating]);

  useEffect(() => {
    const handleBack = () => setShowSummary(false);
    window.addEventListener('summary-back', handleBack);
    return () => window.removeEventListener('summary-back', handleBack);
  }, []);

  useEffect(() => {
    if (currentStep <= totalSteps) localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
  }, [formData, currentStep]);

  const resetDraft = () => {
    if (!confirm('Effacer toutes les informations déjà saisies ?')) return;
    localStorage.removeItem(DRAFT_KEY);
    localStorage.removeItem(PENDING_STRATEGY_KEY);
    setFormData(initialFormData);
    setCurrentStep(1);
    setShowSummary(false);
    setHasDraft(false);
  };

  const validateStep = (step: number): boolean => {
    if (step === 1 && (!formData.companyName.trim() || !formData.companyDescription.trim() || !formData.sector)) {
      alert('Le nom, la description et le secteur sont obligatoires.');
      return false;
    }
    if (step === 2 && !formData.mainProduct.trim()) {
      alert('Indiquez le produit principal.');
      return false;
    }
    if (step === 3 && (!formData.idealClient.trim() || !formData.country.trim())) {
      alert('Décrivez votre client idéal et son pays.');
      return false;
    }
    if (step === 5 && !formData.mainObjective) {
      alert('Définissez un objectif principal.');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) return;
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
    else setShowSummary(true);
  };

  const handlePrevious = () => {
    if (showSummary) setShowSummary(false);
    else if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleOpenPreGeneration = () => {
    if (!isAuthenticated) {
      localStorage.setItem(PENDING_STRATEGY_KEY, JSON.stringify(formData));
      setShowConversionModal(true);
      return;
    }

    if (safeBalance < generationCost) {
      setShowUnlockModal(true);
      return;
    }
    
    if (!localStorage.getItem(FIRST_GEN_KEY)) {
      setShowPreGeneration(true);
    } else {
      handleGenerate();
    }
  };

  const handleConfirmPreGeneration = () => {
    localStorage.setItem(FIRST_GEN_KEY, '1');
    setShowPreGeneration(false);
    handleGenerate();
  };

  const executeGeneration = async (dataToUse: FormData) => {
    try {
      const cleanFormData = {
        ...dataToUse,
        companyName: dataToUse.companyName?.trim() || 'Non spécifié',
        companyDescription: dataToUse.companyDescription?.trim() || 'Non spécifié',
        sector: dataToUse.sector?.trim() || 'Non spécifié',
        mainProduct: dataToUse.mainProduct?.trim() || 'Non spécifié',
        idealClient: dataToUse.idealClient?.trim() || 'Non spécifié',
        country: dataToUse.country?.trim() || 'Non spécifié',
        mainObjective: dataToUse.mainObjective?.trim() || 'Non spécifié',
        platform: dataToUse.platform && dataToUse.platform.trim() !== '' ? dataToUse.platform.trim() : null,
      };

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ strategyType: 'complete', formData: cleanFormData }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.removeItem(DRAFT_KEY);
        localStorage.removeItem(PENDING_STRATEGY_KEY);
        setHasDraft(false);
        router.push(`/dashboard/strategies/${data.strategyId}`);
      } else {
        if (response.status === 500) {
          setShowServiceError(true);
          setIsGenerating(false);
          await loadCreditsBalance();
          return;
        }

        let errorMsg = data.error || 'Erreur lors de la génération';
        if (data.creditsBalance !== undefined) errorMsg += `\n\nSolde : ${data.creditsBalance} crédits`;
        alert(errorMsg);
        setIsGenerating(false);
        await loadCreditsBalance();
      }
    } catch {
      alert('Erreur de connexion au serveur.');
      setIsGenerating(false);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    await executeGeneration(formData);
  };

  const updateFormData = (updates: Partial<FormData>) =>
    setFormData((prev) => ({ ...prev, ...updates }));

  const renderStep = () => {
    // ✅ Écran de redirection vers Chariow
    if (isRedirectingToCheckout) {
      return (
        <div className="flex min-h-[400px] flex-col items-center justify-center px-4">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-[#6366F1]/20 blur-2xl animate-pulse" />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] shadow-lg">
              <CreditCard className="h-10 w-10 text-white animate-pulse" />
            </div>
          </div>
          <h3 className="mt-6 text-lg font-semibold text-[#111827]">Redirection vers le paiement sécurisé</h3>
          <p className="mt-2 text-sm text-slate-500 text-center max-w-md">
            Vous allez être redirigé vers notre partenaire de paiement pour finaliser votre commande.
          </p>
          <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin" />
            Préparation en cours...
          </div>
        </div>
      );
    }

    if (isGenerating) return <LoadingGeneration strategyType="complete" />;
    
    if (showSummary) {
      return (
        <Summary
          formData={formData}
          creditsBalance={safeBalance}
          generationCost={generationCost}
          onGenerate={handleOpenPreGeneration}
          onEditStep={(step) => {
            setShowSummary(false);
            setCurrentStep(step);
          }}
          isGenerating={isGenerating}
          currency={currency}
          isAuthenticated={isAuthenticated === true}
        />
      );
    }

    switch (currentStep) {
      case 1: return <Step1Company formData={formData} updateFormData={updateFormData} />;
      case 2: return <Step2Offer formData={formData} updateFormData={updateFormData} currency={currency} />;
      case 3: return <Step3Audience formData={formData} updateFormData={updateFormData} />;
      case 4: return <Step4Market formData={formData} updateFormData={updateFormData} />;
      case 5: return <Step5Objective formData={formData} updateFormData={updateFormData} />;
      case 6: return <Step6Campaign formData={formData} updateFormData={updateFormData} currency={currency} />;
      case 7: return <Step7Creative formData={formData} updateFormData={updateFormData} />;
      case 8: return <Step8Context formData={formData} updateFormData={updateFormData} />;
      default: return null;
    }
  };

  const showSpinner = !initialLoadDone && !creditsLoaded;

  // ✅ Si on est en train de rediriger vers Chariow, on affiche UNIQUEMENT l'écran de redirection
  if (isRedirectingToCheckout) {
    return (
      <div className="min-h-screen bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            {renderStep()}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
        <BackButton href={isAuthenticated ? "/dashboard" : "/"} label={isAuthenticated ? "Retour au dashboard" : "Retour à l'accueil"} />

        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-semibold text-[#111827] sm:text-xl">
              {isGenerating ? 'Génération en cours' : showSummary ? 'Résumé' : 'Nouvelle stratégie complète'}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
              {isGenerating
                ? 'Veuillez patienter...'
                : showSummary
                ? 'Vérifiez les informations avant de lancer la génération.'
                : 'Construisez une stratégie détaillée adaptée à votre entreprise.'}
            </p>
          </div>

          {isAuthenticated && (
            <button
              onClick={() => loadCreditsBalance()}
              disabled={showSpinner}
              aria-busy={refreshingCredits && !initialLoadDone}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 transition-colors ${
                creditsLoaded
                  ? safeBalance === 0
                    ? 'border-red-300 bg-red-50 text-red-700'
                    : badgeStyle
                  : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              {showSpinner ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Wallet className="h-3.5 w-3.5" />
              )}
              <span className="text-[11px] font-bold">
                {creditsLoaded ? safeBalance : '—'}
              </span>
              <span className="text-[10px] opacity-80">
                {creditsLoaded && safeBalance > 1 ? 'crédits' : 'crédit'}
              </span>
            </button>
          )}
        </div>

        {isNewFreeUser && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
            <Gift className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-emerald-900">
                Bienvenue sur MakeItAds !
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-emerald-800">
                Vous disposez de <strong>{safeBalance} crédits offerts</strong> pour découvrir notre plateforme. Générez votre première stratégie et explorez toutes les fonctionnalités de MIA.
              </p>
            </div>
          </div>
        )}

        {hasExhaustedCredits && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-3.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-red-900">
                Crédits épuisés
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-red-800">
                Vous avez utilisé tous vos crédits. Passez à un plan supérieur ou rechargez pour continuer à générer des stratégies.
              </p>
              <Link href="/dashboard/pricing" className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#6366F1] px-3.5 py-1.5 text-[11px] font-semibold text-white">
                Voir les plans <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        )}

        {isAuthenticated && creditsLoaded && !isGenerating && !showSummary && alertLevel !== 'normal' && !hasExhaustedCredits && currentPlan !== 'free' && (
          <div className={`mb-5 flex items-start gap-3 rounded-xl border p-3.5 ${alertLevel === 'critical' ? 'border-red-200 bg-red-50/70' : 'border-amber-200 bg-amber-50/70'}`}>
            {alertLevel === 'attention' ? (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            )}
            <div className="min-w-0 flex-1">
              <p className={`text-xs font-semibold ${alertLevel === 'attention' ? 'text-amber-900' : 'text-red-900'}`}>
                {alertLevel === 'critical' ? 'Crédits critiques' : 'Fin de vos crédits proche'}
              </p>
              <p className={`mt-0.5 text-[11px] leading-relaxed ${alertLevel === 'attention' ? 'text-amber-800' : 'text-red-800'}`}>
                {`Il vous reste ${creditsPercent}% de vos crédits.`}
              </p>
              {alertLevel === 'critical' && (
                <Link href="/dashboard/pricing" className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#6366F1] px-3.5 py-1.5 text-[11px] font-semibold text-white">
                  Voir les plans <ArrowRight className="h-3 w-3" />
                </Link>
              )}
            </div>
          </div>
        )}

        {hasDraft && !showSummary && !isGenerating && (
          <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/60 px-3.5 py-2.5">
            <p className="text-[11px] text-indigo-900">Un brouillon est en cours.</p>
            <button onClick={resetDraft} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3 py-1 text-[10px] font-semibold text-indigo-700">
              <RotateCcw className="h-3 w-3" /> Réinitialiser
            </button>
          </div>
        )}

        {supabaseError && (
          <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            {supabaseError}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-8">
            <MiaMobileBubble 
              currentStep={currentStep} 
              formData={formData as unknown as Record<string, string>} 
            />

            {!showSummary && !isGenerating && (
              <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Type de stratégie</p>
                    <h2 className="mt-0.5 text-sm font-semibold text-[#111827]">Mode de génération</h2>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#6366F1]/20 bg-[#6366F1]/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6366F1] shadow-sm mt-0.5">
                    {isAuthenticated ? currentPlan : 'Visiteur'}
                  </span>
                </div>
                <div className="rounded-xl border-2 border-[#6366F1]/20 bg-[#6366F1]/5 px-3 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-[#6366F1]">Stratégie complète</p>
                    <p className="text-[10px] text-[#6366F1]/80 mt-0.5">Analyse détaillée, scripts et budget</p>
                  </div>
                  <span className="text-sm font-bold text-[#6366F1]">{CREDIT_COSTS.STRATEGIE_COMPLETE} crédits</span>
                </div>
              </div>
            )}

            {!showSummary && !isGenerating && (
              <WizardProgress currentStep={currentStep} totalSteps={totalSteps} />
            )}

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              {renderStep()}
            </div>

            {!showSummary && !isGenerating && (
              <div className="flex items-center justify-between gap-3 mt-5">
                <button
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold disabled:opacity-40 sm:text-sm"
                >
                  ← Retour
                </button>
                <div className="flex items-center gap-3">
                  <span className="hidden text-[10px] text-slate-500 sm:inline sm:text-xs">
                    Étape {currentStep}/{totalSteps}
                  </span>
                  <button
                    onClick={handleNext}
                    className="rounded-full bg-[#6366F1] px-4 py-2 text-xs font-bold text-white shadow-sm sm:text-sm"
                  >
                    {currentStep === totalSteps ? 'Voir le résumé →' : 'Continuer →'}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-4">
            <MiaAssistantPanel 
              currentStep={currentStep} 
              formData={formData as unknown as Record<string, string>} 
              isGenerating={isGenerating}
            />
          </div>
        </div>
      </div>

      <PreGenerationModal
        isOpen={showPreGeneration}
        onClose={() => setShowPreGeneration(false)}
        onContinue={handleConfirmPreGeneration}
        plan={currentPlan}
        strategyType="complete"
        creditsBalance={safeBalance}
      />

      <UnlockStrategyModal 
        isOpen={showUnlockModal} 
        onClose={() => setShowUnlockModal(false)} 
      />

      <ConversionModal
        isOpen={showConversionModal}
        onClose={() => setShowConversionModal(false)}
      />

      {showServiceError && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="bg-amber-50 px-6 py-8 text-center border-b border-amber-100">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                <AlertTriangle className="h-8 w-8 text-amber-600" />
              </div>
              <h2 className="text-lg font-bold text-[#0F172A]">Service momentanément indisponible</h2>
            </div>
            <div className="p-6 text-center space-y-4">
              <p className="text-sm leading-relaxed text-slate-600">
                En raison d&apos;une maintenance imprévue de la part de nos partenaires technologiques, la génération automatique de stratégies est momentanément indisponible.
              </p>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
                <p className="text-xs font-semibold text-[#0F172A] mb-2">Nous tenons à vous rassurer :</p>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    Votre compte et vos crédits sont en sécurité.
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    Si une génération était en cours, <strong>aucun crédit n&apos;a été débité</strong>.
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-2 pt-2">
                <a href="mailto:support@makeitads.pro" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#6366F1] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5558e6]">
                  <MessageSquare className="h-4 w-4" />
                  Contacter le support
                </a>
                <button onClick={() => setShowServiceError(false)} className="w-full rounded-full px-4 py-3 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700">
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}