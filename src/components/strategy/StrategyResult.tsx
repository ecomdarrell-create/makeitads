'use client';

import { useState } from 'react';
import {
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Lock,
  ArrowRight,
  AlertTriangle,
  Target,
} from 'lucide-react';
import {
  getSectionsForStrategy,
  isSectionLocked,
  PLAN_LABELS,
  type PlanTier,
  type SectionConfig,
} from '@/config/strategy-sections.config';
import { InsightsSection } from './InsightsSection';
import { PrioritiesSection } from './PrioritiesSection';
import { ActionPlanSection } from './ActionPlanSection';
import UpgradeModal from './UpgradeModal';

interface StrategyResultProps {
  strategy: any;
  strategyType: 'flash' | 'complete';
  userPlan: PlanTier;
}

function cleanMarkdown(text: string): string {
  if (!text) return '';
  return text
    .replace(/\*\*\*([^*]+)\*\*\*/g, '$1')
    .replace(/(?<!\*)\*(?!\*)([^*\n]+?)\*(?!\*)/g, '$1')
    .replace(/(?<!\w)_([^_\n]+?)_(?!\w)/g, '$1')
    .replace(/\*/g, '')
    .replace(/(?<!\w)_(?!\w)/g, '')
    .replace(/`/g, '')
    .replace(/^#{1,6}\s+/gm, '');
}

function renderRichText(text: string): React.ReactNode {
  if (!text) return null;
  const normalized = text.replace(/\*\*\*([^*]+)\*\*\*/g, '**$1**');
  const lines = normalized.split('\n');

  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={lineIdx}>
        {parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            const innerText = cleanMarkdown(part.slice(2, -2));
            if (!innerText) return null;
            return <strong key={i} className="font-bold text-[#F4511E]">{innerText}</strong>;
          }
          const cleaned = cleanMarkdown(part);
          if (!cleaned) return null;
          return <span key={i}>{cleaned}</span>;
        })}
        {lineIdx < lines.length - 1 && <br />}
      </span>
    );
  });
}

interface CircularGaugeProps {
  value: number;
  max?: number;
  label: string;
  sublabel?: string;
  color: string;
  unit?: string;
}

function CircularGauge({ value, max = 100, label, sublabel, color, unit }: CircularGaugeProps) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(Math.max(value / max, 0), 1);
  const dash = circumference * pct;
  const gap = circumference - dash;

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-24 w-24">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="#F1F5F9" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${gap}`}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold leading-none text-[#050A2B]">{value}</span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-wide text-gray-400">{unit || `/ ${max}`}</span>
        </div>
      </div>
      <p className="mt-3 text-sm font-semibold text-[#050A2B]">{label}</p>
      {sublabel && <p className="mt-0.5 text-center text-xs text-[#475569]">{sublabel}</p>}
    </div>
  );
}

function getPreparationColor(score: number): string {
  if (score >= 75) return '#10B981';
  if (score >= 50) return '#F59E0B';
  if (score >= 25) return '#F97316';
  return '#EF4444';
}

function getOpportunityData(level: string): { value: number; color: string; label: string } {
  const normalized = (level || '').toLowerCase().trim();
  if (normalized.includes('élev') || normalized.includes('elev')) return { value: 100, color: '#10B981', label: 'Élevée' };
  if (normalized.includes('moyen')) return { value: 60, color: '#F59E0B', label: 'Moyenne' };
  if (normalized.includes('faible')) return { value: 30, color: '#EF4444', label: 'Faible' };
  return { value: 50, color: '#64748B', label: level || '—' };
}

interface ExecutiveSummaryData {
  synthese?: string;
  preparation?: number;
  opportunite?: string;
  risque_principal?: string;
  priorite?: string;
}

function ExecutiveSummary({ summary }: { summary: ExecutiveSummaryData }) {
  const preparation = Math.round(summary?.preparation ?? 0);
  const preparationColor = getPreparationColor(preparation);
  const opportunity = getOpportunityData(summary?.opportunite || '');

  return (
    <div id="section-executive-summary" className="mb-4 space-y-4">
      {summary?.synthese && (
        <div className="rounded-xl border border-orange-100 bg-orange-50 p-4 sm:p-5">
          <div className="mb-3 flex items-center gap-2">
            <h3 className="text-sm font-bold text-[#050A2B]">Synthèse exécutive</h3>
          </div>
          <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
            {renderRichText(summary.synthese)}
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <CircularGauge value={preparation} max={100} label="Préparation" sublabel="Maturité" color={preparationColor} unit="/ 100" />
        </div>
        <div className="col-span-2 sm:col-span-1 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex h-full flex-col items-center justify-center pt-2">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">Opportunité</p>
            <span className={`text-2xl font-bold ${opportunity.value >= 80 ? 'text-emerald-600' : opportunity.value >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
              {opportunity.label}
            </span>
            <span className="mt-1 text-xs text-[#475569]">Potentiel marché</span>
          </div>
        </div>
        <div className="col-span-2 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Risque principal</p>
          </div>
          <p className="text-sm leading-relaxed text-amber-900">
            {summary.risque_principal ? renderRichText(summary.risque_principal) : 'Aucun risque identifié.'}
          </p>
        </div>
        <div className="col-span-2 rounded-xl border border-orange-200 bg-orange-50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Target className="h-4 w-4 text-[#F4511E]" />
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#D93A10]">Priorité immédiate</p>
          </div>
          <p className="text-sm font-medium leading-relaxed text-[#050A2B]">
            {summary.priorite ? renderRichText(summary.priorite) : 'Aucune priorité définie.'}
          </p>
        </div>
      </div>
    </div>
  );
}

interface SegmentationItem {
  nom_segment?: string;
  villes?: string[];
  ages?: string;
  interets?: string[];
  comportements?: string[];
  budget_conseille?: number;
  pourcentage_budget?: number;
}

function SegmentationContent({ items }: { items: SegmentationItem[] }) {
  if (!Array.isArray(items) || items.length === 0) return <p className="text-xs text-[#475569]">Aucune segmentation générée.</p>;
  return (
    <div className="space-y-3">
      {items.map((seg, i) => (
        <div key={i} className="rounded-lg border border-gray-100 bg-gray-50 p-3 sm:p-4">
          <div className="mb-2 flex items-start justify-between gap-2">
            <h4 className="text-xs font-bold text-[#050A2B] sm:text-sm">{seg.nom_segment || `Segment ${i + 1}`}</h4>
            {typeof seg.pourcentage_budget === 'number' && (
              <span className="shrink-0 rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#D93A10]">
                {seg.pourcentage_budget}%
              </span>
            )}
          </div>
          <div className="space-y-1.5 text-xs leading-relaxed text-[#475569]">
            {seg.villes && seg.villes.length > 0 && (
              <p><span className="font-semibold text-[#050A2B]">Villes :</span> {seg.villes.join(', ')}</p>
            )}
            {seg.ages && (
              <p><span className="font-semibold text-[#050A2B]">Âges :</span> {seg.ages}</p>
            )}
            {seg.interets && seg.interets.length > 0 && (
              <p><span className="font-semibold text-[#050A2B]">Intérêts :</span> {seg.interets.join(', ')}</p>
            )}
            {seg.comportements && seg.comportements.length > 0 && (
              <p><span className="font-semibold text-[#050A2B]">Comportements :</span> {seg.comportements.join(', ')}</p>
            )}
            {typeof seg.budget_conseille === 'number' && seg.budget_conseille > 0 && (
              <p><span className="font-semibold text-[#050A2B]">Budget conseillé :</span> <span className="font-bold text-[#F4511E]">{seg.budget_conseille.toLocaleString('fr-FR')}</span></p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

interface AdSetItem {
  nom_ensemble?: string;
  objectif?: string;
  budget_journalier?: number;
  audience_cible?: string;
  nombre_creatives?: number;
  creatives?: string[];
  duree_recommandee?: string;
  placement?: string[];
}

function AdSetsContent({ items }: { items: AdSetItem[] }) {
  if (!Array.isArray(items) || items.length === 0) return <p className="text-xs text-[#475569]">Aucun ensemble publicitaire généré.</p>;
  return (
    <div className="space-y-3">
      {items.map((ad, i) => (
        <div key={i} className="rounded-lg border border-gray-100 bg-gray-50 p-3 sm:p-4">
          <div className="mb-2 flex items-start justify-between gap-2">
            <h4 className="text-xs font-bold text-[#050A2B] sm:text-sm">{ad.nom_ensemble || `Ensemble ${i + 1}`}</h4>
            {typeof ad.budget_journalier === 'number' && ad.budget_journalier > 0 && (
              <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                {ad.budget_journalier.toLocaleString('fr-FR')} / jour
              </span>
            )}
          </div>
          <div className="space-y-1.5 text-xs leading-relaxed text-[#475569]">
            {ad.objectif && <p><span className="font-semibold text-[#050A2B]">Objectif :</span> {ad.objectif}</p>}
            {ad.audience_cible && <p><span className="font-semibold text-[#050A2B]">Audience :</span> {ad.audience_cible}</p>}
            {ad.creatives && ad.creatives.length > 0 && (
              <div>
                <span className="font-semibold text-[#050A2B]">Créatives ({ad.nombre_creatives || ad.creatives.length}) :</span>
                <ul className="mt-1 space-y-0.5 pl-4">
                  {ad.creatives.map((c, j) => <li key={j} className="list-disc">{c}</li>)}
                </ul>
              </div>
            )}
            {ad.placement && ad.placement.length > 0 && <p><span className="font-semibold text-[#050A2B]">Placements :</span> {ad.placement.join(', ')}</p>}
            {ad.duree_recommandee && <p><span className="font-semibold text-[#050A2B]">Durée recommandée :</span> {ad.duree_recommandee}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export function StrategyResult({ strategy, strategyType, userPlan }: StrategyResultProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [copiedItems, setCopiedItems] = useState<string[]>([]);
  const [upgradeModal, setUpgradeModal] = useState<{ isOpen: boolean; targetPlan: PlanTier; sectionTitle?: string }>({ isOpen: false, targetPlan: 'pro' });

  const data = strategy.data || strategy;
  const sections = getSectionsForStrategy(strategyType);

  const availableSections = sections.filter((s) => !isSectionLocked(userPlan, s) && data[s.id] !== undefined);
  const lockedSections = sections.filter((s) => isSectionLocked(userPlan, s));

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => (prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId]));
  };

  const copyToClipboard = (text: string, itemId: string) => {
    const cleanText = text.replace(/\*\*/g, '').replace(/\*/g, '').replace(/_/g, '');
    navigator.clipboard.writeText(cleanText);
    setCopiedItems((prev) => [...prev, itemId]);
    setTimeout(() => setCopiedItems((prev) => prev.filter((id) => id !== itemId)), 2000);
  };

  const readinessScore = data.executive_summary?.preparation ?? 50;

  const navItems = [
    ...(data.executive_summary ? [{ id: 'executive-summary', title: 'Résumé exécutif' }] : []),
    ...availableSections,
  ];

  const handleNavClick = (id: string) => {
    const el = document.getElementById(`section-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (!expandedSections.includes(id) && id !== 'executive-summary') {
        toggleSection(id);
      }
    }
  };

  return (
    <div className="space-y-6">
      {navItems.length > 0 && (
        <>
          <div className="overflow-x-auto pb-2 scrollbar-hide lg:hidden">
            <div className="flex gap-2">
              {navItems.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleNavClick(s.id)}
                  className="shrink-0 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-[#475569] hover:border-[#F4511E] hover:text-[#F4511E] transition-colors"
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-24 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">Sommaire du rapport</h3>
              <nav className="space-y-1">
                {navItems.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleNavClick(s.id)}
                    className="w-full text-left rounded-lg px-3 py-2 text-sm text-[#475569] hover:bg-orange-50 hover:text-[#F4511E] transition-colors"
                  >
                    {s.title}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </>
      )}

      <div className="space-y-4">
        {data.salutation && (
          <div className="rounded-xl border border-orange-100 bg-orange-50 p-4 sm:p-5">
            <p className="text-sm font-medium leading-relaxed text-[#050A2B] sm:text-base">
              {renderRichText(data.salutation)}
            </p>
          </div>
        )}

        {data.executive_summary && <ExecutiveSummary summary={data.executive_summary} />}

        {!data.executive_summary && (
          <div id="section-preparation" className="mb-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[#050A2B]">Niveau de préparation</h3>
            </div>
            <div className="flex justify-center pt-2">
              <CircularGauge value={readinessScore} max={100} label="Préparation" color={getPreparationColor(readinessScore)} unit="/ 100" />
            </div>
          </div>
        )}

        {data.insights && <InsightsSection insights={data.insights} />}
        {data.priorities && <PrioritiesSection priorities={data.priorities} />}
        {data.action_plan && <ActionPlanSection plan={data.action_plan} />}

        {availableSections
          .filter((s) => !['executive_summary', 'insights', 'priorities', 'action_plan', 'salutation'].includes(s.id))
          .map((section) => (
            <SectionRenderer
              key={section.id}
              section={section}
              userPlan={userPlan}
              data={data}
              isExpanded={expandedSections.includes(section.id)}
              onToggle={() => toggleSection(section.id)}
              copiedItems={copiedItems}
              onCopy={copyToClipboard}
            />
          ))}

        {lockedSections.length > 0 && (
          <>
            <div className="relative flex items-center gap-3 pt-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">Sections avancées</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>
            <p className="text-center text-xs leading-relaxed text-[#475569]">
              Ces sections sont disponibles dans les plans supérieurs pour étendre votre stratégie.
            </p>
            {lockedSections.map((section) => (
              <LockedSection
                key={section.id}
                section={section}
                onUpgradeClick={(targetPlan, sectionTitle) => setUpgradeModal({ isOpen: true, targetPlan, sectionTitle })}
              />
            ))}
          </>
        )}
      </div>

      <UpgradeModal
        isOpen={upgradeModal.isOpen}
        onClose={() => setUpgradeModal({ ...upgradeModal, isOpen: false })}
        currentPlan={PLAN_LABELS[userPlan]}
        featureName="cette section"
        limitReached="de votre plan actuel"
      />
    </div>
  );
}

interface SectionRendererProps {
  section: SectionConfig;
  userPlan: PlanTier;
  data: any;
  isExpanded: boolean;
  onToggle: () => void;
  copiedItems: string[];
  onCopy: (text: string, itemId: string) => void;
}

function SectionRenderer({ section, userPlan, data, isExpanded, onToggle, copiedItems, onCopy }: SectionRendererProps) {
  const Icon = section.icon;
  const hasContent = data[section.id] !== undefined && data[section.id] !== null;
  const content = data[section.id];

  if (!hasContent) return <EmptySection section={section} />;

  return (
    <div id={`section-${section.id}`} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all">
      <div
        role="button"
        tabIndex={0}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
        className="flex w-full cursor-pointer items-center justify-between p-4 transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4511E] focus-visible:ring-inset sm:p-5"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4511E] text-white">
            <Icon className="h-4 w-4" />
          </div>
          <h3 className="truncate text-sm font-semibold text-[#050A2B] sm:text-base">{section.title}</h3>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {typeof content === 'string' && (
            <CopyButton text={content} itemId={section.id} copiedItems={copiedItems} onCopy={onCopy} />
          )}
          {isExpanded ? <ChevronUp className="h-5 w-5 text-gray-400" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-100 bg-gray-50/50 px-4 pb-5 pt-4 sm:px-5 sm:pb-5 sm:pt-4">
          <SectionContent section={section} content={content} copiedItems={copiedItems} onCopy={onCopy} />
        </div>
      )}
    </div>
  );
}

function SectionContent({ section, content, copiedItems, onCopy }: { section: SectionConfig; content: any; copiedItems: string[]; onCopy: (text: string, itemId: string) => void }) {
  if (section.id === 'ciblage_exact' && typeof content === 'object') {
    return (
      <div className="space-y-3">
        <StructuredField label="Villes" values={content.villes} />
        <StructuredField label="Âges" values={[content.ages]} />
        <StructuredField label="Intérêts" values={content.interets} />
        <StructuredField label="Comportements" values={content.comportements} />
      </div>
    );
  }
  if (section.id === 'segmentation' && Array.isArray(content)) return <SegmentationContent items={content} />;
  if (section.id === 'ad_sets' && Array.isArray(content)) return <AdSetsContent items={content} />;

  if (section.id === 'kpis' && Array.isArray(content)) {
    return (
      <div className="space-y-2">
        {content.map((kpi: any, i: number) => (
          <div key={i} className="rounded-lg border border-gray-100 bg-white p-3 sm:p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#050A2B] sm:text-sm">{kpi.nom}</span>
              <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-[#D93A10]">{kpi.objectif}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">{renderRichText(kpi.pourquoi)}</p>
          </div>
        ))}
      </div>
    );
  }

  if ((section.id === 'scripts_whatsapp' || section.id === 'hooks') && Array.isArray(content)) {
    return (
      <div className="space-y-2.5 sm:space-y-3">
        {content.map((item: string, i: number) => (
          <div key={i} className="rounded-lg border border-gray-100 bg-white p-3 sm:p-3.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                {section.id === 'hooks' ? `Variante ${i + 1}` : `Script ${i + 1}`}
              </span>
              <CopyButton text={item} itemId={`${section.id}-${i}`} copiedItems={copiedItems} onCopy={onCopy} compact />
            </div>
            <div className="text-xs leading-relaxed text-[#050A2B] sm:text-sm">{renderRichText(item)}</div>
          </div>
        ))}
      </div>
    );
  }

  if (typeof content === 'string') {
    return <div className="text-sm leading-relaxed text-[#475569] sm:text-base">{renderRichText(content)}</div>;
  }

  return <pre className="overflow-x-auto rounded-lg bg-gray-50 p-3 text-xs text-[#475569]">{JSON.stringify(content, null, 2)}</pre>;
}

function CopyButton({ text, itemId, copiedItems, onCopy, compact = false }: { text: string; itemId: string; copiedItems: string[]; onCopy: (text: string, itemId: string) => void; compact?: boolean }) {
  const isCopied = copiedItems.includes(itemId);
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); onCopy(text, itemId); }}
      className={`inline-flex items-center gap-1 rounded border border-gray-200 bg-white font-medium text-[#475569] transition-colors hover:border-[#F4511E] hover:text-[#F4511E] ${compact ? 'px-1.5 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'}`}
    >
      {isCopied ? <><Check className="h-3 w-3 text-emerald-600" /><span className="text-emerald-600">Copié</span></> : <><Copy className="h-3 w-3" />Copier</>}
    </button>
  );
}

function StructuredField({ label, values }: { label: string; values?: string[] }) {
  if (!values || values.length === 0) return null;
  return (
    <div>
      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-500">{label}</p>
      <p className="text-xs leading-relaxed text-[#050A2B] sm:text-sm">{values.join(', ')}</p>
    </div>
  );
}

function LockedSection({ section, onUpgradeClick }: { section: SectionConfig; onUpgradeClick: (targetPlan: PlanTier, sectionTitle: string) => void }) {
  const Icon = section.icon;
  const requiredLabel = PLAN_LABELS[section.minPlan];

  return (
    <div id={`section-${section.id}`} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 p-4 sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1238] text-white">
            <Icon className="h-4 w-4" />
          </div>
          <h3 className="truncate text-sm font-semibold text-gray-500 sm:text-base">{section.title}</h3>
        </div>
        <Lock className="h-5 w-5 shrink-0 text-gray-400" />
      </div>

      <div className="relative min-h-[220px] sm:min-h-[240px] p-4 sm:p-5">
        <div className="select-none space-y-2 blur-[4px] opacity-50" aria-hidden="true">
          <div className="h-3 w-3/4 rounded bg-gray-200" />
          <div className="h-3 w-full rounded bg-gray-200" />
          <div className="h-3 w-5/6 rounded bg-gray-200" />
          <div className="h-3 w-2/3 rounded bg-gray-200" />
          <div className="h-3 w-full rounded bg-gray-200" />
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-sm rounded-xl border border-orange-200 bg-white p-5 text-center shadow-lg sm:p-6">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-orange-50">
              <Lock className="h-5 w-5 text-[#F4511E]" />
            </div>
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#F4511E]">Section verrouillée</p>
            <p className="mb-4 text-sm font-semibold text-[#050A2B]">Disponible avec le plan {requiredLabel}</p>
            <button
              type="button"
              onClick={() => onUpgradeClick(section.minPlan, section.title)}
              className="inline-flex items-center gap-2 rounded-full bg-[#F4511E] px-4 py-2 text-xs font-bold text-white shadow-md shadow-[#F4511E]/20 transition-all hover:bg-[#D93A10] hover:scale-[1.02]"
            >
              Passer au plan {requiredLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptySection({ section }: { section: SectionConfig }) {
  const Icon = section.icon;
  return (
    <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1238] text-white">
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-gray-500 sm:text-base">{section.title}</h3>
          <p className="mt-0.5 text-xs text-gray-400 sm:text-sm">Section non générée pour cette stratégie.</p>
        </div>
      </div>
    </div>
  );
}