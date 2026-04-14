import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ACTIVITIES } from "@/lib/tax-constants";
import { formatCurrency, formatPercent } from "@/lib/utils";

export function ThresholdsInfo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Seuils & taux 2026 — aide-mémoire</CardTitle>
        <CardDescription>
          Valeurs de référence officielles (URSSAF / service-public.fr). Mise à jour janvier 2026.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Activité</TableHead>
              <TableHead className="text-right">Cotisations</TableHead>
              <TableHead className="text-right">CFP</TableHead>
              <TableHead className="text-right">Vers. libér.</TableHead>
              <TableHead className="text-right">Plafond micro</TableHead>
              <TableHead className="text-right">Seuil TVA (base / majoré)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Object.values(ACTIVITIES).map((a) => (
              <TableRow key={a.id}>
                <TableCell className="font-medium">{a.label}</TableCell>
                <TableCell className="text-right">{formatPercent(a.socialRate)}</TableCell>
                <TableCell className="text-right">{formatPercent(a.cfpRate)}</TableCell>
                <TableCell className="text-right">{formatPercent(a.liberatoireRate)}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCurrency(a.microCeiling)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCurrency(a.vatBaseThreshold)} / {formatCurrency(a.vatMajoredThreshold)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--muted)]/30 p-4 text-xs leading-relaxed text-[var(--muted-foreground)]">
          <p>
            <strong>ACRE</strong> — 50 % d'exonération des cotisations sociales la 1re année
            civile. À partir du 1er juillet 2026, l'exonération passe à 25 %.
          </p>
          <p>
            <strong>Versement libératoire</strong> — Condition d'éligibilité 2026 : revenu fiscal
            de référence 2024 ≤ 29 315 € / part. Demande à formuler à l'URSSAF avant le 30
            septembre de l'année N-1.
          </p>
          <p>
            <strong>Abattements forfaitaires IR (régime micro)</strong> — 71 % (vente), 50 %
            (services BIC), 34 % (BNC). Un abattement minimum de 305 € s'applique.
          </p>
          <p>
            <strong>Clause de non-responsabilité</strong> — Outil pédagogique. Pour votre
            situation précise, vérifiez auprès de l'URSSAF, du service-public ou d'un
            expert-comptable.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
