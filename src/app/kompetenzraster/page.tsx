"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function KompetenzrasterPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Kompetenzraster</h1>
        <p className="text-muted-foreground mt-2">
          Bewerten Sie Kompetenzen per Klick
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Kompetenzraster-Uebersicht</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Jahrgangsbezogene Kompetenzraster fuer allgemeine und fachspezifische Kompetenzen. Bewerten Sie Schueler per Klick und uebernehmen Sie die Ergebnisse in den Bericht.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
