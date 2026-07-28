"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function KlassenPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Klassen</h1>
        <p className="text-muted-foreground mt-2">
          Verwalten Sie Ihre Schulklassen
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Klassenverwaltung</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Hier koennen Sie Klassen anlegen, bearbeiten und Schueler zuordnen.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
