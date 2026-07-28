"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TauschfixPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">tauschfix - Textbaustein-Pool</h1>
        <p className="text-muted-foreground mt-2">
          Tauschen und teilen Sie Textbausteine mit dem Kollegium
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Schulweiter Textbaustein-Pool</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Durchsuchen und teilen Sie Textbausteine von Kolleginnen und Kollegen. Erstellen Sie eigene Bausteine fuer den gemeinsamen Pool.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
