import type { ActivityDefinition, ActivityType } from "@/types";

/**
 * Taux et seuils officiels 2026 (URSSAF / service-public.fr).
 * Sources vérifiées : urssaf.fr, economie.gouv.fr, legisocial.fr.
 * Mise à jour : janvier 2026.
 */
export const TAX_YEAR = 2026;

export const ACTIVITIES: Record<ActivityType, ActivityDefinition> = {
  vente: {
    id: "vente",
    label: "Vente de marchandises (BIC)",
    description:
      "Achat/revente, vente à consommer sur place, prestations d'hébergement (hôtels, meublés de tourisme classés).",
    socialRate: 0.123,
    cfpRate: 0.001,
    liberatoireRate: 0.01,
    microCeiling: 188_700,
    vatBaseThreshold: 85_000,
    vatMajoredThreshold: 93_500,
    micAbatement: 0.71,
  },
  services_bic: {
    id: "services_bic",
    label: "Prestations de services commerciales/artisanales (BIC)",
    description: "Services relevant des BIC : artisans, commerçants prestataires.",
    socialRate: 0.212,
    cfpRate: 0.003,
    liberatoireRate: 0.017,
    microCeiling: 77_700,
    vatBaseThreshold: 37_500,
    vatMajoredThreshold: 41_250,
    micAbatement: 0.5,
  },
  services_bnc: {
    id: "services_bnc",
    label: "Professions libérales non réglementées (BNC)",
    description:
      "Consultants, développeurs, coachs, rédacteurs et autres activités libérales non affiliées à la CIPAV.",
    socialRate: 0.261,
    cfpRate: 0.002,
    liberatoireRate: 0.022,
    microCeiling: 77_700,
    vatBaseThreshold: 37_500,
    vatMajoredThreshold: 41_250,
    micAbatement: 0.34,
  },
  liberal_cipav: {
    id: "liberal_cipav",
    label: "Professions libérales réglementées (CIPAV)",
    description:
      "Professions listées à l'article L.640-1 (architectes, géomètres, psychologues, moniteurs de ski…).",
    socialRate: 0.232,
    cfpRate: 0.002,
    liberatoireRate: 0.022,
    microCeiling: 77_700,
    vatBaseThreshold: 37_500,
    vatMajoredThreshold: 41_250,
    micAbatement: 0.34,
  },
};

/**
 * Abattement ACRE : 50 % sur les cotisations sociales la 1re année civile d'activité.
 * À partir du 1er juillet 2026, l'abattement passe à 25 % (taux réduit de 75 %).
 */
export const ACRE_REDUCTION = 0.5;

/**
 * Seuil du revenu fiscal de référence (N-2) par part pour accéder au versement libératoire en 2026.
 */
export const LIBERATOIRE_RFR_CEILING = 29_315;

export const VAT_RATES = [
  { label: "20 % (taux normal)", value: 0.2 },
  { label: "10 % (taux intermédiaire)", value: 0.1 },
  { label: "5,5 % (taux réduit)", value: 0.055 },
  { label: "2,1 % (taux super réduit)", value: 0.021 },
  { label: "0 % (exonéré)", value: 0 },
];
