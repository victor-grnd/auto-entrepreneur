import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ACTIVITIES } from "@/lib/tax-constants";
import type { ActivityType, TaxInputs } from "@/types";

interface RevenueFormProps {
  inputs: TaxInputs;
  onChange: (next: TaxInputs) => void;
}

export function RevenueForm({ inputs, onChange }: RevenueFormProps) {
  const update = <K extends keyof TaxInputs>(key: K, value: TaxInputs[K]) =>
    onChange({ ...inputs, [key]: value });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mes paramètres</CardTitle>
        <CardDescription>
          Renseignez votre activité et votre chiffre d'affaires hors taxes pour l'année.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="activity">Type d'activité</Label>
          <Select
            value={inputs.activity}
            onValueChange={(value) => update("activity", value as ActivityType)}
          >
            <SelectTrigger id="activity">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.values(ACTIVITIES).map((a) => (
                <SelectItem key={a.id} value={a.id}>
                  {a.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-[var(--muted-foreground)]">
            {ACTIVITIES[inputs.activity].description}
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="revenue">Chiffre d'affaires HT annuel (€)</Label>
          <Input
            id="revenue"
            type="number"
            inputMode="decimal"
            min={0}
            step={100}
            value={Number.isFinite(inputs.revenueHT) ? inputs.revenueHT : 0}
            onChange={(e) => update("revenueHT", Number(e.target.value) || 0)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <ToggleRow
            id="acre"
            label="ACRE (1re année)"
            help="Réduction de 50 % des cotisations sociales la première année civile."
            checked={inputs.acre}
            onChange={(v) => update("acre", v)}
          />
          <ToggleRow
            id="liberatoire"
            label="Versement libératoire de l'IR"
            help="Impôt sur le revenu prélevé directement avec les cotisations URSSAF."
            checked={inputs.liberatoire}
            onChange={(v) => update("liberatoire", v)}
          />
          <ToggleRow
            id="vat"
            label="Redevable de la TVA"
            help="Désactivé par défaut (franchise en base de TVA)."
            checked={inputs.vatLiable}
            onChange={(v) => update("vatLiable", v)}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function ToggleRow({
  id,
  label,
  help,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  help: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-lg border border-[var(--border)] p-3">
      <div>
        <Label htmlFor={id} className="cursor-pointer">
          {label}
        </Label>
        <p className="mt-1 text-xs text-[var(--muted-foreground)]">{help}</p>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
