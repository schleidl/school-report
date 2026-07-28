"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ArchivPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Archiv</h1>
        <p className="text-muted-foreground mt-2">
          Alle erstellten Zeugnisse auf einen Blick
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Zeugnis-Archiv</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Hier finden Sie alle archivierten Zeugnisse. Durchsuchen und filtern Sie nach Schuljahr, Klasse oder Schueler.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
