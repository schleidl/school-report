"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function KlickfixPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">klickfix - Textbausteine</h1>
        <p className="text-muted-foreground mt-2">
          Waehlen Sie Textbausteine per Klick aus
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Textbaustein-Bibliothek</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Umfangreiche Sammlung vorgefertigter Textbausteine nach Fach, Kompetenz und Leistungsniveau sortiert. Klicken Sie auf einen Baustein, um ihn in den Bericht einzufuegen.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
