import { createClient } from '@/lib/supabase/server';
import { redirect, notFound } from 'next/navigation';
import { BackButton } from '@/components/ui/BackButton';
import { StrategyResult } from '@/components/strategy/StrategyResult';
import { DownloadPDFButton } from '@/components/strategy/pdf/DownloadPDFButton';
import { normalizePlanId, PLAN_LABELS } from '@/config/pricing.config';
import type { PlanTier } from '@/config/strategy-sections.config';

interface StrategyPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function StrategyPage({ params }: StrategyPageProps) {
  const { id } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: strategy } = await supabase
    .from('strategies')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single();

  if (!strategy) notFound();

  const { data: profile } = await supabase
    .from('profiles')
    .select('plan, first_name')
    .eq('id', user.id)
    .maybeSingle();

  const isAdmin = user.email === 'ecomdarrell@gmail.com';
  const normalizedPlan = normalizePlanId(profile?.plan);
  const userPlan: PlanTier = isAdmin
    ? 'enterprise'
    : (normalizedPlan as PlanTier);

  const planLabel = PLAN_LABELS[userPlan] || 'Démo';

  const userName =
    profile?.first_name ||
    user.email?.split('@')[0] ||
    'Utilisateur';

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <BackButton href="/dashboard/strategies" label="Retour aux stratégies" />

      {/* En-tête du rapport */}
      <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="mb-2 text-xl font-bold text-[#050A2B] sm:text-2xl">
              {strategy.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
              <span className="inline-flex items-center rounded-full bg-orange-50 px-2.5 py-1 font-semibold text-[#D93A10] border border-orange-200">
                {strategy.type === 'flash' ? 'Diagnostic Flash' : 'Stratégie Complète'}
              </span>
              {strategy.platform && (
                <>
                  <span className="text-gray-300">•</span>
                  <span className="font-medium text-[#050A2B]">{strategy.platform}</span>
                </>
              )}
              <span className="text-gray-300">•</span>
              <span>
                Généré le {new Date(strategy.created_at).toLocaleDateString('fr-FR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
          </div>

          <div className="shrink-0">
            <DownloadPDFButton
              strategy={{
                title: strategy.title,
                type: strategy.type,
                platform: strategy.platform,
                created_at: strategy.created_at,
                data: strategy.data,
              }}
              userPlan={userPlan}
              planLabel={planLabel}
              userName={userName}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <main className="lg:col-span-12">
          <StrategyResult
            strategy={strategy}
            strategyType={strategy.type}
            userPlan={userPlan}
          />
        </main>
      </div>
    </div>
  );
}