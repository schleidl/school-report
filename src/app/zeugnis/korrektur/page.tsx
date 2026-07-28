"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function KorrekturPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Korrektur</h1>
        <p className="text-muted-foreground mt-2">
          Pruefen und korrigieren Sie eingereichte Zeugnisse
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Korrekturworkflow</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Hier koennen Sie als Schulleitung eingereichte Zeugnisse pruefen, kommentieren und freigeben.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
