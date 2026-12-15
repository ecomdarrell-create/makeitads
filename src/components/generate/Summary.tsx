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
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F4511E]">
              <Layers className="h-4 w-4 text-white" />
            </div>
            <h3 className="text-sm font-bold text-[#050A2B]">Récapitulatif du brief</h3>
          </div>
          <span className="text-[10px] font-medium text-[#475569]">Survolez pour modifier</span>
        </div>

        <div className="space-y-2">
          <SummaryRow step={1} icon={<Building2 className="h-4 w-4" />} label="Entreprise" value={formData.companyName || 'Non renseigné'} subValue={formData.sector || ''} onEdit={onEditStep} />
          <SummaryRow step={2} icon={<Target className="h-4 w-4" />} label="Offre" value={formData.mainProduct || 'Non renseigné'} subValue={formData.whyChooseYou ? `Atout : ${formData.whyChooseYou}` : ''} onEdit={onEditStep} />
          <SummaryRow step={3} icon={<Crosshair className="h-4 w-4" />} label="Audience" value={formData.idealClient || 'Non renseigné'} subValue={formData.country ? `Zone : ${formData.country}` : ''} onEdit={onEditStep} />
          <SummaryRow step={5} icon={<Target className="h-4 w-4" />} label="Objectif" value={formData.mainObjective || 'Non renseigné'} onEdit={onEditStep} />
          {formData.platform && (
            <SummaryRow step={6} icon={<Globe2 className="h-4 w-4" />} label="Campagne" value={`Plateforme : ${formData.platform}`} subValue={formData.totalBudget ? `Budget : ${formatMoney(formData.totalBudget)} ${currencySymbol}` : `Budget journalier : ${formatMoney(formData.dailyBudget)} ${currencySymbol}`} onEdit={onEditStep} />
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1238]">
            <Wallet className="h-4 w-4 text-white" />
          </div>
          <h3 className="text-sm font-bold text-[#050A2B]">Détails de la génération</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#475569]">Coût de cette stratégie</span>
            <span className="text-sm font-bold text-[#050A2B]">{generationCost} crédits</span>
          </div>
          
          <div className="h-px w-full bg-gray-100" />

          <div className="flex items-center justify-between">
            <span className="text-xs text-[#475569]">Solde actuel</span>
            <span className="text-sm font-bold text-[#050A2B]">{creditsBalance} crédits</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-gray-50 p-3">
            <span className="text-xs font-semibold text-[#475569]">Solde après génération</span>
            <span className={`text-sm font-bold ${!canAfford ? 'text-red-600' : isLowBalance ? 'text-amber-600' : 'text-emerald-600'}`}>
              {remainingCredits} crédits
            </span>
          </div>
        </div>

        {!isAuthenticated && (
          <div className="mt-4 rounded-xl border border-[#F4511E]/20 bg-orange-50 p-3">
            <p className="text-[11px] leading-relaxed text-[#D93A10]">
              <strong>Mode visiteur :</strong> Cliquez sur "Débloquer ma stratégie" ci-dessous pour choisir votre formule et accéder à votre stratégie complète.
            </p>
          </div>
        )}

        {isAuthenticated && !canAfford && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50/50 p-3">
            <p className="text-[11px] leading-relaxed text-red-700">
              Solde insuffisant. <Link href="/dashboard/credits/recharge" className="font-semibold underline hover:text-red-800">Recharger mes crédits</Link> ou <Link href="/dashboard/pricing" className="font-semibold underline hover:text-red-800">voir les abonnements</Link>.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onEditStep(7)} 
          disabled={isGenerating}
          style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
          className="inline-flex items-center justify-center gap-2 rounded-full px-6 h-[42px] text-sm font-semibold transition-colors hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          Revenir en arrière
        </button>

        <button
          type="button"
          onClick={onGenerate}
          disabled={isGenerating || (isAuthenticated && !canAfford)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F4511E] px-6 h-[42px] text-sm font-bold text-white shadow-md shadow-[#F4511E]/25 transition-all hover:bg-[#D93A10] hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
        >
          {!isAuthenticated ? (
            <>Débloquer ma stratégie</>
          ) : !canAfford ? (
            <><Lock className="h-4 w-4 shrink-0" />Crédits insuffisants</>
          ) : isGenerating ? (
            <><Sparkles className="h-4 w-4 animate-pulse shrink-0" />Génération en cours...</>
          ) : (
            <>Générer ma stratégie</>
          )}
        </button>
      </div>
    </motion.div>
  );
}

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
    <div className="group flex items-start gap-4 rounded-xl border border-transparent p-3 transition-all hover:bg-gray-50 hover:border-gray-100">
      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4511E] text-white">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">{label}</p>
          <button
            onClick={() => onEdit(step)}
            className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-[#F4511E] opacity-0 transition-all group-hover:opacity-100 hover:bg-orange-50"
          >
            <Pencil className="h-3 w-3" />
            Modifier
          </button>
        </div>
        <p className="mt-1 break-words text-sm font-medium leading-relaxed text-[#050A2B]">{value}</p>
        {subValue && (
          <p className="mt-1 break-words text-xs leading-relaxed text-[#475569]">{subValue}</p>
        )}
      </div>
    </div>
  );
}