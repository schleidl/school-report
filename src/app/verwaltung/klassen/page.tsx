"use client";

import { useState } from "react";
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
import { SchoolClass, GradeLevel } from "@/types";
import { Plus, Pencil, Trash2, X, Users } from "lucide-react";
import Link from "next/link";

const GRADE_LEVELS: { value: string; label: string }[] = [
  { value: "1", label: "Klasse 1" },
  { value: "2", label: "Klasse 2" },
  { value: "3", label: "Klasse 3" },
  { value: "4", label: "Klasse 4" },
];

export default function KlassenPage() {
  const { classes, addClass, updateClass, deleteClass, teachers, students, schoolSettings } =
    useAppContext();

  const [showForm, setShowForm] = useState(false);
  const [editingClass, setEditingClass] = useState<SchoolClass | null>(null);

  const [name, setName] = useState("");
  const [grade, setGrade] = useState<string>("1");
  const [schoolYear, setSchoolYear] = useState(
    schoolSettings?.schoolYear || "2024/2025"
  );
  const [classTeacherId, setClassTeacherId] = useState("");

  // Only teachers with role "klassenleitung" or "schulleitung" can be class teachers
  const availableTeachers = teachers.filter(
    (t) => t.role === "klassenleitung" || t.role === "schulleitung"
  );

  const resetForm = () => {
    setName("");
    setGrade("1");
    setSchoolYear(schoolSettings?.schoolYear || "2024/2025");
    setClassTeacherId("");
    setEditingClass(null);
    setShowForm(false);
  };

  const handleEdit = (cls: SchoolClass) => {
    setEditingClass(cls);
    setName(cls.name);
    setGrade(String(cls.grade));
    setSchoolYear(cls.schoolYear);
    setClassTeacherId(cls.classTeacherId);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const gradeLevel = parseInt(grade) as GradeLevel;
    const effectiveTeacherId = classTeacherId && classTeacherId !== "none" ? classTeacherId : "";

    if (editingClass) {
      updateClass({
        ...editingClass,
        name: name.trim(),
        grade: gradeLevel,
        schoolYear,
        classTeacherId: effectiveTeacherId,
      });
    } else {
      addClass({
        name: name.trim(),
        grade: gradeLevel,
        schoolYear,
        classTeacherId: effectiveTeacherId,
        studentIds: [],
      });
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm("Klasse wirklich loeschen?")) {
      deleteClass(id);
    }
  };

  const getStudentCount = (classId: string) => {
    return students.filter((s) => s.classId === classId).length;
  };

  const getTeacherName = (teacherId: string) => {
    const teacher = teachers.find((t) => t.id === teacherId);
    if (!teacher) return "-";
    return `${teacher.firstName} ${teacher.lastName}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Klassen</h1>
          <p className="text-muted-foreground mt-2">
            Verwalten Sie Ihre Schulklassen
          </p>
        </div>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>
            <Plus className="size-4 mr-1.5" />
            Klasse anlegen
          </Button>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingClass ? "Klasse bearbeiten" : "Neue Klasse"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name">Klassenname</Label>
                  <Input
                    id="name"
                    placeholder="z.B. 3a"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Klassenstufe</Label>
                  <Select value={grade} onValueChange={(val) => setGrade(val ?? grade)}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Stufe waehlen" />
                    </SelectTrigger>
                    <SelectContent>
                      {GRADE_LEVELS.map((gl) => (
                        <SelectItem key={gl.value} value={gl.value}>
                          {gl.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="schoolYear">Schuljahr</Label>
                  <Input
                    id="schoolYear"
                    placeholder="z.B. 2024/2025"
                    value={schoolYear}
                    onChange={(e) => setSchoolYear(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Klassenleitung</Label>
                  <Select value={classTeacherId} onValueChange={(val) => setClassTeacherId(val ?? "")}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Lehrkraft waehlen" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Keine Zuordnung</SelectItem>
                      {availableTeachers.map((t) => (
                        <SelectItem key={t.id} value={t.id}>
                          {t.firstName} {t.lastName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit">
                  {editingClass ? "Speichern" : "Anlegen"}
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

      {/* Classes List */}
      <Card>
        <CardHeader>
          <CardTitle>Klassen ({classes.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {classes.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              Noch keine Klassen angelegt.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Klasse</TableHead>
                  <TableHead>Stufe</TableHead>
                  <TableHead>Schuljahr</TableHead>
                  <TableHead>Klassenleitung</TableHead>
                  <TableHead>Schueler</TableHead>
                  <TableHead className="text-right">Aktionen</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classes.map((cls) => (
                  <TableRow key={cls.id}>
                    <TableCell className="font-medium">{cls.name}</TableCell>
                    <TableCell>Klasse {cls.grade}</TableCell>
                    <TableCell>{cls.schoolYear}</TableCell>
                    <TableCell>{getTeacherName(cls.classTeacherId)}</TableCell>
                    <TableCell>
                      <Link
                        href={`/verwaltung/schueler?klasse=${cls.id}`}
                        className="inline-flex items-center gap-1 text-primary hover:underline"
                      >
                        <Users className="size-3.5" />
                        {getStudentCount(cls.id)} Schueler
                      </Link>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleEdit(cls)}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="icon-sm"
                          onClick={() => handleDelete(cls.id)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
