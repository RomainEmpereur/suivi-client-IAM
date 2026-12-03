-- Décision 0037 : langue de rédaction des livrables, par client ('fr' par défaut, 'en' pour un client anglophone).
ALTER TABLE clients ADD COLUMN deliverable_language TEXT NOT NULL DEFAULT 'fr';
