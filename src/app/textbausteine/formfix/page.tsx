"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FormfixPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">formfix - Formulierungshelfer</h1>
        <p className="text-muted-foreground mt-2">
          Schnelle Bewertung von Lern- und Sozialverhalten
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Formulierungshelfer</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Bewerten Sie Arbeitsverhalten, Sozialverhalten und weitere Kategorien per Klick. Die passenden Formulierungen werden automatisch generiert.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
