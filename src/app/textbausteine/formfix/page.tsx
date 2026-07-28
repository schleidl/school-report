"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  FORMFIX_CATEGORIES,
  RATING_LEVELS,
  RatingLevel,
} from "@/lib/formfix-data";
import { Copy, RotateCcw } from "lucide-react";

export default function FormfixPage() {
  // Store selected rating for each subcategory
  const [selections, setSelections] = useState<Record<string, RatingLevel>>({});

  const handleRatingClick = (subcategoryId: string, level: RatingLevel) => {
    setSelections((prev) => {
      // Toggle off if already selected
      if (prev[subcategoryId] === level) {
        const next = { ...prev };
        delete next[subcategoryId];
        return next;
      }
      return { ...prev, [subcategoryId]: level };
    });
  };

  const handleReset = () => {
    setSelections({});
  };

  const handleCopy = () => {
    if (assembledText) {
      navigator.clipboard.writeText(assembledText);
    }
  };

  // Assemble preview text from all selections
  const assembleText = (): string => {
    const parts: string[] = [];

    for (const category of FORMFIX_CATEGORIES) {
      const categoryParts: string[] = [];
      for (const sub of category.subcategories) {
        const selectedLevel = selections[sub.id];
        if (selectedLevel) {
          categoryParts.push(sub.formulations[selectedLevel]);
        }
      }
      if (categoryParts.length > 0) {
        // Capitalize first letter of first part, join with commas/semicolons
        const firstPart =
          categoryParts[0].charAt(0).toUpperCase() +
          categoryParts[0].slice(1);
        if (categoryParts.length === 1) {
          parts.push(firstPart + ".");
        } else {
          const joined =
            firstPart +
            ", " +
            categoryParts.slice(1).join(", ") +
            ".";
          parts.push(joined);
        }
      }
    }

    return parts.join(" ");
  };

  const assembledText = assembleText();
  const selectionCount = Object.keys(selections).length;

  const getLevelButtonStyle = (
    level: RatingLevel,
    isSelected: boolean
  ): string => {
    const base = "text-xs font-medium transition-all";
    if (!isSelected) {
      return base;
    }
    switch (level) {
      case "sehr gut":
        return `${base} bg-green-600 text-white hover:bg-green-700 border-green-600`;
      case "gut":
        return `${base} bg-blue-600 text-white hover:bg-blue-700 border-blue-600`;
      case "befriedigend":
        return `${base} bg-yellow-500 text-white hover:bg-yellow-600 border-yellow-500`;
      case "ausreichend":
        return `${base} bg-orange-600 text-white hover:bg-orange-700 border-orange-600`;
    }
  };

  const getLevelOutlineStyle = (level: RatingLevel): string => {
    switch (level) {
      case "sehr gut":
        return "hover:border-green-400 hover:text-green-700 dark:hover:text-green-400";
      case "gut":
        return "hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-400";
      case "befriedigend":
        return "hover:border-yellow-400 hover:text-yellow-700 dark:hover:text-yellow-400";
      case "ausreichend":
        return "hover:border-orange-400 hover:text-orange-700 dark:hover:text-orange-400";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">formfix - Formulierungshelfer</h1>
          <p className="text-muted-foreground mt-2">
            Schnelle Bewertung von Lern- und Sozialverhalten per Klick.
          </p>
        </div>
        <Button variant="outline" onClick={handleReset} disabled={selectionCount === 0}>
          <RotateCcw className="size-4 mr-1.5" />
          Zuruecksetzen
        </Button>
      </div>

      {/* Categories and Subcategories */}
      {FORMFIX_CATEGORIES.map((category) => (
        <Card key={category.id}>
          <CardHeader>
            <CardTitle>{category.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {category.subcategories.map((sub) => {
              const selectedLevel = selections[sub.id];
              return (
                <div
                  key={sub.id}
                  className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between p-3 rounded-lg border bg-muted/30"
                >
                  <span className="font-medium text-sm min-w-40">
                    {sub.name}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {RATING_LEVELS.map((level) => {
                      const isSelected = selectedLevel === level;
                      return (
                        <Button
                          key={level}
                          size="sm"
                          variant={isSelected ? "default" : "outline"}
                          className={
                            isSelected
                              ? getLevelButtonStyle(level, true)
                              : `${getLevelButtonStyle(level, false)} ${getLevelOutlineStyle(level)}`
                          }
                          onClick={() => handleRatingClick(sub.id, level)}
                        >
                          {level}
                        </Button>
                      );
                    })}
                  </div>
                  {selectedLevel && (
                    <p className="text-xs text-muted-foreground italic sm:hidden mt-1">
                      {sub.formulations[selectedLevel]}
                    </p>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      ))}

      {/* Live Preview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>
              Vorschau ({selectionCount} von 10 ausgewaehlt)
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              disabled={selectionCount === 0}
            >
              <Copy className="size-4 mr-1.5" />
              Kopieren
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {selectionCount === 0 ? (
            <p className="text-sm text-muted-foreground italic">
              Klicken Sie oben auf die Bewertungsstufen, um den Beurteilungstext
              automatisch zu erstellen.
            </p>
          ) : (
            <Textarea
              value={assembledText}
              readOnly
              className="min-h-32 text-sm"
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
