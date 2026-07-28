"use client";

import { useState, useMemo } from "react";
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
import { GradeEntry, GradeGroup } from "@/types";
import { Plus, Trash2, Pencil, X, AlertTriangle } from "lucide-react";

// Color for final grade display
function getGradeColor(grade: number): string {
  if (grade <= 1.5) return "text-green-600";
  if (grade <= 2.5) return "text-blue-600";
  if (grade <= 3.5) return "text-yellow-600";
  if (grade <= 4.5) return "text-orange-600";
  return "text-red-600";
}

function getGradeBg(grade: number): string {
  if (grade <= 1.5) return "bg-green-50 border-green-200";
  if (grade <= 2.5) return "bg-blue-50 border-blue-200";
  if (grade <= 3.5) return "bg-yellow-50 border-yellow-200";
  if (grade <= 4.5) return "bg-orange-50 border-orange-200";
  return "bg-red-50 border-red-200";
}

const DEFAULT_GROUPS = [
  { name: "Klassenarbeiten", weight: 50 },
  { name: "Muendliche Mitarbeit", weight: 30 },
  { name: "Hausaufgaben", weight: 20 },
];

export default function NotenrechnerPage() {
  const {
    students,
    subjects,
    gradeGroups,
    addGradeGroup,
    updateGradeGroup,
    deleteGradeGroup,
    gradeEntries,
    addGradeEntry,
    updateGradeEntry,
    deleteGradeEntry,
  } = useAppContext();

  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [selectedSubjectId, setSelectedSubjectId] = useState("");
  const [studentSearch, setStudentSearch] = useState("");

  // Grade group form
  const [showGroupForm, setShowGroupForm] = useState(false);
  const [editingGroup, setEditingGroup] = useState<GradeGroup | null>(null);
  const [groupName, setGroupName] = useState("");
  const [groupWeight, setGroupWeight] = useState("50");

  // Grade entry form
  const [showEntryForm, setShowEntryForm] = useState<string | null>(null); // groupId
  const [editingEntry, setEditingEntry] = useState<GradeEntry | null>(null);
  const [entryDescription, setEntryDescription] = useState("");
  const [entryValue, setEntryValue] = useState("3");
  const [entryWeight, setEntryWeight] = useState("1");
  const [entryDate, setEntryDate] = useState(new Date().toISOString().split("T")[0]);

  // Filter students by search
  const filteredStudents = useMemo(() => {
    if (!studentSearch.trim()) return students;
    const search = studentSearch.toLowerCase();
    return students.filter(
      (s) =>
        s.firstName.toLowerCase().includes(search) ||
        s.lastName.toLowerCase().includes(search)
    );
  }, [students, studentSearch]);

  // Get groups for selected subject
  const subjectGroups = useMemo(() => {
    if (!selectedSubjectId) return [];
    return gradeGroups.filter((g) => g.subjectId === selectedSubjectId);
  }, [gradeGroups, selectedSubjectId]);

  // Get entries for selected student, subject, and a specific group
  const getGroupEntries = (groupId: string): GradeEntry[] => {
    return gradeEntries.filter(
      (e) =>
        e.studentId === selectedStudentId &&
        e.subjectId === selectedSubjectId &&
        e.groupId === groupId
    );
  };

  // Calculate weighted average within a group
  const calculateGroupAverage = (groupId: string): number | null => {
    const entries = getGroupEntries(groupId);
    if (entries.length === 0) return null;
    const totalWeight = entries.reduce((sum, e) => sum + e.weight, 0);
    if (totalWeight === 0) return null;
    const weightedSum = entries.reduce((sum, e) => sum + e.value * e.weight, 0);
    return weightedSum / totalWeight;
  };

  // Calculate overall weighted average across groups
  const overallAverage = useMemo((): number | null => {
    if (subjectGroups.length === 0) return null;
    let totalWeight = 0;
    let weightedSum = 0;

    for (const group of subjectGroups) {
      const groupAvg = calculateGroupAverage(group.id);
      if (groupAvg !== null) {
        weightedSum += groupAvg * group.weight;
        totalWeight += group.weight;
      }
    }

    if (totalWeight === 0) return null;
    return weightedSum / totalWeight;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectGroups, gradeEntries, selectedStudentId, selectedSubjectId]);

  // Check if weights sum to 100
  const totalWeight = useMemo(() => {
    return subjectGroups.reduce((sum, g) => sum + g.weight, 0);
  }, [subjectGroups]);

  // Group form handlers
  const resetGroupForm = () => {
    setGroupName("");
    setGroupWeight("50");
    setEditingGroup(null);
    setShowGroupForm(false);
  };

  const handleEditGroup = (group: GradeGroup) => {
    setEditingGroup(group);
    setGroupName(group.name);
    setGroupWeight(String(group.weight));
    setShowGroupForm(true);
  };

  const handleSubmitGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName.trim() || !selectedSubjectId) return;

    const weight = parseFloat(groupWeight) || 0;

    if (editingGroup) {
      updateGradeGroup({
        ...editingGroup,
        name: groupName.trim(),
        weight,
      });
    } else {
      addGradeGroup({
        name: groupName.trim(),
        subjectId: selectedSubjectId,
        weight,
      });
    }
    resetGroupForm();
  };

  const handleDeleteGroup = (id: string) => {
    if (confirm("Notengruppe wirklich loeschen? Alle zugehoerigen Eintraege werden ebenfalls geloescht.")) {
      // Delete all entries in this group for this student/subject
      const entries = getGroupEntries(id);
      entries.forEach((e) => deleteGradeEntry(e.id));
      deleteGradeGroup(id);
    }
  };

  // Entry form handlers
  const resetEntryForm = () => {
    setEntryDescription("");
    setEntryValue("3");
    setEntryWeight("1");
    setEntryDate(new Date().toISOString().split("T")[0]);
    setEditingEntry(null);
    setShowEntryForm(null);
  };

  const handleEditEntry = (entry: GradeEntry, groupId: string) => {
    setEditingEntry(entry);
    setEntryDescription(entry.description);
    setEntryValue(String(entry.value));
    setEntryWeight(String(entry.weight));
    setEntryDate(entry.date);
    setShowEntryForm(groupId);
  };

  const handleSubmitEntry = (e: React.FormEvent, groupId: string) => {
    e.preventDefault();
    if (!entryDescription.trim() || !selectedStudentId || !selectedSubjectId) return;

    const value = parseFloat(entryValue) || 3;
    const weight = parseFloat(entryWeight) || 1;

    if (editingEntry) {
      updateGradeEntry({
        ...editingEntry,
        description: entryDescription.trim(),
        value: Math.min(6, Math.max(1, value)),
        weight: Math.max(0.1, weight),
        date: entryDate,
      });
    } else {
      addGradeEntry({
        studentId: selectedStudentId,
        subjectId: selectedSubjectId,
        description: entryDescription.trim(),
        value: Math.min(6, Math.max(1, value)),
        weight: Math.max(0.1, weight),
        groupId,
        date: entryDate,
      });
    }
    resetEntryForm();
  };

  const handleDeleteEntry = (id: string) => {
    deleteGradeEntry(id);
  };

  // Add default groups
  const handleAddDefaults = () => {
    if (!selectedSubjectId) return;
    DEFAULT_GROUPS.forEach((g) => {
      addGradeGroup({
        name: g.name,
        subjectId: selectedSubjectId,
        weight: g.weight,
      });
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Notenrechner</h1>
        <p className="text-muted-foreground mt-2">
          Berechnen Sie Noten mit individueller Gewichtung
        </p>
      </div>

      {/* Selection Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Schueler</Label>
              <div className="space-y-2">
                <Input
                  placeholder="Schueler suchen..."
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                />
                <Select
                  value={selectedStudentId}
                  onValueChange={(val) => setSelectedStudentId(val ?? selectedStudentId)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Schueler waehlen" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredStudents.map((student) => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.firstName} {student.lastName}
                        {student.class ? ` (${student.class})` : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Fach</Label>
              <Select
                value={selectedSubjectId}
                onValueChange={(val) => setSelectedSubjectId(val ?? selectedSubjectId)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Fach waehlen" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((sub) => (
                    <SelectItem key={sub.id} value={sub.id}>
                      {sub.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content */}
      {selectedStudentId && selectedSubjectId && (
        <>
          {/* Weight Warning */}
          {subjectGroups.length > 0 && totalWeight !== 100 && (
            <div className="flex items-center gap-2 rounded-lg border border-yellow-300 bg-yellow-50 p-3 text-sm text-yellow-800">
              <AlertTriangle className="size-4 shrink-0" />
              <span>
                Die Gewichtungen der Gruppen ergeben zusammen {totalWeight}% statt 100%.
              </span>
            </div>
          )}

          {/* Overall Grade Display */}
          {overallAverage !== null && (
            <Card className={`border-2 ${getGradeBg(overallAverage)}`}>
              <CardContent className="py-6 text-center">
                <p className="text-sm text-muted-foreground mb-1">Gesamtnote</p>
                <p className={`text-5xl font-bold ${getGradeColor(overallAverage)}`}>
                  {overallAverage.toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  {subjects.find((s) => s.id === selectedSubjectId)?.name} -{" "}
                  {students.find((s) => s.id === selectedStudentId)?.firstName}{" "}
                  {students.find((s) => s.id === selectedStudentId)?.lastName}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Grade Groups */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Notengruppen</h2>
            <div className="flex gap-2">
              {subjectGroups.length === 0 && (
                <Button variant="outline" size="sm" onClick={handleAddDefaults}>
                  Standardgruppen anlegen
                </Button>
              )}
              <Button size="sm" onClick={() => setShowGroupForm(true)}>
                <Plus className="size-4 mr-1.5" />
                Gruppe anlegen
              </Button>
            </div>
          </div>

          {/* Group Form */}
          {showGroupForm && (
            <Card>
              <CardHeader>
                <CardTitle>
                  {editingGroup ? "Gruppe bearbeiten" : "Neue Notengruppe"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitGroup} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="groupName">Name</Label>
                      <Input
                        id="groupName"
                        placeholder="z.B. Klassenarbeiten"
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="groupWeight">Gewichtung (%)</Label>
                      <Input
                        id="groupWeight"
                        type="number"
                        min="1"
                        max="100"
                        value={groupWeight}
                        onChange={(e) => setGroupWeight(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit">
                      {editingGroup ? "Speichern" : "Anlegen"}
                    </Button>
                    <Button type="button" variant="outline" onClick={resetGroupForm}>
                      <X className="size-4 mr-1.5" />
                      Abbrechen
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Groups List */}
          {subjectGroups.length === 0 && !showGroupForm ? (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">
                  Noch keine Notengruppen fuer dieses Fach angelegt. Erstellen Sie Gruppen oder verwenden Sie die Standardgruppen.
                </p>
              </CardContent>
            </Card>
          ) : (
            subjectGroups.map((group) => {
              const entries = getGroupEntries(group.id);
              const groupAvg = calculateGroupAverage(group.id);

              return (
                <Card key={group.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">
                        {group.name}{" "}
                        <span className="text-sm font-normal text-muted-foreground">
                          (Gewichtung: {group.weight}%)
                        </span>
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        {groupAvg !== null && (
                          <span className={`text-lg font-bold ${getGradeColor(groupAvg)}`}>
                            ⌀ {groupAvg.toFixed(2)}
                          </span>
                        )}
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleEditGroup(group)}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="icon-sm"
                          onClick={() => handleDeleteGroup(group.id)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {entries.length > 0 && (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Beschreibung</TableHead>
                            <TableHead className="text-center">Note</TableHead>
                            <TableHead className="text-center">Gewicht</TableHead>
                            <TableHead className="text-center">Datum</TableHead>
                            <TableHead className="text-right">Aktionen</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {entries.map((entry) => (
                            <TableRow key={entry.id}>
                              <TableCell>{entry.description}</TableCell>
                              <TableCell className="text-center font-semibold">
                                {entry.value}
                              </TableCell>
                              <TableCell className="text-center">
                                {entry.weight}
                              </TableCell>
                              <TableCell className="text-center text-sm">
                                {entry.date}
                              </TableCell>
                              <TableCell className="text-right">
                                <div className="flex justify-end gap-1">
                                  <Button
                                    variant="ghost"
                                    size="icon-sm"
                                    onClick={() => handleEditEntry(entry, group.id)}
                                  >
                                    <Pencil className="size-4" />
                                  </Button>
                                  <Button
                                    variant="destructive"
                                    size="icon-sm"
                                    onClick={() => handleDeleteEntry(entry.id)}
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

                    {entries.length === 0 && showEntryForm !== group.id && (
                      <p className="text-sm text-muted-foreground mb-3">
                        Noch keine Eintraege in dieser Gruppe.
                      </p>
                    )}

                    {/* Entry Form */}
                    {showEntryForm === group.id ? (
                      <form
                        onSubmit={(e) => handleSubmitEntry(e, group.id)}
                        className="mt-4 space-y-3 rounded-lg border p-4"
                      >
                        <div className="grid gap-3 sm:grid-cols-4">
                          <div className="space-y-1.5 sm:col-span-2">
                            <Label htmlFor={`desc-${group.id}`}>Beschreibung</Label>
                            <Input
                              id={`desc-${group.id}`}
                              placeholder="z.B. 1. Klassenarbeit"
                              value={entryDescription}
                              onChange={(e) => setEntryDescription(e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor={`value-${group.id}`}>Note (1-6)</Label>
                            <Input
                              id={`value-${group.id}`}
                              type="number"
                              min="1"
                              max="6"
                              step="0.5"
                              value={entryValue}
                              onChange={(e) => setEntryValue(e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor={`weight-${group.id}`}>Gewicht</Label>
                            <Input
                              id={`weight-${group.id}`}
                              type="number"
                              min="0.1"
                              step="0.1"
                              value={entryWeight}
                              onChange={(e) => setEntryWeight(e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-4">
                          <div className="space-y-1.5">
                            <Label htmlFor={`date-${group.id}`}>Datum</Label>
                            <Input
                              id={`date-${group.id}`}
                              type="date"
                              value={entryDate}
                              onChange={(e) => setEntryDate(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button type="submit" size="sm">
                            {editingEntry ? "Speichern" : "Hinzufuegen"}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={resetEntryForm}
                          >
                            <X className="size-4 mr-1.5" />
                            Abbrechen
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-3"
                        onClick={() => {
                          resetEntryForm();
                          setShowEntryForm(group.id);
                        }}
                      >
                        <Plus className="size-4 mr-1.5" />
                        Eintrag hinzufuegen
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })
          )}
        </>
      )}

      {(!selectedStudentId || !selectedSubjectId) && (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Bitte waehlen Sie einen Schueler und ein Fach, um die Notenberechnung zu starten.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
