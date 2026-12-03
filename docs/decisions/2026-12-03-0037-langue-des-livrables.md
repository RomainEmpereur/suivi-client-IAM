# Décision 0037 — Langue des livrables par client

**Date** : 3 décembre 2026 · **Demande** : Romain (client Sequesto, livrables attendus en anglais)

## Décision
- Nouvelle colonne `clients.deliverable_language` (`fr` par défaut, `en`), migration `0028_langue_livrables`.
- Réglée par l'agence dans la fiche client (« Langue des livrables ») ; le client ne la voit pas et ne peut pas la changer.
- Si `en`, `languageDirective()` (`packages/domain/src/language.ts`) ajoute en tête des briefs robot une consigne prioritaire : tout ce qui est rendu est rédigé en anglais. Couvre le delivery (étapes 0 à 9), les optimisations (même `buildBrief`) et les analyses de campagnes (champ `instructions`), donc aussi le texte des rapports, pré-rempli depuis les recommandations.
- Le master prompt, les briefs et l'interface de l'espace restent en français. Les formats imposés (blocs html, repères OBSIDIAN, schémas JSON, sévérités) ne changent pas.
- En `fr`, aucun brief ne change.

## Hors périmètre
Traduction de l'interface client ; module Prospects (vue agence seule).
