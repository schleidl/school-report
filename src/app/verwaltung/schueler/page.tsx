"use client";

import { useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Student } from "@/types";
import { Plus, Pencil, Trash2, X, Upload, FileUp } from "lucide-react";

export default function SchuelerVerwaltungPage() {
  return (
    <Suspense fallback={<div className="p-4">Laden...</div>}>
      <SchuelerVerwaltungContent />
    </Suspense>
  );
}

function SchuelerVerwaltungContent() {
  const searchParams = useSearchParams();
  const filterClassId = searchParams.get("klasse") || "";

  const {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    classes,
    schoolSettings,
  } = useAppContext();

  const [showForm, setShowForm] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [selectedClassFilter, setSelectedClassFilter] = useState(filterClassId);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importPreview, setImportPreview] = useState<
    { firstName: string; lastName: string; className: string }[]
  >([]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [classId, setClassId] = useState("");

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setClassId("");
    setEditingStudent(null);
    setShowForm(false);
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setFirstName(student.firstName);
    setLastName(student.lastName);
    setClassId(student.classId || "");
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) return;

    const classObj = classes.find((c) => c.id === classId);
    const effectiveClassId = classId && classId !== "none" ? classId : undefined;

    if (editingStudent) {
      updateStudent({
        ...editingStudent,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        classId: effectiveClassId,
        class: classObj?.name || editingStudent.class,
      });
    } else {
      addStudent({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        classId: effectiveClassId,
        class: classObj?.name || "",
        schoolYear: schoolSettings?.schoolYear || "2024/2025",
      });
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm("Schueler wirklich loeschen?")) {
      deleteStudent(id);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      if (!text) return;

      const lines = text.split("\n").filter((line) => line.trim());
      // Skip header row if present
      const startIdx =
        lines[0]?.toLowerCase().includes("vorname") ||
        lines[0]?.toLowerCase().includes("firstname")
          ? 1
          : 0;

      const parsed: { firstName: string; lastName: string; className: string }[] =
        [];
      for (let i = startIdx; i < lines.length; i++) {
        // Support both comma and semicolon delimiters
        const delimiter = lines[i].includes(";") ? ";" : ",";
        const parts = lines[i].split(delimiter).map((p) => p.trim().replace(/^["']|["']$/g, ""));
        if (parts.length >= 2) {
          parsed.push({
            firstName: parts[0],
            lastName: parts[1],
            className: parts[2] || "",
          });
        }
      }
      setImportPreview(parsed);
    };
    reader.readAsText(file);
  };

  const handleImport = () => {
    for (const row of importPreview) {
      // Try to match class by name
      const matchedClass = classes.find(
        (c) => c.name.toLowerCase() === row.className.toLowerCase()
      );
      addStudent({
        firstName: row.firstName,
        lastName: row.lastName,
        classId: matchedClass?.id || undefined,
        class: matchedClass?.name || row.className,
        schoolYear: schoolSettings?.schoolYear || "2024/2025",
      });
    }
    setImportPreview([]);
    setShowImport(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Filter students by class
  const filteredStudents = selectedClassFilter && selectedClassFilter !== "all"
    ? students.filter((s) => s.classId === selectedClassFilter)
    : students;

  // Group students by class
  const groupedStudents = new Map<string, Student[]>();
  for (const student of filteredStudents) {
    const key = student.classId || "unassigned";
    if (!groupedStudents.has(key)) {
      groupedStudents.set(key, []);
    }
    groupedStudents.get(key)!.push(student);
  }

  const getClassName = (classId: string) => {
    if (classId === "unassigned") return "Ohne Klasse";
    const cls = classes.find((c) => c.id === classId);
    return cls?.name || "Unbekannt";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold">Schueler</h1>
          <p className="text-muted-foreground mt-2">
            Verwalten Sie alle Schuelerinnen und Schueler
          </p>
        </div>
        <div className="flex gap-2">
          {!showImport && !showForm && (
            <>
              <Button variant="outline" onClick={() => setShowImport(true)}>
                <Upload className="size-4 mr-1.5" />
                CSV Import
              </Button>
              <Button onClick={() => setShowForm(true)}>
                <Plus className="size-4 mr-1.5" />
                Schueler hinzufuegen
              </Button>
            </>
          )}
        </div>
      </div>

      {/* CSV Import */}
      {showImport && (
        <Card>
          <CardHeader>
            <CardTitle>CSV Import</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Importieren Sie Schueler aus einer CSV-Datei. Erwartete Spalten:
                Vorname, Nachname, Klasse (optional). Unterstuetzte Trennzeichen:
                Komma oder Semikolon.
              </p>
              <div className="flex items-center gap-3">
                <Input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.txt"
                  onChange={handleFileChange}
                  className="max-w-xs"
                />
              </div>

              {importPreview.length > 0 && (
                <div className="space-y-3">
                  <p className="text-sm font-medium">
                    Vorschau: {importPreview.length} Schueler gefunden
                  </p>
                  <div className="max-h-60 overflow-y-auto rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vorname</TableHead>
                          <TableHead>Nachname</TableHead>
                          <TableHead>Klasse</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {importPreview.slice(0, 20).map((row, i) => (
                          <TableRow key={i}>
                            <TableCell>{row.firstName}</TableCell>
                            <TableCell>{row.lastName}</TableCell>
                            <TableCell>{row.className || "-"}</TableCell>
                          </TableRow>
                        ))}
                        {importPreview.length > 20 && (
                          <TableRow>
                            <TableCell colSpan={3} className="text-center text-muted-foreground">
                              ... und {importPreview.length - 20} weitere
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleImport}>
                      <FileUp className="size-4 mr-1.5" />
                      {importPreview.length} Schueler importieren
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setImportPreview([]);
                        setShowImport(false);
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                    >
                      <X className="size-4 mr-1.5" />
                      Abbrechen
                    </Button>
                  </div>
                </div>
              )}

              {importPreview.length === 0 && (
                <Button
                  variant="outline"
                  onClick={() => setShowImport(false)}
                >
                  <X className="size-4 mr-1.5" />
                  Abbrechen
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingStudent ? "Schueler bearbeiten" : "Neuer Schueler"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label htmlFor="firstName">Vorname</Label>
                  <Input
                    id="firstName"
                    placeholder="Vorname"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="lastName">Nachname</Label>
                  <Input
                    id="lastName"
                    placeholder="Nachname"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Klasse</Label>
                  <Select value={classId} onValueChange={(val) => setClassId(val ?? "")}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Klasse waehlen" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Keine Klasse</SelectItem>
                      {classes.map((cls) => (
                        <SelectItem key={cls.id} value={cls.id}>
                          {cls.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit">
                  {editingStudent ? "Speichern" : "Hinzufuegen"}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  <X className="size-4 mr-1.5" />
                  Abbrechen
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Class Filter */}
      <div className="flex items-center gap-3">
        <Label className="text-sm">Filter nach Klasse:</Label>
        <Select value={selectedClassFilter} onValueChange={(val) => setSelectedClassFilter(val ?? "")}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Alle Klassen" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Alle Klassen</SelectItem>
            {classes.map((cls) => (
              <SelectItem key={cls.id} value={cls.id}>
                {cls.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">
          {filteredStudents.length} Schueler
        </span>
      </div>

      {/* Students grouped by class */}
      {Array.from(groupedStudents.entries())
        .sort(([a], [b]) => {
          if (a === "unassigned") return 1;
          if (b === "unassigned") return -1;
          return getClassName(a).localeCompare(getClassName(b));
        })
        .map(([classKey, classStudents]) => (
          <Card key={classKey}>
            <CardHeader>
              <CardTitle>
                {getClassName(classKey)} ({classStudents.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nachname</TableHead>
                    <TableHead>Vorname</TableHead>
                    <TableHead>Klasse</TableHead>
                    <TableHead className="text-right">Aktionen</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {classStudents
                    .sort((a, b) => a.lastName.localeCompare(b.lastName))
                    .map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">
                          {student.lastName}
                        </TableCell>
                        <TableCell>{student.firstName}</TableCell>
                        <TableCell>
                          {student.classId
                            ? getClassName(student.classId)
                            : student.class || "-"}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => handleEdit(student)}
                            >
                              <Pencil className="size-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="icon-sm"
                              onClick={() => handleDelete(student.id)}
                            >
                              <Trash2 className="size-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))}

      {filteredStudents.length === 0 && (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Noch keine Schueler vorhanden. Fuegen Sie Schueler hinzu oder
              importieren Sie eine CSV-Datei.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
