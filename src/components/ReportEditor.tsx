"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/lib/context";
import { SUBJECTS } from "@/lib/subjects";
import { ReportEntry } from "@/types";
import { SubjectEntry } from "./SubjectEntry";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ReportEditor() {
  const { students, addReport } = useAppContext();
  const router = useRouter();

  const [studentId, setStudentId] = useState("");
  const [schoolYear, setSchoolYear] = useState("");
  const [semester, setSemester] = useState("");
  const [generalComments, setGeneralComments] = useState("");
  const [subjectTexts, setSubjectTexts] = useState<Record<string, string>>(
    Object.fromEntries(SUBJECTS.map((s) => [s.id, ""]))
  );

  const handleSubjectChange = (subjectId: string, text: string) => {
    setSubjectTexts((prev) => ({ ...prev, [subjectId]: text }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentId || !schoolYear || !semester) {
      alert("Bitte waehlen Sie einen Schueler, Schuljahr und Halbjahr aus.");
      return;
    }

    const entries: ReportEntry[] = SUBJECTS.filter(
      (s) => subjectTexts[s.id]?.trim()
    ).map((s) => ({
      subjectId: s.id,
      rating: "",
      textBlocks: [subjectTexts[s.id].trim()],
    }));

    addReport({
      studentId,
      schoolYear,
      semester,
      entries,
      generalComments,
      status: "draft",
    });

    router.push("/zeugnis");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Allgemeine Angaben</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="student">Schueler</Label>
            <select
              id="student"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              required
            >
              <option value="">Schueler auswaehlen...</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.firstName} {s.lastName} ({s.class})
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="schoolYear">Schuljahr</Label>
              <Input
                id="schoolYear"
                value={schoolYear}
                onChange={(e) => setSchoolYear(e.target.value)}
                placeholder="z.B. 2024/2025"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="semester">Halbjahr</Label>
              <select
                id="semester"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              >
                <option value="">Halbjahr auswaehlen...</option>
                <option value="1. Halbjahr">1. Halbjahr</option>
                <option value="2. Halbjahr">2. Halbjahr</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-xl font-semibold mb-4">Faecher</h2>
        <div className="space-y-4">
          {SUBJECTS.map((subject) => (
            <SubjectEntry
              key={subject.id}
              subject={subject}
              value={subjectTexts[subject.id]}
              onChange={(text) => handleSubjectChange(subject.id, text)}
            />
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Allgemeine Bemerkungen</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={generalComments}
            onChange={(e) => setGeneralComments(e.target.value)}
            placeholder="Allgemeine Bemerkungen zum Arbeits- und Sozialverhalten..."
            rows={4}
          />
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button type="submit">Zeugnis speichern</Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/zeugnis")}
        >
          Abbrechen
        </Button>
      </div>
    </form>
  );
}
