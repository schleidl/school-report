"use client";

import Link from "next/link";
import { useAppContext } from "@/lib/context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function ZeugnisPage() {
  const { reports, students, deleteReport } = useAppContext();

  const handleDelete = (id: string) => {
    if (confirm("Moechten Sie dieses Zeugnis wirklich loeschen?")) {
      deleteReport(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Zeugnisse</h1>
          <p className="text-muted-foreground mt-1">
            Verwalten und erstellen Sie Schulzeugnisse
          </p>
        </div>
        <Link href="/zeugnis/neu">
          <Button>Neues Zeugnis erstellen</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Alle Zeugnisse</CardTitle>
        </CardHeader>
        <CardContent>
          {reports.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              Noch keine Zeugnisse erstellt.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Schueler</TableHead>
                  <TableHead>Klasse</TableHead>
                  <TableHead>Schuljahr</TableHead>
                  <TableHead>Halbjahr</TableHead>
                  <TableHead>Erstellt am</TableHead>
                  <TableHead className="text-right">Aktionen</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((report) => {
                  const student = students.find(
                    (s) => s.id === report.studentId
                  );
                  return (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">
                        {student
                          ? `${student.firstName} ${student.lastName}`
                          : "Unbekannt"}
                      </TableCell>
                      <TableCell>{student?.class || "-"}</TableCell>
                      <TableCell>{report.schoolYear}</TableCell>
                      <TableCell>{report.semester}</TableCell>
                      <TableCell>
                        {new Date(report.createdAt).toLocaleDateString("de-DE")}
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Link href={`/zeugnis/${report.id}`}>
                          <Button variant="ghost" size="sm">
                            Anzeigen
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive"
                          onClick={() => handleDelete(report.id)}
                        >
                          Loeschen
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
