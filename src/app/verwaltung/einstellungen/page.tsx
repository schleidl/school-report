"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EinstellungenPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Schuleinstellungen</h1>
        <p className="text-muted-foreground mt-2">
          Konfigurieren Sie die grundlegenden Schulangaben
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Schulkonfiguration</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Hier koennen Sie Schulname, Adresse, Bundesland, Schulart und Schuljahr festlegen.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
