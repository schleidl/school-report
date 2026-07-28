"use client";

import { useState } from "react";
import { Subject } from "@/types";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TextBlockSelector } from "./TextBlockSelector";

interface SubjectEntryProps {
  subject: Subject;
  value: string;
  onChange: (text: string) => void;
}

export function SubjectEntry({ subject, value, onChange }: SubjectEntryProps) {
  const [showSelector, setShowSelector] = useState(false);

  const handleTextBlockSelect = (text: string) => {
    const prefix = value.trim() ? value.trim() + " " : "";
    const capitalizedText = text.charAt(0).toUpperCase() + text.slice(1);
    onChange(prefix + capitalizedText);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{subject.name}</CardTitle>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowSelector(!showSelector)}
          >
            {showSelector ? "Textbausteine ausblenden" : "Textbausteine anzeigen"}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {showSelector && (
          <TextBlockSelector
            subjectId={subject.id}
            onSelect={handleTextBlockSelect}
          />
        )}
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`Beurteilung fuer ${subject.name} eingeben...`}
          rows={3}
        />
      </CardContent>
    </Card>
  );
}
