"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  getTextbausteineBySubjectAndLevel,
  PERFORMANCE_LEVELS,
  type PerformanceLevel,
} from "@/lib/textbausteine";

interface TextBlockSelectorProps {
  subjectId: string;
  onSelect: (text: string) => void;
}

export function TextBlockSelector({
  subjectId,
  onSelect,
}: TextBlockSelectorProps) {
  const [selectedLevel, setSelectedLevel] = useState<PerformanceLevel>("gut");

  const textblocks = getTextbausteineBySubjectAndLevel(subjectId, selectedLevel);

  return (
    <div className="space-y-3">
      <div className="flex gap-2 flex-wrap">
        {PERFORMANCE_LEVELS.map((level) => (
          <Button
            key={level}
            type="button"
            variant={selectedLevel === level ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedLevel(level)}
          >
            {level}
          </Button>
        ))}
      </div>
      <div className="space-y-2">
        {textblocks.map((tb) => (
          <button
            key={tb.id}
            type="button"
            className="w-full text-left p-2 rounded border border-border hover:bg-accent hover:text-accent-foreground transition-colors text-sm"
            onClick={() => onSelect(tb.text)}
          >
            {tb.text}
          </button>
        ))}
        {textblocks.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Keine Textbausteine fuer diese Kombination vorhanden.
          </p>
        )}
      </div>
    </div>
  );
}
