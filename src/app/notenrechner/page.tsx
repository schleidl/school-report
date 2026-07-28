"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotenrechnerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Notenrechner</h1>
        <p className="text-muted-foreground mt-2">
          Berechnen Sie Noten mit individueller Gewichtung
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Notenberechnung</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Verwalten Sie Noten mit individuellen Gruppierungen und Gewichtungen. Berechnen Sie Gesamtnoten und uebernehmen Sie diese per Klick in den Bericht.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
