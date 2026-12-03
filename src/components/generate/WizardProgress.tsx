'use client';

interface WizardProgressProps {
  currentStep: number;
  totalSteps: number;
  isSaving?: boolean; // Optionnel : pour afficher "Enregistrement..."
}

const stepLabels = [
  'Entreprise',
  'Offre',
  'Audience',
  'Marché',
  'Objectif',
  'Campagne',
  'Créatif',
  'Contexte',
];

export function WizardProgress({ currentStep, totalSteps, isSaving = false }: WizardProgressProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="mb-6 space-y-3">
      {/* En-tête : Étape et Sauvegarde */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#6366F1]">
          Étape {currentStep} sur {totalSteps}
        </span>
        {isSaving ? (
          <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#64748B]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6366F1] opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6366F1]"></span>
            </span>
            Enregistrement...
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#16A34A]">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Modifications enregistrées
          </span>
        )}
      </div>

      {/* Barre de progression */}
      <div className="relative h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-[#6366F1] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Labels des étapes (visible uniquement sur desktop) */}
      <div className="hidden md:flex justify-between pt-1">
        {stepLabels.map((label, index) => (
          <div
            key={index}
            className={`flex-1 text-center text-[10px] font-medium transition-colors duration-300 ${
              index + 1 <= currentStep ? 'text-[#6366F1]' : 'text-[#94A3B8]'
            }`}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}