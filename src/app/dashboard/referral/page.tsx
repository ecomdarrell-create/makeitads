import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { BackButton } from '@/components/ui/BackButton';
import { ensureUserProfile } from '@/lib/profiles/ensure-profile';
import { ReferralClient } from './ReferralClient';

export default async function ReferralPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) redirect('/login');
  await ensureUserProfile(user);

  let referralCode: string | null = null;
  let partnerStatus = 'none';
  let firstName: string | null = null;
  let userEmail: string | null = user.email ?? null;

  try {
    const { data: profile } = await supabase
      .from('profiles')
      .select('referral_code, partner_status, first_name, email')
      .eq('id', user.id)
      .maybeSingle();

    if (profile) {
      referralCode = profile.referral_code || null;
      partnerStatus = profile.partner_status || 'none';
      firstName = profile.first_name || null;
      userEmail = profile.email ?? user.email ?? null;
    }
  } catch (e) {
    console.warn('Erreur lecture profil partenaire:', e);
  }

  let stats = { pending: 0, available: 0, paid: 0, totalReferees: 0 };
  try {
    const { data: commissions } = await supabase
      .from('partner_commissions')
      .select('status, commission_amount_fcfa, referee_id')
      .eq('partner_id', user.id);

    if (commissions) {
      stats.pending = commissions.filter(c => ['pending', 'validated'].includes(c.status)).reduce((sum, c) => sum + (c.commission_amount_fcfa || 0), 0);
      stats.available = commissions.filter(c => ['available', 'paying'].includes(c.status)).reduce((sum, c) => sum + (c.commission_amount_fcfa || 0), 0);
      stats.paid = commissions.filter(c => c.status === 'paid').reduce((sum, c) => sum + (c.commission_amount_fcfa || 0), 0);
      stats.totalReferees = new Set(commissions.map(c => c.referee_id)).size;
    }
  } catch (e) {
    console.warn('Erreur lecture commissions:', e);
  }

  return (
    // ✅ Correction : Fond lavande pâle pour cohérence avec le Dashboard
    <div className="min-h-screen" style={{ backgroundColor: "var(--ml-bg)" }}>
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <BackButton href="/dashboard" label="Retour au dashboard" />
        <ReferralClient 
          referralCode={referralCode}
          partnerStatus={partnerStatus}
          firstName={firstName}
          userEmail={userEmail}
          stats={stats}
        />
      </div>
    </div>
  );
}