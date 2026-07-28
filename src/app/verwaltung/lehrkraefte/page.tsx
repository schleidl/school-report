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
import { Teacher, TeacherRole } from "@/types";
import { Plus, Pencil, Trash2, X } from "lucide-react";

const ROLE_OPTIONS: { value: TeacherRole; label: string }[] = [
  { value: "schulleitung", label: "Schulleitung" },
  { value: "klassenleitung", label: "Klassenleitung" },
  { value: "fachlehrkraft", label: "Fachlehrkraft" },
];

const ROLE_LABELS: Record<TeacherRole, string> = {
  schulleitung: "Schulleitung",
  klassenleitung: "Klassenleitung",
  fachlehrkraft: "Fachlehrkraft",
};

const ROLE_COLORS: Record<TeacherRole, string> = {
  schulleitung: "bg-purple-100 text-purple-800",
  klassenleitung: "bg-blue-100 text-blue-800",
  fachlehrkraft: "bg-green-100 text-green-800",
};

export default function LehrkraeftePage() {
  const { teachers, addTeacher, updateTeacher, deleteTeacher, subjects, classes } =
    useAppContext();

  const [showForm, setShowForm] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<TeacherRole>("fachlehrkraft");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedClassIds, setSelectedClassIds] = useState<string[]>([]);

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setRole("fachlehrkraft");
    setSelectedSubjects([]);
    setSelectedClassIds([]);
    setEditingTeacher(null);
    setShowForm(false);
  };

  const handleEdit = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setFirstName(teacher.firstName);
    setLastName(teacher.lastName);
    setEmail(teacher.email);
    setRole(teacher.role);
    setSelectedSubjects(teacher.subjects || []);
    setSelectedClassIds(teacher.classIds || []);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) return;

    if (editingTeacher) {
      updateTeacher({
        ...editingTeacher,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        role,
        subjects: role === "fachlehrkraft" ? selectedSubjects : [],
        classIds: role === "klassenleitung" ? selectedClassIds : [],
      });
    } else {
      addTeacher({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        role,
        subjects: role === "fachlehrkraft" ? selectedSubjects : [],
        classIds: role === "klassenleitung" ? selectedClassIds : [],
      });
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm("Lehrkraft wirklich loeschen?")) {
      deleteTeacher(id);
    }
  };

  const toggleSubject = (subjectId: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subjectId)
        ? prev.filter((s) => s !== subjectId)
        : [...prev, subjectId]
    );
  };

  const toggleClassId = (classId: string) => {
    setSelectedClassIds((prev) =>
      prev.includes(classId)
        ? prev.filter((c) => c !== classId)
        : [...prev, classId]
    );
  };

  const activeSubjects = subjects.filter((s) => s.active !== false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Lehrkraefte</h1>
          <p className="text-muted-foreground mt-2">
            Verwalten Sie das Kollegium
          </p>
        </div>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>
            <Plus className="size-4 mr-1.5" />
            Lehrkraft hinzufuegen
          </Button>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingTeacher ? "Lehrkraft bearbeiten" : "Neue Lehrkraft"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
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
                  <Label htmlFor="email">E-Mail</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@schule.de"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Rolle</Label>
                  <Select
                    value={role}
                    onValueChange={(val) => setRole((val ?? role) as TeacherRole)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Rolle waehlen" />
                    </SelectTrigger>
                    <SelectContent>
                      {ROLE_OPTIONS.map((r) => (
                        <SelectItem key={r.value} value={r.value}>
                          {r.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Subject multi-select for Fachlehrkraft */}
              {role === "fachlehrkraft" && (
                <div className="space-y-1.5">
                  <Label>Faecher</Label>
                  <div className="flex flex-wrap gap-2">
                    {activeSubjects.map((subject) => (
                      <button
                        key={subject.id}
                        type="button"
                        onClick={() => toggleSubject(subject.id)}
                        className={`rounded-md border px-2.5 py-1 text-sm transition-colors ${
                          selectedSubjects.includes(subject.id)
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background hover:bg-muted border-border"
                        }`}
                      >
                        {subject.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Class assignment for Klassenleitung */}
              {role === "klassenleitung" && classes.length > 0 && (
                <div className="space-y-1.5">
                  <Label>Klassenzuordnung</Label>
                  <div className="flex flex-wrap gap-2">
                    {classes.map((cls) => (
                      <button
                        key={cls.id}
                        type="button"
                        onClick={() => toggleClassId(cls.id)}
                        className={`rounded-md border px-2.5 py-1 text-sm transition-colors ${
                          selectedClassIds.includes(cls.id)
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background hover:bg-muted border-border"
                        }`}
                      >
                        {cls.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Button type="submit">
                  {editingTeacher ? "Speichern" : "Hinzufuegen"}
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

      {/* Teacher List */}
      <Card>
        <CardHeader>
          <CardTitle>Kollegium ({teachers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {teachers.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              Noch keine Lehrkraefte angelegt.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>E-Mail</TableHead>
                  <TableHead>Rolle</TableHead>
                  <TableHead>Faecher / Klassen</TableHead>
                  <TableHead className="text-right">Aktionen</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teachers.map((teacher) => (
                  <TableRow key={teacher.id}>
                    <TableCell className="font-medium">
                      {teacher.firstName} {teacher.lastName}
                    </TableCell>
                    <TableCell>{teacher.email || "-"}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${ROLE_COLORS[teacher.role]}`}
                      >
                        {ROLE_LABELS[teacher.role]}
                      </span>
                    </TableCell>
                    <TableCell>
                      {teacher.role === "fachlehrkraft" &&
                        teacher.subjects.length > 0 && (
                          <span className="text-sm text-muted-foreground">
                            {teacher.subjects
                              .map(
                                (sId) =>
                                  subjects.find((s) => s.id === sId)?.name || sId
                              )
                              .join(", ")}
                          </span>
                        )}
                      {teacher.role === "klassenleitung" &&
                        teacher.classIds.length > 0 && (
                          <span className="text-sm text-muted-foreground">
                            {teacher.classIds
                              .map(
                                (cId) =>
                                  classes.find((c) => c.id === cId)?.name || cId
                              )
                              .join(", ")}
                          </span>
                        )}
                      {teacher.role === "schulleitung" && (
                        <span className="text-sm text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleEdit(teacher)}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="icon-sm"
                          onClick={() => handleDelete(teacher.id)}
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
