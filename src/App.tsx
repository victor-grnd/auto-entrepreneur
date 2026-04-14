import { useMemo } from "react";
import { Calculator } from "lucide-react";
import { RevenueForm } from "@/components/RevenueForm";
import { TaxSummary } from "@/components/TaxSummary";
import { PurchasesManager } from "@/components/PurchasesManager";
import { ThresholdsInfo } from "@/components/ThresholdsInfo";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { calculateTaxes } from "@/lib/tax-calculator";
import type { Purchase, TaxInputs } from "@/types";

const DEFAULT_INPUTS: TaxInputs = {
  activity: "services_bnc",
  revenueHT: 30_000,
  acre: false,
  liberatoire: false,
  vatLiable: false,
};

export default function App() {
  const [inputs, setInputs] = useLocalStorage<TaxInputs>("ae:inputs", DEFAULT_INPUTS);
  const [purchases, setPurchases] = useLocalStorage<Purchase[]>("ae:purchases", []);

  const result = useMemo(() => calculateTaxes(inputs, purchases), [inputs, purchases]);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="border-b border-[var(--border)]">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)]">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              Calculateur auto-entrepreneur
            </h1>
            <p className="text-sm text-[var(--muted-foreground)]">
              Cotisations, TVA et impôts — valeurs officielles 2026
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <Tabs defaultValue="calculator">
          <TabsList>
            <TabsTrigger value="calculator">Calcul</TabsTrigger>
            <TabsTrigger value="purchases">Achats & TVA</TabsTrigger>
            <TabsTrigger value="info">Seuils & taux</TabsTrigger>
          </TabsList>

          <TabsContent value="calculator">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <RevenueForm inputs={inputs} onChange={setInputs} />
              <TaxSummary result={result} />
            </div>
          </TabsContent>

          <TabsContent value="purchases">
            <PurchasesManager
              purchases={purchases}
              onChange={setPurchases}
              vatLiable={inputs.vatLiable}
            />
          </TabsContent>

          <TabsContent value="info">
            <ThresholdsInfo />
          </TabsContent>
        </Tabs>

        <footer className="mt-12 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted-foreground)]">
          Sources : urssaf.fr, economie.gouv.fr, entreprendre.service-public.gouv.fr. Les
          calculs sont donnés à titre indicatif.
        </footer>
      </main>
    </div>
  );
}
