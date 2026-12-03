import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// ═══════════════════════════════════════════════════════════
// SCHÉMA DE VALIDATION DES DONNÉES REÇUES
// ═══════════════════════════════════════════════════════════

const RequestSchema = z.object({
  step: z.number().min(1).max(8),
  // ✅ CORRECTION ZOD V4 : z.record nécessite maintenant 2 arguments (clé, valeur)
  formData: z.record(z.string(), z.string()).optional().default({}),
});

const ResponseSchema = z.object({
  advice: z.string(),
  tip: z.string(),
  examples: z.array(z.string()).optional(),
});

// ═══════════════════════════════════════════════════════════
// PROMPTS SPÉCIFIQUES À CHAQUE ÉTAPE
// ═══════════════════════════════════════════════════════════

const STEP_PROMPTS: Record<number, string> = {
  1: `ÉTAPE 1 — ENTREPRISE
Analyse les informations sur l'entreprise (nom, description, secteur, âge, taille).
Si la description est vague, suggère d'ajouter des éléments concrets (produit phare, client typique, particularité).
Si le secteur est précisé, identifie 1 levier marketing adapté.`,

  2: `ÉTAPE 2 — OFFRE
Analyse le produit, le prix, la marge, les arguments différenciants.
Si l'offre manque de clarté, suggère de préciser le bénéfice principal.
Identifie 1 angle commercial à privilégier en fonction du positionnement.`,

  3: `ÉTAPE 3 — AUDIENCE
Analyse le client idéal, la démographie, la localisation, les motivations et objections.
Si l'audience est trop large, suggère de la segmenter.
Identifie 1 canal publicitaire particulièrement adapté à cette audience.`,

  4: `ÉTAPE 4 — MARCHÉ
Analyse la concurrence, le positionnement et la zone géographique.
Si la concurrence est forte, suggère un angle différenciant.
Identifie 1 opportunité de marché exploitable.`,

  5: `ÉTAPE 5 — OBJECTIF
Analyse l'objectif principal, le chiffre visé et le délai.
Si l'objectif n'est pas chiffré, suggère de le rendre mesurable.
Vérifie la cohérence entre l'objectif et les étapes précédentes.`,

  6: `ÉTAPE 6 — CAMPAGNE
Analyse la plateforme choisie, le budget, la durée et les KPIs actuels.
Si le budget est faible, suggère de concentrer les efforts sur 1 seule plateforme.
Vérifie la cohérence entre la plateforme et l'audience cible.`,

  7: `ÉTAPE 7 — CRÉATIF
Analyse le ton, les messages, les arguments et les contenus disponibles.
Si les messages manquent de variété, suggère 2 angles créatifs différents.
Identifie 1 format créatif à privilégier pour l'audience cible.`,

  8: `ÉTAPE 8 — CONTEXTE
Analyse les contraintes, la saisonnalité et les informations complémentaires.
Si des contraintes importantes existent, suggère des adaptations.
Vérifie la cohérence globale de toutes les informations précédentes.`,
};

// ═══════════════════════════════════════════════════════════
// SYSTÈME DE FALLBACK (CONSEILS PRÉDÉFINIS SI DEEPSEEK ÉCHOUE)
// ═══════════════════════════════════════════════════════════

const FALLBACK_ADVICE: Record<number, { advice: string; tip: string; examples?: string[] }> = {
  1: {
    advice: 'Prends le temps de bien décrire ton activité. Plus les informations sont précises, plus MIA pourra calibrer ta stratégie avec finesse.',
    tip: 'Ajoute un exemple concret de client que tu as déjà servi.',
    examples: ['Ex : "Je vends des sacs en cuir faits main à des femmes actives de 28-45 ans à Dakar."'],
  },
  2: {
    advice: 'Ton offre doit être irrésistible. Mets en avant le bénéfice principal que ton client va retirer, pas juste les caractéristiques.',
    tip: 'Utilise la formule : "Grâce à [mon produit], vous pourrez [bénéfice concret]".',
    examples: ['Mauvais : "Je vends des formations." ✅ Bon : "Grâce à ma formation, vous maîtriserez Facebook Ads en 7 jours."'],
  },
  3: {
    advice: 'Un ciblage trop large = budget dilué. Identifie précisément qui est ton client idéal et où il se trouve.',
    tip: 'Pense en termes de "jour" : que fait cette personne dans une journée type ?',
    examples: ['Ex : "Femmes 30-45 ans, entrepreneures, actives sur Instagram, intéressées par le développement personnel."'],
  },
  4: {
    advice: 'Connaître ta concurrence est une force. Identifie 2-3 concurrents directs et comprends ce qu\'ils font bien… et mal.',
    tip: 'Repère le "trou" dans leur positionnement que tu peux occuper.',
    examples: ['Ex : "Mes concurrents sont chers et impersonnels. Moi, je propose un accompagnement humain à prix accessible."'],
  },
  5: {
    advice: 'Un objectif flou produit une stratégie floue. Définis un objectif chiffré, mesurable et daté.',
    tip: 'Utilise la formule SMART : Spécifique, Mesurable, Atteignable, Réaliste, Temporel.',
    examples: ['Ex : "Générer 50 leads qualifiés d\'ici 3 mois avec un budget de 150.000 FCFA."'],
  },
  6: {
    advice: 'Ne disperse pas ton budget sur trop de plateformes. Choisis 1 ou 2 canaux maximum là où ton audience est vraiment présente.',
    tip: 'Si ton audience est jeune et visuelle, privilégie TikTok ou Instagram. Si elle est B2B, pense LinkedIn.',
    examples: ['Ex : "Budget 100.000 FCFA → Concentre 80% sur Meta Ads, 20% sur TikTok en test."'],
  },
  7: {
    advice: 'Les 3 premières secondes de ta pub décident de tout. Prépare plusieurs variantes de hooks pour tester ce qui convertit.',
    tip: 'Teste toujours 3 angles différents : émotionnel, rationnel, et preuve sociale.',
    examples: ['Ex : Hook émotionnel : "Tu en as marre de jeter ton argent par les fenêtres ?"'],
  },
  8: {
    advice: 'Les contraintes sont des informations stratégiques. Précise-les pour que MIA adapte la stratégie à ta réalité.',
    tip: 'Mentionne toute saisonnalité, événement ou lancement à venir qui pourrait impacter ta campagne.',
    examples: ['Ex : "Je lance une nouvelle collection en mars, budget concentré sur cette période."'],
  },
};

// ═══════════════════════════════════════════════════════════
// FONCTION D'APPEL À DEEPSEEK
// ═══════════════════════════════════════════════════════════

async function callDeepSeek(systemPrompt: string, userPrompt: string): Promise<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  const model = process.env.DEEPSEEK_MODEL || 'deepseek-chat';

  if (!apiKey) {
    throw new Error('DEEPSEEK_API_KEY non configurée');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
        max_tokens: 400,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Erreur DeepSeek (${response.status})`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
  } catch (error) {
    clearTimeout(timeout);
    throw error;
  }
}

function cleanJsonResponse(response: string): string {
  let cleaned = response.trim();
  if (cleaned.startsWith('```json')) cleaned = cleaned.slice(7);
  else if (cleaned.startsWith('```')) cleaned = cleaned.slice(3);
  if (cleaned.endsWith('```')) cleaned = cleaned.slice(0, -3);
  return cleaned.trim();
}

// ═══════════════════════════════════════════════════════════
// HANDLER PRINCIPAL
// ═══════════════════════════════════════════════════════════

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = RequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Données invalides', details: validation.error.message },
        { status: 400 }
      );
    }

    const { step, formData } = validation.data;

    // Construction du prompt système
    const systemPrompt = `Tu es MIA, l'assistante marketing intelligente de MakeItAds, spécialisée dans la publicité pour les entrepreneurs africains.

RÈGLES ABSOLUES :
1. Réponds UNIQUEMENT en JSON valide, sans texte avant ni après.
2. Utilise le tutoiement, un ton direct, chaleureux et professionnel.
3. Pas de jargon creux. Sois concrète et actionnable.
4. Ton conseil doit être directement lié aux informations fournies par l'utilisateur.
5. Maximum 80 mots au total.

STRUCTURE JSON ATTENDUE :
{
  "advice": "Conseil principal (1-2 phrases maximum)",
  "tip": "Astuce concrète (1 phrase)",
  "examples": ["exemple 1", "exemple 2"]
}

Le tableau "examples" est optionnel. Si tu n'as pas d'exemple pertinent, ne l'inclus pas.

${STEP_PROMPTS[step]}`;

    // Construction du prompt utilisateur
    const userPrompt = `Informations saisies par l'utilisateur à cette étape :\n${JSON.stringify(formData, null, 2)}\n\nAnalyse ces informations et donne ta recommandation.`;

    // Appel à DeepSeek
    try {
      const response = await callDeepSeek(systemPrompt, userPrompt);
      const cleaned = cleanJsonResponse(response);
      const parsed = JSON.parse(cleaned);
      const validated = ResponseSchema.parse(parsed);

      return NextResponse.json({
        advice: validated.advice,
        tip: validated.tip,
        examples: validated.examples || [],
        source: 'deepseek',
      });
    } catch (aiError) {
      // Fallback sur conseils prédéfinis si DeepSeek échoue
      console.warn('[MIA] DeepSeek indisponible, utilisation du fallback:', aiError);
      const fallback = FALLBACK_ADVICE[step];
      return NextResponse.json({
        ...fallback,
        source: 'fallback',
      });
    }
  } catch (error) {
    console.error('[MIA] Erreur critique:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}