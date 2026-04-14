import { AlertTriangle, TrendingUp, Wallet } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatPercent } from "@/lib/utils";
import type { TaxResult } from "@/types";

interface TaxSummaryProps {
  result: TaxResult;
}

export function TaxSummary({ result }: TaxSummaryProps) {
  const {
    activity,
    revenueHT,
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
    vatLiable,
    thresholdWarning,
  } = result;

  return (
    <div className="space-y-4">
      {thresholdWarning && (
        <Alert variant="warning">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Attention aux seuils</AlertTitle>
          <AlertDescription>{thresholdWarning}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard
          icon={<TrendingUp className="h-4 w-4" />}
          label="Total prélèvements obligatoires"
          value={formatCurrency(totalMandatory)}
          hint={`Soit ${formatPercent(effectiveRate)} du CA`}
        />
        <StatCard
          icon={<Wallet className="h-4 w-4" />}
          label="Net après prélèvements"
          value={formatCurrency(netAfterMandatory)}
          hint="Hors impôt sur le revenu classique si non-libératoire"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Détail des charges</CardTitle>
              <CardDescription>
                Basé sur les taux URSSAF {activity.label.includes("libérales") ? "professions libérales" : activity.label.toLowerCase()}
              </CardDescription>
            </div>
            <Badge variant="secondary">2026</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <Line
            label="Chiffre d'affaires HT"
            value={formatCurrency(revenueHT)}
            emphasize
          />
          <Separator />
          <Line
            label={`Cotisations sociales (${formatPercent(activity.socialRate)})`}
            value={`- ${formatCurrency(socialContributions)}`}
          />
          <Line
            label={`Contribution formation (CFP) (${formatPercent(activity.cfpRate)})`}
            value={`- ${formatCurrency(cfp)}`}
          />
          {incomeTaxLiberatoire !== null && (
            <Line
              label={`Versement libératoire IR (${formatPercent(activity.liberatoireRate)})`}
              value={`- ${formatCurrency(incomeTaxLiberatoire)}`}
            />
          )}
          {vatLiable && (
            <>
              <Line
                label="TVA collectée (20 % estimée sur CA)"
                value={formatCurrency(vatCollected)}
              />
              <Line
                label="TVA déductible (achats)"
                value={`- ${formatCurrency(vatDeductible)}`}
              />
              <Line label="TVA à reverser" value={`- ${formatCurrency(vatDue)}`} />
            </>
          )}
          <Separator />
          <Line
            label="Net après prélèvements obligatoires"
            value={formatCurrency(netAfterMandatory)}
            emphasize
          />
        </CardContent>
      </Card>

      {incomeTaxLiberatoire === null && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Base imposable estimée (barème IR classique)</CardTitle>
            <CardDescription>
              Après abattement forfaitaire de {formatPercent(activity.micAbatement)} propre à
              votre catégorie d'activité.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{formatCurrency(taxableIncome)}</p>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              Ce montant s'ajoute aux autres revenus de votre foyer et est soumis au barème
              progressif de l'impôt sur le revenu.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
          {icon}
          <span>{label}</span>
        </div>
        <p className="mt-2 text-2xl font-semibold">{value}</p>
        {hint && (
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">{hint}</p>
        )}
      </CardContent>
    </Card>
  );
}

function Line({
  label,
  value,
  emphasize,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <div
      className={
        emphasize
          ? "flex items-center justify-between text-base font-semibold"
          : "flex items-center justify-between text-sm"
      }
    >
      <span className="text-[var(--muted-foreground)]">{label}</span>
      <span className={emphasize ? "" : "tabular-nums"}>{value}</span>
    </div>
  );
}
