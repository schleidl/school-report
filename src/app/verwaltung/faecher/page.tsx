"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FaecherPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Faecher</h1>
        <p className="text-muted-foreground mt-2">
          Verwalten Sie die Unterrichtsfaecher
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Faecherverwaltung</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Hier koennen Sie Faecher anlegen und konfigurieren.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
