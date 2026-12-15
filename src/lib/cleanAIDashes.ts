/**
 * Nettoie les tirets longs (—, –) dans les réponses IA pour respecter la charte MakeItAds.
 * - Les intervalles de nombres deviennent "X à Y"
 * - Les numéros de titre suivis d'un tiret deviennent "X. Titre"
 * - Les tirets entre des mots deviennent des virgules
 * - Ne touche JAMAIS aux traits d'union des mots composés ni aux listes Markdown.
 */
export function cleanAIDashes(text: string): string {
  if (!text) return text;

  return text
    // 1. Intervalles de nombres : "5 – 10" -> "5 à 10"
    .replace(/(\d+)\s*[–—]\s*(\d+)/g, '$1 à $2')
    // 2. Numéro de titre suivi d'un tiret : "1 — Titre" -> "1. Titre"
    .replace(/(^|\n)(\d+)\s*[–—]\s+/g, '$1$2. ')
    // 3. Tiret entre des mots (entouré d'espaces) : "mot — autre" -> "mot, autre"
    .replace(/(?<=[a-zA-ZÀ-ÿ0-9])\s+[–—]\s+(?=[a-zA-ZÀ-ÿ0-9])/g, ', ')
    // 4. Tiret collé entre des mots (rare mais possible) : "mot—autre" -> "mot, autre"
    .replace(/(?<=[a-zA-ZÀ-ÿ0-9])[–—](?=[a-zA-ZÀ-ÿ0-9])/g, ', ');
}