'use client';

import { motion } from 'framer-motion';
import {
  Building2,
  Target,
  Globe2,
  Crosshair,
  Layers,
  Wallet,
  Sparkles,
  ArrowLeft,
  Lock,
  Pencil,
} from 'lucide-react';
import Link from 'next/link';
import type { FormData } from './types';
import { getCurrencySymbol, normalizeCurrency } from '@/lib/currency';

interface SummaryProps {
  formData: FormData;
  creditsBalance: number;
  generationCost: number;
  onGenerate: () => void;
  onEditStep: (stepNumber: number) => void;
  isGenerating: boolean;
  currency?: string;
  isAuthenticated?: boolean;
}

export function Summary({
  formData,
  creditsBalance,
  generationCost,
  onGenerate,
  onEditStep,
  isGenerating,
  currency = 'XOF',
  isAuthenticated = false,
}: SummaryProps) {
  const remainingCredits = Math.max(0, creditsBalance - generationCost);
  const canAfford = creditsBalance >= generationCost;
  const isLowBalance = remainingCredits > 0 && remainingCredits < 5;
  const currencySymbol = getCurrencySymbol(normalizeCurrency(currency));

  const formatMoney = (amount: number | string | undefined): string => {
    if (amount === undefined || amount === null || amount === '') return '';
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    if (!Number.isFinite(num)) return String(amount);
    return num.toLocaleString('fr-FR');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* ═══════════════════════════════════════ */}
      {/* RÉCAPITULATIF DU BRIEF */}
      {/* ═══════════════════════════════════════ */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#6366F1]" />
            <h3 className="text-sm font-bold text-[#111827]">Récapitulatif du brief</h3>
          </div>
          <span className="text-[10px] font-medium text-[#64748B]">Survolez pour modifier</span>
        </div>

        <div className="space-y-2">
          <SummaryRow
            step={1}
            icon={<Building2 className="h-4 w-4" />}
            label="Entreprise"
            value={formData.companyName || 'Non renseigné'}
            subValue={formData.sector || ''}
            onEdit={onEditStep}
          />
          <SummaryRow
            step={2}
            icon={<Target className="h-4 w-4" />}
            label="Offre"
            value={formData.mainProduct || 'Non renseigné'}
            subValue={formData.whyChooseYou ? `Atout : ${formData.whyChooseYou}` : ''}
            onEdit={onEditStep}
          />
          <SummaryRow
            step={3}
            icon={<Crosshair className="h-4 w-4" />}
            label="Audience"
            value={formData.idealClient || 'Non renseigné'}
            subValue={formData.country ? `Zone : ${formData.country}` : ''}
            onEdit={onEditStep}
          />
          <SummaryRow
            step={5}
            icon={<Target className="h-4 w-4" />}
            label="Objectif"
            value={formData.mainObjective || 'Non renseigné'}
            onEdit={onEditStep}
          />
          {formData.platform && (
            <SummaryRow
              step={6}
              icon={<Globe2 className="h-4 w-4" />}
              label="Campagne"
              value={`Plateforme : ${formData.platform}`}
              subValue={
                formData.totalBudget
                  ? `Budget : ${formatMoney(formData.totalBudget)} ${currencySymbol}`
                  : `Budget journalier : ${formatMoney(formData.dailyBudget)} ${currencySymbol}`
              }
              onEdit={onEditStep}
            />
          )}
        </div>
      </div>

      {/* ═══════════════════════════════════════ */}
      {/* COÛT DE LA GÉNÉRATION */}
      {/* ═══════════════════════════════════════ */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Wallet className="h-4 w-4 text-[#6366F1]" />
          <h3 className="text-sm font-bold text-[#111827]">Détails de la génération</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#64748B]">Coût de cette stratégie</span>
            <span className="text-sm font-bold text-[#111827]">{generationCost} crédits</span>
          </div>
          
          <div className="h-px w-full bg-slate-100" />

          <div className="flex items-center justify-between">
            <span className="text-xs text-[#64748B]">Solde actuel</span>
            <span className="text-sm font-bold text-[#111827]">{creditsBalance} crédits</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#F8FAFC] p-3">
            <span className="text-xs font-semibold text-[#64748B]">Solde après génération</span>
            <span className={`text-sm font-bold ${!canAfford ? 'text-red-600' : isLowBalance ? 'text-amber-600' : 'text-emerald-600'}`}>
              {remainingCredits} crédits
            </span>
          </div>
        </div>

        {/* Message pour les visiteurs */}
        {!isAuthenticated && (
          <div className="mt-4 rounded-xl border border-[#6366F1]/20 bg-[#6366F1]/5 p-3">
            <p className="text-[11px] leading-relaxed text-[#6366F1]">
              <strong>Mode visiteur :</strong> Cliquez sur "Débloquer ma stratégie" ci-dessous pour choisir votre formule et accéder à votre stratégie complète.
            </p>
          </div>
        )}

        {/* Message pour les connectés avec solde insuffisant */}
        {isAuthenticated && !canAfford && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50/50 p-3">
            <p className="text-[11px] leading-relaxed text-red-700">
              Solde insuffisant. <Link href="/dashboard/credits/recharge" className="font-semibold underline hover:text-red-800">Recharger mes crédits</Link> ou <Link href="/dashboard/pricing" className="font-semibold underline hover:text-red-800">voir les abonnements</Link>.
            </p>
          </div>
        )}
      </div>

      {/* ═══════════════════════════════════════ */}
      {/* ACTIONS (BOUTONS EN PASTILLE, EMPILÉS SUR MOBILE) */}
      {/* ═══════════════════════════════════════ */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onEditStep(7)} 
          disabled={isGenerating}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 h-[42px] text-sm font-semibold text-[#111827] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          Revenir en arrière
        </button>

        <button
          type="button"
          onClick={onGenerate}
          disabled={isGenerating || (isAuthenticated && !canAfford)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] px-6 h-[42px] text-sm font-bold text-white shadow-md shadow-[#6366F1]/25 transition-all hover:bg-[#5558e6] hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
        >
          {!isAuthenticated ? (
            <>
              Débloquer ma stratégie
            </>
          ) : !canAfford ? (
            <>
              <Lock className="h-4 w-4 shrink-0" />
              Crédits insuffisants
            </>
          ) : isGenerating ? (
            <>
              <Sparkles className="h-4 w-4 animate-pulse shrink-0" />
              Génération en cours...
            </>
          ) : (
            <>
              Générer ma stratégie
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}

// ============================================
// SOUS-COMPOSANT : LIGNE DE RÉCAPITULATIF
// ============================================
function SummaryRow({
  step,
  icon,
  label,
  value,
  subValue,
  onEdit,
}: {
  step: number;
  icon: React.ReactNode;
  label: string;
  value: string;
  subValue?: string;
  onEdit: (step: number) => void;
}) {
  return (
    <div className="group flex items-start gap-4 rounded-xl border border-transparent p-3 transition-all hover:bg-[#F8FAFC] hover:border-slate-100">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#6366F1]/10 text-[#6366F1]">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            {label}
          </p>
          <button
            onClick={() => onEdit(step)}
            className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-[#6366F1] opacity-0 transition-all group-hover:opacity-100 hover:bg-[#6366F1]/10"
          >
            <Pencil className="h-3 w-3" />
            Modifier
          </button>
        </div>
        <p className="mt-1 break-words text-sm font-medium leading-relaxed text-[#111827]">
          {value}
        </p>
        {subValue && (
          <p className="mt-1 break-words text-xs leading-relaxed text-[#64748B]">
            {subValue}
          </p>
        )}
      </div>
    </div>
  );
}