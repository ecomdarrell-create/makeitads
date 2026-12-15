import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

import { WelcomeHero } from '@/components/dashboard/WelcomeHero';
import { MiaWelcomeCard } from '@/components/dashboard/MiaWelcomeCard';
import { RecentStrategies } from '@/components/dashboard/RecentStrategies';
import { CreditCenter } from '@/components/dashboard/CreditCenter';
import { HealthScore } from '@/components/dashboard/HealthScore';
import { DashboardTour } from '@/components/dashboard/DashboardTour';
import { BackButton } from '@/components/ui/BackButton';
import { normalizePlanId } from '@/config/pricing.config';
import { ensureUserProfile } from '@/lib/profiles/ensure-profile';
import { type Currency } from '@/lib/currency';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const profile = await ensureUserProfile(user);
  const userCurrency = (profile?.currency as Currency) || 'XOF';

  const { data: strategies } = await supabase
    .from('strategies')
    .select('id, type, credits_cost, created_at, platform, title')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  const strategiesList = strategies || [];
  const recentStrategies = strategiesList.slice(0, 5);
  const totalStrategies = strategiesList.length;
  
  const flashCount = strategiesList.filter((s) => s.type === 'flash').length;
  const completeCount = strategiesList.filter((s) => s.type === 'complete').length;
  const creditsUsed = strategiesList.reduce((sum, s) => sum + (s.credits_cost || 0), 0);
  const creditsBalance = profile?.credits_balance || 0;
  const currentPlan = normalizePlanId(profile?.plan);

  return (
    <div className="px-4 py-6 space-y-6 sm:px-6 sm:py-8 sm:space-y-8 max-w-7xl mx-auto">
      <div className="hidden sm:block">
        <BackButton href="/" label="Retour à l'accueil" />
      </div>

      <WelcomeHero 
        firstName={profile?.first_name} 
        credits={creditsBalance} 
        plan={currentPlan} 
        currency={userCurrency} 
      />

      <MiaWelcomeCard />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-6">
          <RecentStrategies strategies={recentStrategies} />
        </div>

        <div className="space-y-6">
          <CreditCenter 
            balance={creditsBalance} 
            used={creditsUsed} 
            flashCount={flashCount} 
            completeCount={completeCount} 
            currency={userCurrency} 
            plan={currentPlan} 
          />
          {/* ✅ PlanFeatures a été retiré ici */}
          <HealthScore 
            score={(profile?.first_name && profile?.currency ? 50 : 0) + (totalStrategies > 0 ? 50 : 0)} 
            profileComplete={Boolean(profile?.first_name && profile?.currency)} 
            strategyCount={totalStrategies} 
          />
        </div>
      </div>

      <DashboardTour />
    </div>
  );
}