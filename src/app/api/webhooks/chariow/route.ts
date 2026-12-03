import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import { PRICING_CONFIG, type PlanId } from '@/config/pricing.config';

const PLAN_PRICES: Record<string, number> = { pro: 10000, premium: 25000, enterprise: 100000 };

const SIGNATURE_HEADERS = ['x-chariow-signature', 'chariow-signature', 'x-webhook-signature', 'x-signature'];

// ✅ SÉCURITÉ : Mapping des IDs de produits Chariow vers les crédits (extrait de pricing.config.ts)
const CHARIOW_PRODUCT_TO_CREDITS: Record<string, number> = {
  'prd_h75k9z3s': 10,
  'prd_w4a49pog': 30,
  'prd_9oxkwnxl': 80,
};

function extractSignatureHeader(req: NextRequest): string | null {
  for (const name of SIGNATURE_HEADERS) {
    const v = req.headers.get(name);
    if (v) return v;
  }
  return null;
}

function verifyChariowSignature(rawBody: string, signatureHeader: string | null, secret: string): boolean {
  if (!signatureHeader) return false;
  let receivedSig = signatureHeader.trim();
  
  if (receivedSig.toLowerCase().startsWith('sha256=')) {
    receivedSig = receivedSig.slice(7);
  } else if (receivedSig.includes('=') && receivedSig.includes(',')) {
    const parts: Record<string, string> = {};
    receivedSig.split(',').forEach((part) => {
      const [k, v] = part.split('=');
      if (k && v) parts[k.trim()] = v.trim();
    });
    if (parts['v1']) {
      const signedPayload = parts['t'] ? `${parts['t']}.${rawBody}` : rawBody;
      const expectedSig = crypto.createHmac('sha256', secret).update(signedPayload, 'utf8').digest('hex');
      try { return crypto.timingSafeEqual(Buffer.from(expectedSig.toLowerCase(), 'utf8'), Buffer.from(parts['v1'].toLowerCase(), 'utf8')); } catch { return false; }
    }
  }
  
  const expectedSig = crypto.createHmac('sha256', secret).update(rawBody, 'utf8').digest('hex');
  try {
    const a = expectedSig.toLowerCase(), b = receivedSig.toLowerCase();
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
  } catch { return false; }
}

// ✅ SÉCURITÉ : Détection par ID de produit (infaillible) au lieu du nom
function detectRechargePackByProductId(payload: any): number | null {
  const productId = extractProductId(payload);
  if (productId && CHARIOW_PRODUCT_TO_CREDITS[productId]) {
    return CHARIOW_PRODUCT_TO_CREDITS[productId];
  }
  return null;
}

function detectPlan(payload: any): PlanId | null {
  const p = extractProductName(payload);
  if (!p) return null;
  if (/\b(elite|élite)\b/i.test(p)) return 'enterprise';
  if (/\bpremium\b/i.test(p)) return 'premium';
  if (/\bpro\b/i.test(p)) return 'pro';
  return null;
}

function extractAmountPaid(payload: any): number {
  const c = [payload?.amount, payload?.sale?.amount, payload?.data?.amount, payload?.data?.sale?.amount, payload?.total_amount];
  for (const x of c) {
    if (typeof x === 'number' && x > 0) return x;
    if (typeof x === 'string') { const parsed = parseInt(x.replace(/\D/g, ''), 10); if (parsed > 0) return parsed; }
  }
  return 0;
}

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Variables Supabase manquantes');
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

function extractEmail(payload: any): string | null {
  const c = [payload?.customer_email, payload?.email, payload?.customer?.email, payload?.data?.customer_email, payload?.data?.email];
  for (const x of c) if (typeof x === 'string' && x.includes('@')) return x.toLowerCase().trim();
  return null;
}

function extractProductName(payload: any): string | null {
  const c = [payload?.product_name, payload?.product?.name, payload?.data?.product_name, payload?.data?.product?.name];
  for (const x of c) if (typeof x === 'string' && x.trim()) return x.toLowerCase().trim();
  return null;
}

function extractProductId(payload: any): string | null {
  const c = [payload?.product_id, payload?.product?.id, payload?.data?.product_id, payload?.data?.product?.id];
  for (const x of c) if (typeof x === 'string' && x.trim()) return x.toLowerCase().trim();
  return null;
}

function extractOrderId(payload: any): string | null {
  const c = [payload?.order_id, payload?.order?.id, payload?.sale_id, payload?.data?.order_id, payload?.data?.sale_id];
  for (const x of c) { if (typeof x === 'string' && x.trim()) return x; if (typeof x === 'number') return String(x); }
  return null;
}

async function safeInsert(supabaseAdmin: any, table: string, data: any, label: string): Promise<boolean> {
  try {
    const { error } = await supabaseAdmin.from(table).insert(data);
    if (error) { console.error(`[chariow] ⚠️ Insert ${label} échoué:`, error.message); return false; }
    return true;
  } catch (e: any) { console.error(`[chariow] ⚠️ Exception insert ${label}:`, e?.message); return false; }
}

async function isOrderAlreadyProcessed(supabaseAdmin: any, orderId: string | null): Promise<boolean> {
  if (!orderId) return false;
  try {
    const { data } = await supabaseAdmin.from('revenue_transactions').select('id').eq('order_id', orderId).limit(1).maybeSingle();
    return !!data?.id;
  } catch { return false; }
}

async function createPartnerCommissionIfAny(
  supabaseAdmin: any,
  refereeId: string,
  plan: PlanId,
  amountPaidFcfa: number,
  revenueTxId: string | null
): Promise<{ commissionAmount: number; partnerId: string | null }> {
  try {
    const { data: referral } = await supabaseAdmin
      .from('referrals')
      .select('id, referrer_id')
      .eq('referee_id', refereeId)
      .eq('status', 'pending')
      .maybeSingle();

    if (!referral?.referrer_id) return { commissionAmount: 0, partnerId: null };

    const eligiblePlans = ['pro', 'premium', 'enterprise'];
    if (!eligiblePlans.includes(plan)) {
      await supabaseAdmin.from('referrals').update({ status: 'completed' }).eq('id', referral.id);
      return { commissionAmount: 0, partnerId: referral.referrer_id };
    }

    const commissionRate = 0.20;
    const commissionAmount = Math.round(amountPaidFcfa * commissionRate);

    await safeInsert(supabaseAdmin, 'partner_commissions', {
      partner_id: referral.referrer_id,
      referee_id: refereeId,
      revenue_transaction_id: revenueTxId,
      plan_id: plan,
      amount_paid_fcfa: amountPaidFcfa,
      commission_rate: commissionRate,
      commission_amount_fcfa: commissionAmount,
      status: 'pending',
    }, 'partner_commissions');

    await supabaseAdmin.from('referrals').update({ status: 'completed', rewarded_at: new Date().toISOString() }).eq('id', referral.id);

    console.log(`[chariow] ✅ Commission partenaire : ${commissionAmount} FCFA pour ${referral.referrer_id}`);
    return { commissionAmount, partnerId: referral.referrer_id };
  } catch (err: any) {
    console.error('[chariow] ⚠️ Erreur commission partenaire:', err?.message);
    return { commissionAmount: 0, partnerId: null };
  }
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const secret = process.env.CHARIOW_WEBHOOK_SECRET;
    if (!secret) return NextResponse.json({ error: 'Server misconfigured' }, { status: 500 });

    const signatureHeader = extractSignatureHeader(req);
    if (!signatureHeader || !verifyChariowSignature(rawBody, signatureHeader, secret)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    let payload: any;
    try { payload = JSON.parse(rawBody); } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }

    const email = extractEmail(payload);
    if (!email) return NextResponse.json({ error: 'No email' }, { status: 200 });

    const orderId = extractOrderId(payload);
    const supabaseAdmin = getSupabaseAdmin();

    if (await isOrderAlreadyProcessed(supabaseAdmin, orderId)) {
      return NextResponse.json({ success: true, duplicate: true, orderId }, { status: 200 });
    }

    const { data: p } = await supabaseAdmin.from('profiles').select('id, plan, credits_balance').ilike('email', email).maybeSingle();
    const userId = p?.id || null;

    const rechargeCredits = detectRechargePackByProductId(payload);
    const plan = detectPlan(payload);
    const amountPaid = extractAmountPaid(payload) || (plan ? PLAN_PRICES[plan] : 0);

    // ─── CAS A : RECHARGE (Sécurisé par ID produit et RPC atomique) ───
    if (rechargeCredits && !plan) {
      if (!userId) return NextResponse.json({ success: false, error: 'Aucun compte' }, { status: 200 });
      
      const { data: newBalance, error: rpcError } = await supabaseAdmin
        .rpc('increment_credits', { p_user_id: userId, p_amount: rechargeCredits });

      if (rpcError || !newBalance) {
         console.error('[chariow] ❌ Erreur RPC increment_credits:', rpcError);
         return NextResponse.json({ error: 'Erreur lors de la mise à jour des crédits' }, { status: 500 });
      }

      await safeInsert(supabaseAdmin, 'credit_transactions', { 
        user_id: userId, type: 'recharge', amount: rechargeCredits, balance_after: newBalance, description: `Recharge ${rechargeCredits} crédits` 
      }, 'credit_transactions');
      
      await safeInsert(supabaseAdmin, 'revenue_transactions', { 
        user_id: userId, email, plan_id: `recharge_${rechargeCredits}`, amount_fcfa: amountPaid, source: 'chariow', order_id: orderId 
      }, 'revenue_transactions');
      
      return NextResponse.json({ success: true, type: 'recharge', userId, creditsAdded: rechargeCredits, newBalance }, { status: 200 });
    }

    // ─── CAS B : ACHAT DE PLAN (Sécurisé par RPC atomique pour ne pas écraser le solde) ───
    if (plan) {
      if (!userId) return NextResponse.json({ success: false, error: 'Aucun compte' }, { status: 200 });
      
      const planConfig = PRICING_CONFIG[plan];
      const expiresAt = new Date(); 
      expiresAt.setDate(expiresAt.getDate() + 365);

      // 1. Mettre à jour le plan et la date d'expiration
      await supabaseAdmin.from('profiles').update({ 
        plan, 
        plan_expires_at: expiresAt.toISOString(), 
        updated_at: new Date().toISOString() 
      }).eq('id', userId);

      // 2. Ajouter les crédits du plan SANS écraser ceux qui restent (via RPC atomique)
      const { data: newBalance, error: rpcError } = await supabaseAdmin
        .rpc('increment_credits', { p_user_id: userId, p_amount: planConfig.monthlyCredits });

      if (rpcError) {
        console.error('[chariow] ❌ Erreur RPC increment_credits (plan):', rpcError);
      }

      await safeInsert(supabaseAdmin, 'credit_transactions', { 
        user_id: userId, type: 'purchase', amount: planConfig.monthlyCredits, balance_after: newBalance || planConfig.monthlyCredits, description: `Achat/Renouvellement plan ${plan}` 
      }, 'credit_transactions');
      
      const { data: revenueTx } = await supabaseAdmin.from('revenue_transactions').insert({
        user_id: userId, email, plan_id: plan, amount_fcfa: amountPaid, source: 'chariow', order_id: orderId
      }).select('id').single();

      const { commissionAmount, partnerId } = await createPartnerCommissionIfAny(supabaseAdmin, userId, plan, amountPaid, revenueTx?.id || null);

      return NextResponse.json({ success: true, type: 'plan', userId, plan, revenue: amountPaid, commissionAmount, partnerId }, { status: 200 });
    }

    return NextResponse.json({ success: false, error: 'Produit non reconnu' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error instanceof Error ? error.message : 'Erreur inconnue' }, { status: 200 });
  }
}

export async function GET() {
  return NextResponse.json({ status: 'ok', message: 'Webhook Chariow MakeItAds opérationnel', timestamp: new Date().toISOString() });
}