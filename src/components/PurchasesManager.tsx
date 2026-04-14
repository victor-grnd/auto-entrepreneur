import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { VAT_RATES } from "@/lib/tax-constants";
import { computeVatOnPurchase, sumDeductibleVat } from "@/lib/tax-calculator";
import { formatCurrency } from "@/lib/utils";
import type { Purchase } from "@/types";

interface PurchasesManagerProps {
  purchases: Purchase[];
  onChange: (purchases: Purchase[]) => void;
  vatLiable: boolean;
}

const emptyDraft = (): Omit<Purchase, "id"> => ({
  label: "",
  amountTTC: 0,
  vatRate: 0.2,
  date: new Date().toISOString().slice(0, 10),
});

export function PurchasesManager({ purchases, onChange, vatLiable }: PurchasesManagerProps) {
  const [draft, setDraft] = useState(emptyDraft);

  const totalTTC = purchases.reduce((acc, p) => acc + p.amountTTC, 0);
  const totalVat = sumDeductibleVat(purchases);

  const addPurchase = () => {
    if (!draft.label.trim() || draft.amountTTC <= 0) return;
    onChange([...purchases, { ...draft, id: crypto.randomUUID() }]);
    setDraft(emptyDraft());
  };

  const removePurchase = (id: string) =>
    onChange(purchases.filter((p) => p.id !== id));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Achats professionnels</CardTitle>
        <CardDescription>
          Recensez vos achats pour calculer la TVA déductible (si vous êtes redevable).
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!vatLiable && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Franchise en base de TVA</AlertTitle>
            <AlertDescription>
              En tant qu'auto-entrepreneur sous franchise en base, vous ne facturez pas de TVA
              et ne pouvez pas la déduire. Activez « Redevable de la TVA » si vous avez opté
              pour le régime réel ou dépassé les seuils.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid gap-3 md:grid-cols-[1fr_140px_160px_140px_auto]">
          <div className="space-y-1">
            <Label htmlFor="p-label">Intitulé</Label>
            <Input
              id="p-label"
              value={draft.label}
              onChange={(e) => setDraft({ ...draft, label: e.target.value })}
              placeholder="Ex: Ordinateur portable"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="p-amount">Montant TTC (€)</Label>
            <Input
              id="p-amount"
              type="number"
              min={0}
              step={0.01}
              value={draft.amountTTC || ""}
              onChange={(e) =>
                setDraft({ ...draft, amountTTC: Number(e.target.value) || 0 })
              }
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="p-vat">Taux TVA</Label>
            <Select
              value={String(draft.vatRate)}
              onValueChange={(v) => setDraft({ ...draft, vatRate: Number(v) })}
            >
              <SelectTrigger id="p-vat">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {VAT_RATES.map((r) => (
                  <SelectItem key={r.value} value={String(r.value)}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="p-date">Date</Label>
            <Input
              id="p-date"
              type="date"
              value={draft.date}
              onChange={(e) => setDraft({ ...draft, date: e.target.value })}
            />
          </div>
          <div className="flex items-end">
            <Button onClick={addPurchase} className="w-full md:w-auto">
              <Plus /> Ajouter
            </Button>
          </div>
        </div>

        {purchases.length > 0 ? (
          <div className="rounded-lg border border-[var(--border)]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Intitulé</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Montant TTC</TableHead>
                  <TableHead className="text-right">TVA</TableHead>
                  <TableHead className="text-right">TVA déductible</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchases.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.label}</TableCell>
                    <TableCell>{p.date}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(p.amountTTC)}
                    </TableCell>
                    <TableCell className="text-right">
                      {(p.vatRate * 100).toFixed(1)} %
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(computeVatOnPurchase(p))}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removePurchase(p.id)}
                        aria-label={`Supprimer ${p.label}`}
                      >
                        <Trash2 />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex flex-wrap items-center justify-end gap-6 border-t border-[var(--border)] bg-[var(--muted)]/30 px-4 py-3 text-sm">
              <div>
                Total TTC :{" "}
                <span className="font-semibold tabular-nums">
                  {formatCurrency(totalTTC)}
                </span>
              </div>
              <div>
                TVA déductible :{" "}
                <span className="font-semibold tabular-nums">
                  {formatCurrency(totalVat)}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-[var(--muted-foreground)]">
            Aucun achat enregistré.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
