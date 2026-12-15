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

  const mailtoBody = `Bonjour l'équipe MakeItAds,

Je souhaite rejoindre le programme partenaire MakeItAds afin de recommander votre plateforme à mon réseau.

Voici quelques informations me concernant :
- Prénom et nom : ${firstName || ''}
- Adresse email associée à mon compte MakeItAds : ${userEmail || ''}
- Pays :
- Activité ou profession :
- Audience ou réseau :
- Canaux de recommandation envisagés :

Je serais heureux de recevoir les informations concernant les conditions de participation.

Cordialement,
${firstName || '[Votre nom]'}`;

  const mailtoLink = `mailto:support@makeitads.pro?subject=${encodeURIComponent('Candidature au programme partenaire MakeItAds')}&body=${encodeURIComponent(mailtoBody)}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <BackButton href="/dashboard" label="Retour au dashboard" />
      
      {/* ✅ 1. EN-TÊTE SUR LE FOND (Hors des cartes blanches) */}
      <div className="mb-8 mt-2">
        <h1 className="text-2xl sm:text-3xl font-bold leading-tight text-[var(--dash-title)]">
          Faites grandir votre réseau.<br />
          <span className="text-[#F4511E]">Gagnez grâce à vos recommandations.</span>
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[var(--dash-muted)] max-w-2xl leading-relaxed">
          Recommandez MakeItAds aux entrepreneurs. Chaque souscription payante éligible générée via votre lien vous rapporte une commission récurrente de 20 %.
        </p>
      </div>

      <ReferralClient 
        referralCode={referralCode}
        partnerStatus={partnerStatus}
        firstName={firstName}
        userEmail={userEmail}
        stats={stats}
        mailtoLink={mailtoLink}
      />
    </div>
  );
}