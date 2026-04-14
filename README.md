# Calculateur Auto-Entrepreneur 2026

Application Vite + React + TypeScript + shadcn/ui pour calculer les charges et impôts d'un micro-entrepreneur français (taux et seuils officiels 2026).

## Fonctionnalités

- Calcul des cotisations sociales URSSAF selon le type d'activité (vente BIC, services BIC, BNC, libéral CIPAV).
- Contribution à la formation professionnelle (CFP).
- Option ACRE (1re année — 50 %).
- Option versement libératoire de l'impôt sur le revenu.
- Estimation de la base imposable après abattement forfaitaire micro.
- Gestion des achats professionnels avec calcul de TVA déductible.
- Alertes automatiques sur les seuils micro-entreprise et franchise en base de TVA.
- Persistance locale (localStorage).

## Installation

```bash
npm install
npm run dev
```

Ouvrir http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

## Sources (janvier 2026)

- [URSSAF — taux cotisations auto-entrepreneur](https://www.urssaf.fr/accueil/actualites/taux-cotisations-autoentrepeneur.html)
- [economie.gouv.fr — cotisations micro-entreprise](https://www.economie.gouv.fr/entreprises/gerer-sa-micro-entreprise/micro-entreprises-quel-est-le-montant-de-vos-cotisations-sociales)
- [service-public.fr — franchise en base de TVA](https://entreprendre.service-public.gouv.fr/vosdroits/F21746)

⚠️ Outil pédagogique — vérifiez votre situation avec un expert-comptable ou l'URSSAF.
