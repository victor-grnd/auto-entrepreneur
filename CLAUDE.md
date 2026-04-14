# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at http://localhost:5173
npm run build     # type-check + production build (dist/)
npm run preview   # preview the production build
npm run lint      # TypeScript type-check only (no eslint configured)
```

There are no tests configured in this project.

## Architecture

This is a single-page React + TypeScript + Vite app. State is persisted to `localStorage` via `useLocalStorage` (keys: `ae:inputs`, `ae:purchases`). All computation is pure and synchronous — no backend, no API calls.

**Data flow:**
1. `App.tsx` holds the two root state slices (`TaxInputs`, `Purchase[]`) via `useLocalStorage`.
2. On every change, `calculateTaxes(inputs, purchases)` is called inside a `useMemo` and its `TaxResult` is passed down to display components.
3. Components are read-only receivers of data + an `onChange` callback — no component owns its own state beyond the root.

**Key files:**
- `src/lib/tax-constants.ts` — single source of truth for all 2026 tax rates and thresholds. **Update here first** when rates change.
- `src/lib/tax-calculator.ts` — pure calculation functions (`calculateTaxes`, `computeVatOnPurchase`, `sumDeductibleVat`).
- `src/types/index.ts` — all shared TypeScript types.

**UI:**
- `src/components/ui/` — shadcn/ui primitives (Radix-based). Do not edit these directly.
- `src/components/RevenueForm.tsx` — form for `TaxInputs` (activity type, revenue, ACRE/libératoire/TVA toggles).
- `src/components/TaxSummary.tsx` — displays the `TaxResult` breakdown.
- `src/components/PurchasesManager.tsx` — CRUD for professional purchases + TVA deductible summary.
- `src/components/ThresholdsInfo.tsx` — static reference table for all activity thresholds and rates.

**Styling:** Tailwind CSS v4 (Vite plugin, no `tailwind.config.*`). CSS custom properties (`--background`, `--primary`, `--border`, etc.) defined in `src/index.css` are used directly in components via `var(--token)`.

## French micro-entreprise tax data (2026 official rates)

### Activity types and their rates

| Type | Cotisations sociales | CFP | Versement libératoire IR | Abattement micro | Plafond micro |
|------|---------------------|-----|--------------------------|-----------------|---------------|
| Vente de marchandises (BIC) | 12,3 % | 0,1 % | 1 % | 71 % | 188 700 € |
| Prestations services commerciales/artisanales (BIC) | 21,2 % | 0,3 % | 1,7 % | 50 % | 77 700 € |
| Professions libérales non réglementées (BNC) | 26,1 % | 0,2 % | 2,2 % | 34 % | 77 700 € |
| Professions libérales réglementées CIPAV | 23,2 % | 0,2 % | 2,2 % | 34 % | 77 700 € |

### TVA franchise en base thresholds (per activity)

| Type | Seuil de base | Seuil majoré |
|------|--------------|--------------|
| Vente BIC | 85 000 € | 93 500 € |
| Services BIC / BNC / CIPAV | 37 500 € | 41 250 € |

- **Seuil de base dépassé** → franchise maintenue l'année en cours, TVA applicable au 1er janvier suivant.
- **Seuil majoré dépassé** → redevable TVA dès le jour du dépassement.
- TVA collectée is calculated at 20% on revenue HT. Only applicable when `vatLiable = true`.

### ACRE

- Réduction de **50 %** sur les cotisations sociales la 1re année civile d'activité.
- Note in code: à partir du 1er juillet 2026, l'abattement passera à 25 % (constant `ACRE_REDUCTION = 0.5` to update when applicable).

### Versement libératoire de l'IR

- Eligibility: revenu fiscal de référence N-2 ≤ **29 315 €** par part (`LIBERATOIRE_RFR_CEILING`).
- Replaces normal income tax brackets with a flat rate applied directly on revenue (see `liberatoireRate` per activity).
- The app does **not** enforce the RFR eligibility check — it's the user's responsibility.

### Calculation logic (`calculateTaxes`)

```
socialContributions = revenueHT × socialRate × (1 − ACRE_REDUCTION if acre)
cfp                 = revenueHT × cfpRate
incomeTaxLiberatoire = revenueHT × liberatoireRate   (null if not opted in)
taxableIncome       = revenueHT × (1 − micAbatement) (base for normal IR brackets, informational)
vatCollected        = revenueHT × 0.20               (if vatLiable)
vatDeductible       = sum of TVA on purchases         (if vatLiable)
vatDue              = max(0, vatCollected − vatDeductible)
totalMandatory      = socialContributions + cfp + incomeTaxLiberatoire? + vatDue
netAfterMandatory   = revenueHT − totalMandatory
effectiveRate       = totalMandatory / revenueHT
```

### TVA rates on purchases

20 % (normal), 10 % (intermédiaire), 5,5 % (réduit), 2,1 % (super réduit), 0 % (exonéré).
TVA deductible per purchase = `amountTTC − (amountTTC / (1 + vatRate))`.

### Sources (verified January 2026)

- urssaf.fr — taux cotisations auto-entrepreneur
- economie.gouv.fr — cotisations micro-entreprise
- entreprendre.service-public.gouv.fr — franchise en base de TVA (F21746)
