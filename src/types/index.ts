export type ActivityType = "vente" | "services_bic" | "services_bnc" | "liberal_cipav";

export interface ActivityDefinition {
  id: ActivityType;
  label: string;
  description: string;
  socialRate: number;
  cfpRate: number;
  liberatoireRate: number;
  microCeiling: number;
  vatBaseThreshold: number;
  vatMajoredThreshold: number;
  micAbatement: number;
}

export interface Purchase {
  id: string;
  label: string;
  amountTTC: number;
  vatRate: number;
  date: string;
}

export interface TaxInputs {
  activity: ActivityType;
  revenueHT: number;
  acre: boolean;
  liberatoire: boolean;
  vatLiable: boolean;
}

export interface TaxResult {
  activity: ActivityDefinition;
  revenueHT: number;
  socialContributions: number;
  cfp: number;
  incomeTaxLiberatoire: number | null;
  taxableIncome: number;
  totalMandatory: number;
  netAfterMandatory: number;
  effectiveRate: number;
  vatCollected: number;
  vatDeductible: number;
  vatDue: number;
  vatLiable: boolean;
  thresholdWarning: string | null;
}
