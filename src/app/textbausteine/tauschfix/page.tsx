"use client";

import { useState, useMemo } from "react";
import { useAppContext } from "@/lib/context";
import { Card, CardContent } from "@/components/ui/card";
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
import { COMPETENCY_AREAS, PERFORMANCE_LEVELS } from "@/lib/textbausteine";
import { Share2, Download, Search, Users, User } from "lucide-react";

export default function TauschfixPage() {
  const { sharedTextBlocks, updateSharedTextBlock, addSharedTextBlock, subjects, currentRole } =
    useAppContext();

  const [selectedSubject, setSelectedSubject] = useState<string>("alle");
  const [selectedArea, setSelectedArea] = useState<string>("alle");
  const [selectedLevel, setSelectedLevel] = useState<string>("alle");
  const [searchText, setSearchText] = useState("");
  const [viewMode, setViewMode] = useState<"shared" | "personal">("shared");

  // Get competency areas based on selected subject
  const areas = useMemo(() => {
    if (selectedSubject === "alle") return [];
    return COMPETENCY_AREAS[selectedSubject] || [];
  }, [selectedSubject]);

  // Filter shared blocks (isShared = true)
  const sharedBlocks = useMemo(() => {
    return sharedTextBlocks.filter((b) => b.isShared);
  }, [sharedTextBlocks]);

  // Filter personal blocks (isShared = false)
  const personalBlocks = useMemo(() => {
    return sharedTextBlocks.filter((b) => !b.isShared);
  }, [sharedTextBlocks]);

  // Apply filters to blocks depending on view mode
  const filteredBlocks = useMemo(() => {
    const sourceBlocks = viewMode === "shared" ? sharedBlocks : personalBlocks;

    return sourceBlocks.filter((block) => {
      // Subject filter
      if (selectedSubject !== "alle" && block.subjectId !== selectedSubject) {
        return false;
      }
      // Competency area filter
      if (selectedArea !== "alle" && block.competencyArea !== selectedArea) {
        return false;
      }
      // Level filter
      if (selectedLevel !== "alle" && block.level !== selectedLevel) {
        return false;
      }
      // Text search
      if (
        searchText.trim() &&
        !block.text.toLowerCase().includes(searchText.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [
    viewMode,
    sharedBlocks,
    personalBlocks,
    selectedSubject,
    selectedArea,
    selectedLevel,
    searchText,
  ]);

  const handleShareBlock = (block: typeof sharedTextBlocks[0]) => {
    updateSharedTextBlock({ ...block, isShared: true });
  };

  const handleUnshareBlock = (block: typeof sharedTextBlocks[0]) => {
    updateSharedTextBlock({ ...block, isShared: false });
  };

  const handleImportBlock = (block: typeof sharedTextBlocks[0]) => {
    addSharedTextBlock({
      subjectId: block.subjectId,
      level: block.level,
      text: block.text,
      authorId: currentRole,
      schoolId: block.schoolId,
      isShared: false,
      category: block.category,
      competencyArea: block.competencyArea,
    });
  };

  const getSubjectName = (subjectId: string): string => {
    const subject = subjects.find((s) => s.id === subjectId);
    return subject?.name || subjectId;
  };

  const getLevelBadgeColor = (level: string): string => {
    switch (level) {
      case "sehr gut":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      case "gut":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
      case "befriedigend":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "ausreichend":
        return "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">tauschfix - Textbaustein-Pool</h1>
        <p className="text-muted-foreground mt-2">
          Tauschen und teilen Sie Textbausteine mit dem Kollegium.
        </p>
      </div>

      {/* View Mode Tabs */}
      <div className="flex gap-2">
        <Button
          variant={viewMode === "shared" ? "default" : "outline"}
          onClick={() => setViewMode("shared")}
        >
          <Users className="size-4 mr-1.5" />
          Geteilte Bausteine ({sharedBlocks.length})
        </Button>
        <Button
          variant={viewMode === "personal" ? "default" : "outline"}
          onClick={() => setViewMode("personal")}
        >
          <User className="size-4 mr-1.5" />
          Meine Bausteine ({personalBlocks.length})
        </Button>
      </div>

      {/* Filter Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Subject Filter */}
            <div className="space-y-1.5">
              <Label>Fach</Label>
              <Select
                value={selectedSubject}
                onValueChange={(val) => {
                  setSelectedSubject(val ?? "alle");
                  setSelectedArea("alle");
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Alle Faecher" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alle">Alle Faecher</SelectItem>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Competency Area Filter */}
            <div className="space-y-1.5">
              <Label>Kompetenzbereich</Label>
              <Select
                value={selectedArea}
                onValueChange={(val) => setSelectedArea(val ?? "alle")}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Alle Bereiche" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alle">Alle Bereiche</SelectItem>
                  {areas.map((area) => (
                    <SelectItem key={area} value={area}>
                      {area}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Level Filter */}
            <div className="space-y-1.5">
              <Label>Leistungsniveau</Label>
              <Select
                value={selectedLevel}
                onValueChange={(val) => setSelectedLevel(val ?? "alle")}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Alle Niveaus" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alle">Alle</SelectItem>
                  {PERFORMANCE_LEVELS.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Text Search */}
            <div className="space-y-1.5">
              <Label>Suche</Label>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Text durchsuchen..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        {filteredBlocks.length}{" "}
        {filteredBlocks.length === 1 ? "Baustein" : "Bausteine"} gefunden
      </p>

      {/* Block List */}
      {filteredBlocks.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              {viewMode === "shared"
                ? "Keine geteilten Bausteine gefunden. Teilen Sie eigene Bausteine mit dem Kollegium!"
                : "Keine persoenlichen Bausteine gefunden. Erstellen Sie Bausteine in klickfix oder importieren Sie geteilte Bausteine."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredBlocks.map((block) => (
            <Card key={block.id}>
              <CardContent className="py-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1 space-y-2">
                    <p className="text-sm">{block.text}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium">
                        {getSubjectName(block.subjectId)}
                      </span>
                      {block.competencyArea && (
                        <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium">
                          {block.competencyArea}
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${getLevelBadgeColor(block.level)}`}
                      >
                        {block.level}
                      </span>
                      {block.authorId && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                          <User className="size-3" />
                          {block.authorId === currentRole
                            ? "Eigener"
                            : block.authorId}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    {viewMode === "shared" ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleImportBlock(block)}
                      >
                        <Download className="size-4 mr-1.5" />
                        Importieren
                      </Button>
                    ) : (
                      <>
                        {block.isShared ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUnshareBlock(block)}
                          >
                            <Share2 className="size-4 mr-1.5" />
                            Zuruecknehmen
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleShareBlock(block)}
                          >
                            <Share2 className="size-4 mr-1.5" />
                            Teilen
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
