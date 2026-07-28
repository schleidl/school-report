"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SchuelerVerwaltungPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Schueler</h1>
        <p className="text-muted-foreground mt-2">
          Verwalten Sie alle Schuelerinnen und Schueler
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Schuelerverwaltung</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Hier koennen Sie Schueler anlegen, bearbeiten und Klassen zuordnen.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
