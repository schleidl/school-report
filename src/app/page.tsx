"use client";

import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Users,
  FileText,
  GraduationCap,
  School,
  PenLine,
  CheckCircle,
  Archive,
  Settings,
} from "lucide-react";

export default function DashboardPage() {
  const { students, reports, teachers, classes, currentRole } = useAppContext();

  const draftReports = reports.filter((r) => r.status === "draft");
  const submittedReports = reports.filter((r) => r.status === "submitted");
  const approvedReports = reports.filter((r) => r.status === "approved");
  const inCorrectionReports = reports.filter((r) => r.status === "in_correction");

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
          Willkommen beim Zeufix - Ihrem Zeugnissgenerator fuer die Grundschule
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Schueler</CardTitle>
            <Users className="size-4 text-muted-foreground" />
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
            <FileText className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reports.length}</div>
            <p className="text-xs text-muted-foreground">
              {draftReports.length} Entwurf, {submittedReports.length} eingereicht
            </p>
          </CardContent>
        </Card>

        {(currentRole === "schulleitung" || currentRole === "klassenleitung") && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Klassen</CardTitle>
              <School className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{classes.length}</div>
              <p className="text-xs text-muted-foreground">
                angelegte Klassen
              </p>
            </CardContent>
          </Card>
        )}

        {currentRole === "schulleitung" && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lehrkraefte</CardTitle>
              <GraduationCap className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teachers.length}</div>
              <p className="text-xs text-muted-foreground">
                im Kollegium
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Status overview for Schulleitung */}
      {currentRole === "schulleitung" && (
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-l-4 border-l-yellow-500">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Entwuerfe</p>
              <p className="text-2xl font-bold">{draftReports.length}</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Eingereicht</p>
              <p className="text-2xl font-bold">{submittedReports.length}</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-orange-500">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">In Korrektur</p>
              <p className="text-2xl font-bold">{inCorrectionReports.length}</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Freigegeben</p>
              <p className="text-2xl font-bold">{approvedReports.length}</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Schnellzugriff</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link href="/zeugnis/neu">
            <Button variant="outline" className="w-full justify-start gap-2">
              <PenLine className="size-4" />
              Neues Zeugnis erstellen
            </Button>
          </Link>

          {(currentRole === "schulleitung" || currentRole === "klassenleitung") && (
            <Link href="/verwaltung/schueler">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Users className="size-4" />
                Schueler verwalten
              </Button>
            </Link>
          )}

          {currentRole === "schulleitung" && (
            <Link href="/zeugnis/korrektur">
              <Button variant="outline" className="w-full justify-start gap-2">
                <CheckCircle className="size-4" />
                Zeugnisse pruefen
              </Button>
            </Link>
          )}

          <Link href="/textbausteine/klickfix">
            <Button variant="outline" className="w-full justify-start gap-2">
              <FileText className="size-4" />
              Textbausteine
            </Button>
          </Link>

          {(currentRole === "schulleitung" || currentRole === "klassenleitung") && (
            <Link href="/archiv">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Archive className="size-4" />
                Archiv
              </Button>
            </Link>
          )}

          {currentRole === "schulleitung" && (
            <Link href="/verwaltung/einstellungen">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Settings className="size-4" />
                Schuleinstellungen
              </Button>
            </Link>
          )}
        </CardContent>
      </Card>

      {/* Recent Activity */}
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
                        {report.status && (
                          <span className="ml-2 inline-block rounded-full bg-muted px-2 py-0.5 text-xs">
                            {report.status === "draft" && "Entwurf"}
                            {report.status === "submitted" && "Eingereicht"}
                            {report.status === "in_correction" && "In Korrektur"}
                            {report.status === "approved" && "Freigegeben"}
                            {report.status === "archived" && "Archiviert"}
                          </span>
                        )}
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
            <Link href="/verwaltung/schueler">
              <Button>Schueler anlegen</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
