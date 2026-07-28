"use client";

import { useParams, useRouter } from "next/navigation";
import { useAppContext } from "@/lib/context";
import { SUBJECTS } from "@/lib/subjects";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ZeugnisDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getReportById, getStudentById } = useAppContext();

  const reportId = params.id as string;
  const report = getReportById(reportId);

  if (!report) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Zeugnis nicht gefunden.</p>
        <Button variant="outline" onClick={() => router.push("/zeugnis")}>
          Zurueck zur Uebersicht
        </Button>
      </div>
    );
  }

  const student = getStudentById(report.studentId);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div>
          <h1 className="text-3xl font-bold">Zeugnis</h1>
          <p className="text-muted-foreground mt-1">
            {student
              ? `${student.firstName} ${student.lastName}`
              : "Unbekannter Schueler"}{" "}
            - {report.semester} {report.schoolYear}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push("/zeugnis")}>
            Zurueck
          </Button>
          <Button onClick={handlePrint}>Drucken</Button>
        </div>
      </div>

      <Card className="print:shadow-none print:border-none">
        <CardContent className="p-8 print:p-0">
          <div className="space-y-8 print:space-y-6">
            {/* Header */}
            <div className="text-center border-b pb-6 print:pb-4">
              <h2 className="text-2xl font-bold print:text-xl">Zeugnis</h2>
              <p className="text-lg mt-2 print:text-base">
                {report.semester} - Schuljahr {report.schoolYear}
              </p>
            </div>

            {/* Student Info */}
            <div className="grid grid-cols-2 gap-4 border-b pb-6 print:pb-4 print:text-sm">
              <div>
                <p className="text-muted-foreground text-sm">Name</p>
                <p className="font-medium">
                  {student
                    ? `${student.firstName} ${student.lastName}`
                    : "Unbekannt"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Klasse</p>
                <p className="font-medium">{student?.class || "-"}</p>
              </div>
            </div>

            {/* Subject Entries */}
            <div className="space-y-6 print:space-y-4">
              <h3 className="text-lg font-semibold print:text-base">
                Fachbeurteilungen
              </h3>
              {report.entries.map((entry) => {
                const subject = SUBJECTS.find((s) => s.id === entry.subjectId);
                return (
                  <div
                    key={entry.subjectId}
                    className="border-b pb-4 last:border-0 print:pb-3"
                  >
                    <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-1">
                      {subject?.name || entry.subjectId}
                    </h4>
                    <p className="text-sm leading-relaxed">
                      {entry.textBlocks.join(" ")}
                    </p>
                  </div>
                );
              })}
              {report.entries.length === 0 && (
                <p className="text-muted-foreground">
                  Keine Fachbeurteilungen vorhanden.
                </p>
              )}
            </div>

            {/* General Comments */}
            {report.generalComments && (
              <div className="border-t pt-6 print:pt-4">
                <h3 className="text-lg font-semibold mb-2 print:text-base">
                  Allgemeine Bemerkungen
                </h3>
                <p className="text-sm leading-relaxed">
                  {report.generalComments}
                </p>
              </div>
            )}

            {/* Footer */}
            <div className="border-t pt-8 mt-8 print:pt-6 print:mt-6">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="border-b border-foreground w-48 mb-1"></div>
                  <p className="text-sm text-muted-foreground">
                    Ort, Datum
                  </p>
                </div>
                <div>
                  <div className="border-b border-foreground w-48 mb-1"></div>
                  <p className="text-sm text-muted-foreground">
                    Unterschrift Klassenlehrkraft
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
