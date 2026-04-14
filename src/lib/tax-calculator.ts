import { ACRE_REDUCTION, ACTIVITIES } from "./tax-constants";
import type { Purchase, TaxInputs, TaxResult } from "@/types";

export function computeVatOnPurchase(purchase: Purchase): number {
  if (purchase.vatRate <= 0) return 0;
  const ht = purchase.amountTTC / (1 + purchase.vatRate);
  return purchase.amountTTC - ht;
}

export function sumDeductibleVat(purchases: Purchase[]): number {
  return purchases.reduce((acc, p) => acc + computeVatOnPurchase(p), 0);
}

function getThresholdWarning(
  revenue: number,
  microCeiling: number,
  vatBase: number,
  vatMajored: number,
  vatLiable: boolean,
): string | null {
  if (revenue > microCeiling) {
    return `Chiffre d'affaires supérieur au plafond micro-entreprise (${microCeiling.toLocaleString(
      "fr-FR",
    )} €). Vous basculez au régime réel.`;
  }
  if (!vatLiable && revenue > vatMajored) {
    return `Vous dépassez le seuil majoré de franchise en base de TVA (${vatMajored.toLocaleString(
      "fr-FR",
    )} €) : vous devenez redevable de la TVA dès le jour du dépassement.`;
  }
  if (!vatLiable && revenue > vatBase) {
    return `Vous dépassez le seuil de base de franchise en base de TVA (${vatBase.toLocaleString(
      "fr-FR",
    )} €) : vous resterez en franchise cette année, mais deviendrez redevable au 1er janvier suivant.`;
  }
  return null;
}

export function calculateTaxes(inputs: TaxInputs, purchases: Purchase[]): TaxResult {
  const activity = ACTIVITIES[inputs.activity];
  const revenue = Math.max(0, inputs.revenueHT);

  const acreMultiplier = inputs.acre ? 1 - ACRE_REDUCTION : 1;
  const socialContributions = revenue * activity.socialRate * acreMultiplier;
  const cfp = revenue * activity.cfpRate;

  const incomeTaxLiberatoire = inputs.liberatoire
    ? revenue * activity.liberatoireRate
    : null;

  const taxableIncome = revenue * (1 - activity.micAbatement);

  const vatCollected = inputs.vatLiable ? revenue * 0.2 : 0;
  const vatDeductible = inputs.vatLiable ? sumDeductibleVat(purchases) : 0;
  const vatDue = Math.max(0, vatCollected - vatDeductible);

  const totalMandatory =
    socialContributions + cfp + (incomeTaxLiberatoire ?? 0) + vatDue;
  const netAfterMandatory = revenue - totalMandatory;
  const effectiveRate = revenue > 0 ? totalMandatory / revenue : 0;

  return {
    activity,
    revenueHT: revenue,
    socialContributions,
    cfp,
    incomeTaxLiberatoire,
    taxableIncome,
    totalMandatory,
    netAfterMandatory,
    effectiveRate,
    vatCollected,
    vatDeductible,
    vatDue,
    vatLiable: inputs.vatLiable,
    thresholdWarning: getThresholdWarning(
      revenue,
      activity.microCeiling,
      activity.vatBaseThreshold,
      activity.vatMajoredThreshold,
      inputs.vatLiable,
    ),
  };
}
