/** Décision 0037 : langue de rédaction des livrables d'un client. L'interface de l'espace reste en français. */
export const DELIVERABLE_LANGUAGES = ['fr', 'en'] as const;
export type DeliverableLanguage = (typeof DELIVERABLE_LANGUAGES)[number];

export const DELIVERABLE_LANGUAGE_LABEL: Record<DeliverableLanguage, string> = { fr: 'Français', en: 'Anglais' };

export function deliverableLanguage(v: unknown): DeliverableLanguage {
  return v === 'en' ? 'en' : 'fr';
}

/**
 * Consigne jointe en tête des briefs (delivery, optimisations, analyses). Vide pour le français :
 * les briefs existants ne changent pas.
 */
export function languageDirective(v: unknown): string {
  if (deliverableLanguage(v) !== 'en') return '';
  return [
    '## LANGUE DU LIVRABLE : ANGLAIS (prioritaire)',
    "Ce client reçoit tous ses livrables en anglais. Les consignes, le master prompt et le brief restent en français, " +
      "mais tout ce que tu rends est rédigé en anglais (titres, intertitres, textes, scripts, publicités, emails, landing, " +
      'synthèses et recommandations), dans un anglais professionnel et naturel, pas une traduction mot à mot.',
    "- Les citations du client (onboarding, transcriptions) restent dans leur langue d'origine, entre guillemets ; ajoute la traduction anglaise entre crochets si elles ne sont pas déjà en anglais.",
    '- Les noms propres, le mécanisme nommé retenu et les noms de produits ne se traduisent pas, sauf si le brief en donne une version anglaise.',
    '- Montants et dates au format anglais (€2,000 ; 8 January 2027). Les règles, garde-fous et formats imposés (blocs ```html, repères OBSIDIAN, schéma JSON, sévérités) restent inchangés : seules les clés et valeurs techniques demandées en français restent en français.',
  ].join('\n');
}
