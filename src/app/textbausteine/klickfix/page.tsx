"use client";

import { useState } from "react";
import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { SUBJECTS } from "@/lib/subjects";
import {
  COMPETENCY_AREAS,
  PERFORMANCE_LEVELS,
  getTextbausteineBySubject,
  Textbaustein,
  PerformanceLevel,
} from "@/lib/textbausteine";
import { Plus, Copy, Trash2, X, Sparkles } from "lucide-react";

export default function KlickfixPage() {
  const { sharedTextBlocks, addSharedTextBlock, deleteSharedTextBlock, currentRole } =
    useAppContext();

  const [selectedSubject, setSelectedSubject] = useState("deutsch");
  const [selectedArea, setSelectedArea] = useState<string>("alle");
  const [composedBlocks, setComposedBlocks] = useState<
    { id: string; text: string }[]
  >([]);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Custom block form state
  const [newBlockText, setNewBlockText] = useState("");
  const [newBlockLevel, setNewBlockLevel] = useState<string>("gut");
  const [newBlockArea, setNewBlockArea] = useState<string>("");

  // Get built-in blocks for selected subject
  const builtInBlocks = getTextbausteineBySubject(selectedSubject);

  // Get personal custom blocks for the subject
  const personalBlocks = sharedTextBlocks.filter(
    (b) => b.subjectId === selectedSubject && !b.isShared
  );

  // Combine all blocks, mapping personal blocks to Textbaustein shape
  const allBlocks: (Textbaustein & { isCustom?: boolean })[] = [
    ...builtInBlocks.map((b) => ({ ...b, isCustom: false })),
    ...personalBlocks.map((b) => ({
      id: b.id,
      subjectId: b.subjectId,
      level: b.level as PerformanceLevel,
      text: b.text,
      competencyArea: b.competencyArea,
      isCustom: true,
    })),
  ];

  // Filter by area
  const filteredBlocks =
    selectedArea === "alle"
      ? allBlocks
      : allBlocks.filter((b) => b.competencyArea === selectedArea);

  // Group by level
  const blocksByLevel = PERFORMANCE_LEVELS.map((level) => ({
    level,
    blocks: filteredBlocks.filter((b) => b.level === level),
  }));

  const areas = COMPETENCY_AREAS[selectedSubject] || [];

  const handleBlockClick = (block: { id: string; text: string }) => {
    setComposedBlocks((prev) => [...prev, { id: block.id, text: block.text }]);
  };

  const handleRemoveBlock = (index: number) => {
    setComposedBlocks((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClear = () => {
    setComposedBlocks([]);
  };

  const composedText = composedBlocks.map((b) => b.text).join(" ");

  const handleCopy = () => {
    if (composedText) {
      navigator.clipboard.writeText(composedText);
    }
  };

  const handleCreateBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlockText.trim() || !newBlockArea) return;

    addSharedTextBlock({
      subjectId: selectedSubject,
      level: newBlockLevel,
      text: newBlockText.trim(),
      authorId: currentRole,
      schoolId: "current-school",
      isShared: false,
      category: "",
      competencyArea: newBlockArea,
    });

    setNewBlockText("");
    setNewBlockLevel("gut");
    setNewBlockArea("");
    setDialogOpen(false);
  };

  const handleDeleteCustomBlock = (id: string) => {
    deleteSharedTextBlock(id);
  };

  const getLevelColor = (level: PerformanceLevel) => {
    switch (level) {
      case "sehr gut":
        return "bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-800";
      case "gut":
        return "bg-blue-50 border-blue-200 dark:bg-blue-950/30 dark:border-blue-800";
      case "befriedigend":
        return "bg-yellow-50 border-yellow-200 dark:bg-yellow-950/30 dark:border-yellow-800";
      case "ausreichend":
        return "bg-orange-50 border-orange-200 dark:bg-orange-950/30 dark:border-orange-800";
    }
  };

  const getLevelHeaderColor = (level: PerformanceLevel) => {
    switch (level) {
      case "sehr gut":
        return "text-green-700 dark:text-green-400";
      case "gut":
        return "text-blue-700 dark:text-blue-400";
      case "befriedigend":
        return "text-yellow-700 dark:text-yellow-400";
      case "ausreichend":
        return "text-orange-700 dark:text-orange-400";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">klickfix - Textbausteine</h1>
          <p className="text-muted-foreground mt-2">
            Waehlen Sie Textbausteine per Klick aus und erstellen Sie
            individuelle Beurteilungstexte.
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger
            render={
              <Button>
                <Plus className="size-4 mr-1.5" />
                Eigener Baustein
              </Button>
            }
          />
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Eigenen Textbaustein erstellen</DialogTitle>
              <DialogDescription>
                Erstellen Sie einen persoenlichen Textbaustein fuer das Fach{" "}
                {SUBJECTS.find((s) => s.id === selectedSubject)?.name}.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateBlock} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Kompetenzbereich</Label>
                <Select
                  value={newBlockArea}
                  onValueChange={(val) => setNewBlockArea(val ?? "")}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Bereich waehlen" />
                  </SelectTrigger>
                  <SelectContent>
                    {areas.map((area) => (
                      <SelectItem key={area} value={area}>
                        {area}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Leistungsniveau</Label>
                <Select
                  value={newBlockLevel}
                  onValueChange={(val) => setNewBlockLevel(val ?? "gut")}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Niveau waehlen" />
                  </SelectTrigger>
                  <SelectContent>
                    {PERFORMANCE_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="blockText">Text</Label>
                <Textarea
                  id="blockText"
                  placeholder="z.B. liest mit grosser Begeisterung und sicherem Ausdruck vor."
                  value={newBlockText}
                  onChange={(e) => setNewBlockText(e.target.value)}
                  required
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit">Erstellen</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                >
                  Abbrechen
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Subject Selector and Area Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <Label>Fach</Label>
              <Select
                value={selectedSubject}
                onValueChange={(val) => {
                  setSelectedSubject(val ?? selectedSubject);
                  setSelectedArea("alle");
                }}
              >
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Fach waehlen" />
                </SelectTrigger>
                <SelectContent>
                  {SUBJECTS.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Button
                variant={selectedArea === "alle" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedArea("alle")}
              >
                Alle
              </Button>
              {areas.map((area) => (
                <Button
                  key={area}
                  variant={selectedArea === area ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedArea(area)}
                >
                  {area}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Text Blocks by Level */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {blocksByLevel.map(({ level, blocks }) => (
          <div key={level} className="space-y-2">
            <h3
              className={`text-sm font-semibold uppercase tracking-wide ${getLevelHeaderColor(level)}`}
            >
              {level} ({blocks.length})
            </h3>
            <div className="space-y-2">
              {blocks.length === 0 ? (
                <p className="text-xs text-muted-foreground italic">
                  Keine Bausteine in dieser Kategorie.
                </p>
              ) : (
                blocks.map((block) => (
                  <button
                    key={block.id}
                    type="button"
                    className={`w-full text-left rounded-lg border p-2.5 text-sm transition-colors hover:ring-2 hover:ring-ring/50 cursor-pointer ${getLevelColor(level)}`}
                    onClick={() => handleBlockClick(block)}
                  >
                    <span>{block.text}</span>
                    {block.isCustom && (
                      <span className="ml-2 inline-flex items-center gap-0.5">
                        <Sparkles className="size-3 text-purple-500" />
                        <span className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                          Eigener
                        </span>
                        <button
                          type="button"
                          className="ml-1 rounded p-0.5 hover:bg-destructive/20"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteCustomBlock(block.id);
                          }}
                        >
                          <X className="size-3 text-destructive" />
                        </button>
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Composed Text Area */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Zusammengestellter Text</CardTitle>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                disabled={composedBlocks.length === 0}
              >
                <Copy className="size-4 mr-1.5" />
                Kopieren
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                disabled={composedBlocks.length === 0}
              >
                <Trash2 className="size-4 mr-1.5" />
                Leeren
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {composedBlocks.length === 0 ? (
            <p className="text-sm text-muted-foreground italic">
              Klicken Sie auf Textbausteine oben, um einen Beurteilungstext
              zusammenzustellen.
            </p>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {composedBlocks.map((block, index) => (
                  <span
                    key={`${block.id}-${index}`}
                    className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs"
                  >
                    <span className="max-w-48 truncate">{block.text}</span>
                    <button
                      type="button"
                      className="rounded p-0.5 hover:bg-destructive/20"
                      onClick={() => handleRemoveBlock(index)}
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                ))}
              </div>
              <Textarea
                value={composedText}
                readOnly
                className="min-h-24"
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
