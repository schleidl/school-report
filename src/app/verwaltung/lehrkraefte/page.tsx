"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LehrkraeftePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Lehrkraefte</h1>
        <p className="text-muted-foreground mt-2">
          Verwalten Sie das Kollegium
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Lehrkraefteverwaltung</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Hier koennen Sie Lehrkraefte anlegen, Rollen zuweisen und Faecherzuordnungen vornehmen.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
