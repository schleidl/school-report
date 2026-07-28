"use client";

import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { students, reports } = useAppContext();

  const recentReports = [...reports]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Uebersicht</h1>
        <p className="text-muted-foreground mt-2">
          Willkommen beim Zeugnissgenerator fuer die Grundschule
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Schueler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{students.length}</div>
            <p className="text-xs text-muted-foreground">
              registrierte Schueler
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Zeugnisse</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reports.length}</div>
            <p className="text-xs text-muted-foreground">
              erstellte Zeugnisse
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Schnellzugriff
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/schueler">
              <Button variant="outline" size="sm" className="w-full">
                Schueler verwalten
              </Button>
            </Link>
            <Link href="/zeugnis/neu">
              <Button variant="outline" size="sm" className="w-full">
                Neues Zeugnis erstellen
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {recentReports.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Letzte Aktivitaeten</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentReports.map((report) => {
                const student = students.find(
                  (s) => s.id === report.studentId
                );
                return (
                  <div
                    key={report.id}
                    className="flex items-center justify-between py-2 border-b last:border-0"
                  >
                    <div>
                      <p className="font-medium">
                        {student
                          ? `${student.firstName} ${student.lastName}`
                          : "Unbekannter Schueler"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {report.semester} - {report.schoolYear}
                      </p>
                    </div>
                    <Link href={`/zeugnis/${report.id}`}>
                      <Button variant="ghost" size="sm">
                        Anzeigen
                      </Button>
                    </Link>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {students.length === 0 && (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground mb-4">
              Noch keine Schueler angelegt. Beginnen Sie mit der Erfassung Ihrer
              Schueler.
            </p>
            <Link href="/schueler">
              <Button>Schueler anlegen</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
