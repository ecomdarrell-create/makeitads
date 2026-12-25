'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Trash2,
  X,
  AlertTriangle,
  Calendar,
  Zap,
  FileText,
  ArrowRight,
} from 'lucide-react';
import { StatRing } from '@/components/dashboard/StatRing';
import { BrandLoader } from '@/components/ui/BrandLoader'; // ✅ NOUVEL IMPORT

interface Strategy {
  id: string;
  title: string;
  type: string;
  platform: string | null;
  status: string;
  credits_cost: number;
  created_at: string;
}

interface Props {
  strategies: Strategy[];
}

type TypeFilter = 'all' | 'flash' | 'complete';
type SortOption = 'recent' | 'oldest' | 'title';

export function StrategiesClient({ strategies }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [sort, setSort] = useState<SortOption>('recent');
  const [deleteTarget, setDeleteTarget] = useState<Strategy | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localStrategies, setLocalStrategies] = useState(strategies);

  const stats = useMemo(() => {
    const flash = localStrategies.filter((s) => s.type === 'flash').length;
    const complete = localStrategies.filter((s) => s.type === 'complete').length;
    return { flash, complete, total: localStrategies.length };
  }, [localStrategies]);

  const filtered = useMemo(() => {
    let result = [...localStrategies];

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter((s) => s.title.toLowerCase().includes(q));
    }

    if (typeFilter !== 'all') {
      result = result.filter((s) => s.type === typeFilter);
    }

    if (sort === 'recent') {
      result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    } else if (sort === 'oldest') {
      result.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
    } else if (sort === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [localStrategies, search, typeFilter, sort]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setError(null);

    try {
      const res = await fetch(`/api/strategies/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (data.success) {
        setLocalStrategies((prev) => prev.filter((s) => s.id !== deleteTarget.id));
        setDeleteTarget(null);
        router.refresh();
      } else {
        setError(data.error || 'Erreur lors de la suppression');
      }
    } catch {
      setError('Erreur réseau');
    } finally {
      setDeleting(false);
    }
  };

  if (localStrategies.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-gray-200 bg-white p-8 sm:p-12 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
      >
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50">
            <FileText className="h-6 w-6 text-[#F4511E]" />
          </div>
          <h2 className="mb-2 text-base font-semibold text-[#050A2B]">
            Votre espace stratégique est prêt
          </h2>
          <p className="mb-6 text-xs leading-relaxed text-[#475569] sm:text-sm">
            Vous n&apos;avez encore créé aucune stratégie. Lancez votre premier
            diagnostic pour obtenir une analyse personnalisée de votre activité.
          </p>
          <Link
            href="/dashboard/generate"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F4511E] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#F4511E]/20 transition-all hover:bg-[#D93A10] hover:scale-[1.02]"
          >
            Créer ma première stratégie
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      {/* STATS */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          <StatRing value={stats.total} max={Math.max(stats.total, 10)} label="Total" unit="Stratégies" color="#050A2B" size={80} strokeWidth={6} />
          <StatRing value={stats.flash} max={Math.max(stats.total, 10)} label="Flash" unit="Diagnostics" color="#10B981" size={80} strokeWidth={6} />
          <StatRing value={stats.complete} max={Math.max(stats.total, 10)} label="Complètes" unit="Stratégies" color="#F4511E" size={80} strokeWidth={6} />
        </div>
      </div>

      {/* RECHERCHE + FILTRES */}
      <div className="rounded-2xl border border-gray-200 bg-white p-3 sm:p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom..."
            className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-9 text-xs text-[#050A2B] outline-none transition-all focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#050A2B]">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <FilterChip active={typeFilter === 'all'} onClick={() => setTypeFilter('all')} label={`Tous (${localStrategies.length})`} />
            <FilterChip active={typeFilter === 'flash'} onClick={() => setTypeFilter('flash')} label={`Flash (${stats.flash})`} />
            <FilterChip active={typeFilter === 'complete'} onClick={() => setTypeFilter('complete')} label={`Complètes (${stats.complete})`} />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-[11px] text-[#050A2B] outline-none transition-all focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20"
          >
            <option value="recent">Plus récentes</option>
            <option value="oldest">Plus anciennes</option>
            <option value="title">Titre (A-Z)</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">{error}</div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white/50 p-8 text-center">
          <p className="text-xs text-[#475569]">Aucune stratégie ne correspond à vos critères.</p>
          <button
            onClick={() => { setSearch(''); setTypeFilter('all'); }}
            className="mt-3 text-[11px] font-semibold text-[#F4511E] hover:underline"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filtered.map((strategy, index) => {
            const cleanTitle = strategy.title.replace(/^(IA\s*[-:]\s*|🤖\s*|🤖\s*IA\s*[-:]\s*)/i, '').trim();

            return (
              <motion.div
                key={strategy.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.02 }}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:shadow-lg hover:border-gray-300"
              >
                <Link href={`/dashboard/strategies/${strategy.id}`} className="block p-4">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h3 className="mb-1.5 break-words text-sm font-semibold leading-snug text-[#050A2B]">
                        {cleanTitle}
                      </h3>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                            strategy.type === 'flash'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                              : 'bg-orange-50 text-[#D93A10] border-orange-200'
                          }`}
                        >
                          {strategy.type === 'flash' ? (
                            <><Zap className="h-2.5 w-2.5" />Diagnostic</>
                          ) : (
                            <><FileText className="h-2.5 w-2.5" />Complète</>
                          )}
                        </span>
                        {strategy.platform && (
                          <span className="text-[10px] text-[#475569]">{strategy.platform}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                    <div className="flex items-center gap-3 text-[10px] text-[#475569]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(strategy.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                      <span className="opacity-50">•</span>
                      <span className="text-[#050A2B]">{strategy.credits_cost} crédit{strategy.credits_cost > 1 ? 's' : ''}</span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#F4511E] transition-colors group-hover:underline">
                      Voir
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setDeleteTarget(strategy);
                  }}
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg bg-transparent text-gray-300 opacity-0 transition-all hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
                  aria-label="Supprimer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* MODAL DE SUPPRESSION */}
      <AnimatePresence>
        {deleteTarget && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !deleting && setDeleteTarget(null)}
              className="fixed inset-0 z-[300] bg-slate-900/40 backdrop-blur-sm"
            />
            <div className="fixed inset-0 z-[301] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
              >
                <div className="p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                  </div>
                  <h3 className="mb-1.5 text-sm font-semibold text-[#050A2B]">
                    Supprimer cette stratégie ?
                  </h3>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    Vous êtes sur le point de supprimer{' '}
                    <strong className="text-[#050A2B]">&laquo;&nbsp;{deleteTarget.title}&nbsp;&raquo;</strong>.
                    Cette action est irréversible.
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-gray-100 bg-gray-50 px-5 py-4">
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(null)}
                    disabled={deleting}
                    style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
                    className="rounded-full px-4 py-2 text-xs font-semibold transition-colors hover:bg-gray-900 disabled:opacity-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={deleting}
                    className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
                  >
                    {/* ✅ REMPLACEMENT DU LOADER GÉNÉRIQUE PAR LE BRAND LOADER DISCRET */}
                    {deleting ? (
                      <><BrandLoader size="sm" className="text-white" />Suppression</>
                    ) : (
                      <><Trash2 className="h-3.5 w-3.5" />Supprimer</>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterChip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors ${
        active
          ? 'border-orange-200 bg-orange-50 text-[#D93A10]'
          : 'border-gray-200 bg-white text-[#475569] hover:bg-gray-50'
      }`}
    >
      {label}
    </button>
  );
}