"use client";

import { useState, useMemo } from "react";
import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Competency } from "@/types";
import { Plus } from "lucide-react";

// Default competencies per subject for auto-generation
const DEFAULT_COMPETENCIES: Record<string, { name: string; description: string; category: string }[]> = {
  deutsch: [
    { name: "Lesen - Sinnentnahme", description: "Texte sinnerfassend lesen", category: "Lesen" },
    { name: "Lesen - Vorlesen", description: "Fluessig und betont vorlesen", category: "Lesen" },
    { name: "Schreiben - Rechtschreibung", description: "Rechtschreibregeln anwenden", category: "Schreiben" },
    { name: "Schreiben - Texte verfassen", description: "Eigene Texte planen und verfassen", category: "Schreiben" },
    { name: "Sprechen - Gespraechsregeln", description: "Gespraechsregeln einhalten", category: "Sprechen/Zuhoeren" },
    { name: "Zuhoeren - Verstehen", description: "Gehoertes verstehen und wiedergeben", category: "Sprechen/Zuhoeren" },
  ],
  mathematik: [
    { name: "Zahlenraum - Orientierung", description: "Sich im Zahlenraum orientieren", category: "Zahlen/Operationen" },
    { name: "Grundrechenarten", description: "Addition, Subtraktion, Multiplikation, Division", category: "Zahlen/Operationen" },
    { name: "Sachaufgaben", description: "Sachaufgaben lesen, verstehen und loesen", category: "Sachaufgaben" },
    { name: "Geometrie - Formen", description: "Geometrische Formen erkennen und beschreiben", category: "Geometrie" },
    { name: "Groessen - Messen", description: "Mit Groessen und Einheiten rechnen", category: "Groessen/Messen" },
  ],
  sachunterricht: [
    { name: "Naturphaenomene", description: "Naturphaenomene beobachten und beschreiben", category: "Natur" },
    { name: "Experimente", description: "Experimente planen und durchfuehren", category: "Natur" },
    { name: "Gesellschaft", description: "Zusammenleben in der Gemeinschaft verstehen", category: "Gesellschaft" },
    { name: "Raum/Zeit", description: "Raeumliche und zeitliche Orientierung", category: "Raum/Zeit" },
    { name: "Technik", description: "Technische Zusammenhaenge erfassen", category: "Technik" },
  ],
  kunst: [
    { name: "Gestalten", description: "Kreatives Gestalten mit verschiedenen Materialien", category: "Gestalten" },
    { name: "Farbenlehre", description: "Farben kennen und gezielt einsetzen", category: "Gestalten" },
    { name: "Betrachten", description: "Kunstwerke betrachten und beschreiben", category: "Betrachten" },
    { name: "Techniken", description: "Verschiedene Techniken anwenden", category: "Techniken" },
  ],
  musik: [
    { name: "Singen", description: "Lieder melodisch sicher singen", category: "Musizieren" },
    { name: "Rhythmus", description: "Rhythmen erkennen und umsetzen", category: "Musizieren" },
    { name: "Musikhoeren", description: "Musik aufmerksam hoeren und beschreiben", category: "Hoeren" },
    { name: "Instrumente", description: "Instrumente kennen und spielen", category: "Musizieren" },
  ],
  sport: [
    { name: "Ausdauer", description: "Ausdauernd laufen und sich belasten", category: "Fitness" },
    { name: "Koordination", description: "Koordinative Faehigkeiten zeigen", category: "Bewegung" },
    { name: "Teamspiel", description: "Fair im Team spielen", category: "Spiele" },
    { name: "Turnen", description: "Grundlegende Turnelemente ausfuehren", category: "Turnen" },
    { name: "Schwimmen", description: "Schwimmtechniken beherrschen", category: "Schwimmen" },
  ],
  "religion-ethik": [
    { name: "Werte", description: "Werte und Normen reflektieren", category: "Ethik" },
    { name: "Geschichten", description: "Religioese Geschichten kennen", category: "Religion" },
    { name: "Gemeinschaft", description: "Verantwortung in der Gemeinschaft uebernehmen", category: "Gemeinschaft" },
    { name: "Toleranz", description: "Andere Meinungen und Kulturen respektieren", category: "Gemeinschaft" },
  ],
  englisch: [
    { name: "Hoerverstehen", description: "Englische Begriffe und Saetze verstehen", category: "Hoeren" },
    { name: "Sprechen", description: "Einfache Saetze auf Englisch sprechen", category: "Sprechen" },
    { name: "Wortschatz", description: "Wortschatz erweitern und anwenden", category: "Wortschatz" },
    { name: "Lesen", description: "Einfache englische Texte lesen", category: "Lesen" },
  ],
};

// Rating color classes
function getRatingColor(rating: number | null): string {
  switch (rating) {
    case 1: return "bg-green-500 text-white hover:bg-green-600";
    case 2: return "bg-blue-400 text-white hover:bg-blue-500";
    case 3: return "bg-yellow-400 text-black hover:bg-yellow-500";
    case 4: return "bg-red-400 text-white hover:bg-red-500";
    default: return "bg-muted text-muted-foreground hover:bg-muted/80";
  }
}

export default function KompetenzrasterPage() {
  const {
    classes,
    students,
    subjects,
    competencyGrids,
    addCompetencyGrid,
    competencyRatings,
    addCompetencyRating,
    updateCompetencyRating,
    deleteCompetencyRating,
  } = useAppContext();

  const [selectedClassId, setSelectedClassId] = useState("");
  const [selectedSubjectId, setSelectedSubjectId] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("1");

  // Get students for selected class
  const classStudents = useMemo(() => {
    if (!selectedClassId) return [];
    return students.filter((s) => s.classId === selectedClassId);
  }, [students, selectedClassId]);

  // Get selected class info
  const selectedClass = useMemo(() => {
    return classes.find((c) => c.id === selectedClassId);
  }, [classes, selectedClassId]);

  // Find existing competency grid for selected subject + grade
  const currentGrid = useMemo(() => {
    if (!selectedSubjectId || !selectedClass) return null;
    return competencyGrids.find(
      (g) => g.subjectId === selectedSubjectId && g.grade === selectedClass.grade
    ) || null;
  }, [competencyGrids, selectedSubjectId, selectedClass]);

  // Get rating for a student + competency + semester
  const getRating = (studentId: string, competencyId: string): number | null => {
    const rating = competencyRatings.find(
      (r) =>
        r.studentId === studentId &&
        r.competencyId === competencyId &&
        r.semester === selectedSemester
    );
    return rating ? rating.rating : null;
  };

  // Handle clicking a rating cell - cycles through 1,2,3,4,null
  const handleRatingClick = (studentId: string, competencyId: string) => {
    const currentRating = getRating(studentId, competencyId);
    const existingRating = competencyRatings.find(
      (r) =>
        r.studentId === studentId &&
        r.competencyId === competencyId &&
        r.semester === selectedSemester
    );

    if (currentRating === null) {
      // No rating yet, set to 1
      addCompetencyRating({
        studentId,
        competencyId,
        rating: 1,
        semester: selectedSemester,
      });
    } else if (currentRating === 4) {
      // Clear rating
      deleteCompetencyRating(studentId, competencyId, selectedSemester);
    } else {
      // Cycle to next
      const nextRating = (currentRating + 1) as 1 | 2 | 3 | 4;
      if (existingRating) {
        updateCompetencyRating({
          ...existingRating,
          rating: nextRating,
        });
      }
    }
  };

  // Calculate average for a student across all competencies
  const getStudentAverage = (studentId: string): string => {
    if (!currentGrid) return "-";
    const ratings = currentGrid.competencies
      .map((c) => getRating(studentId, c.id))
      .filter((r): r is number => r !== null);
    if (ratings.length === 0) return "-";
    const avg = ratings.reduce((sum, r) => sum + r, 0) / ratings.length;
    return avg.toFixed(2);
  };

  // Calculate average for a competency across all students
  const getCompetencyAverage = (competencyId: string): string => {
    const ratings = classStudents
      .map((s) => getRating(s.id, competencyId))
      .filter((r): r is number => r !== null);
    if (ratings.length === 0) return "-";
    const avg = ratings.reduce((sum, r) => sum + r, 0) / ratings.length;
    return avg.toFixed(2);
  };

  // Create default competency grid
  const handleCreateGrid = () => {
    if (!selectedSubjectId || !selectedClass) return;

    const defaultComps = DEFAULT_COMPETENCIES[selectedSubjectId] || [
      { name: "Kompetenz 1", description: "Beschreibung", category: "Allgemein" },
      { name: "Kompetenz 2", description: "Beschreibung", category: "Allgemein" },
      { name: "Kompetenz 3", description: "Beschreibung", category: "Allgemein" },
      { name: "Kompetenz 4", description: "Beschreibung", category: "Allgemein" },
    ];

    const competencies: Competency[] = defaultComps.map((c, idx) => ({
      id: `${selectedSubjectId}-${selectedClass.grade}-${idx}`,
      name: c.name,
      description: c.description,
      category: c.category,
    }));

    const subjectName = subjects.find((s) => s.id === selectedSubjectId)?.name || selectedSubjectId;

    addCompetencyGrid({
      name: `${subjectName} - Klasse ${selectedClass.grade}`,
      grade: selectedClass.grade,
      subjectId: selectedSubjectId,
      competencies,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Kompetenzraster</h1>
        <p className="text-muted-foreground mt-2">
          Bewerten Sie Kompetenzen per Klick (1-4 Skala)
        </p>
      </div>

      {/* Selection Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Klasse</Label>
              <Select
                value={selectedClassId}
                onValueChange={(val) => setSelectedClassId(val ?? selectedClassId)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Klasse waehlen" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((cls) => (
                    <SelectItem key={cls.id} value={cls.id}>
                      {cls.name} (Klasse {cls.grade})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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

            <div className="space-y-1.5">
              <Label>Halbjahr</Label>
              <Select
                value={selectedSemester}
                onValueChange={(val) => setSelectedSemester(val ?? selectedSemester)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Halbjahr waehlen" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Halbjahr 1</SelectItem>
                  <SelectItem value="2">Halbjahr 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content Area */}
      {selectedClassId && selectedSubjectId && (
        <>
          {!currentGrid ? (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground mb-4">
                  Fuer dieses Fach und diese Klassenstufe existiert noch kein Kompetenzraster.
                </p>
                <Button onClick={handleCreateGrid}>
                  <Plus className="size-4 mr-1.5" />
                  Kompetenzraster erstellen
                </Button>
              </CardContent>
            </Card>
          ) : classStudents.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">
                  Keine Schueler in dieser Klasse gefunden. Bitte weisen Sie zuerst Schueler der Klasse zu.
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>{currentGrid.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex flex-wrap gap-3 text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block size-4 rounded-full bg-green-500" /> 1 = sehr gut
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block size-4 rounded-full bg-blue-400" /> 2 = gut
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block size-4 rounded-full bg-yellow-400" /> 3 = befriedigend
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block size-4 rounded-full bg-red-400" /> 4 = ausreichend
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[180px]">Kompetenz</TableHead>
                        {classStudents.map((student) => (
                          <TableHead key={student.id} className="text-center min-w-[60px]">
                            <span className="text-xs">
                              {student.firstName.charAt(0)}. {student.lastName}
                            </span>
                          </TableHead>
                        ))}
                        <TableHead className="text-center min-w-[60px] font-bold">
                          ⌀
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {currentGrid.competencies.map((competency) => (
                        <TableRow key={competency.id}>
                          <TableCell>
                            <div>
                              <span className="font-medium text-sm">{competency.name}</span>
                              <span className="block text-xs text-muted-foreground">
                                {competency.category}
                              </span>
                            </div>
                          </TableCell>
                          {classStudents.map((student) => {
                            const rating = getRating(student.id, competency.id);
                            return (
                              <TableCell key={student.id} className="text-center p-1">
                                <button
                                  onClick={() => handleRatingClick(student.id, competency.id)}
                                  className={`inline-flex size-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${getRatingColor(rating)}`}
                                  title={`${student.firstName} ${student.lastName} - ${competency.name}: Klicken zum Aendern`}
                                >
                                  {rating ?? "-"}
                                </button>
                              </TableCell>
                            );
                          })}
                          <TableCell className="text-center font-semibold text-sm">
                            {getCompetencyAverage(competency.id)}
                          </TableCell>
                        </TableRow>
                      ))}
                      {/* Average row */}
                      <TableRow className="border-t-2 font-semibold">
                        <TableCell>Durchschnitt</TableCell>
                        {classStudents.map((student) => (
                          <TableCell key={student.id} className="text-center text-sm">
                            {getStudentAverage(student.id)}
                          </TableCell>
                        ))}
                        <TableCell className="text-center">-</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {!selectedClassId && (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Bitte waehlen Sie eine Klasse und ein Fach, um das Kompetenzraster anzuzeigen.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
