"use client";

import { useState } from "react";
import { Student } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface StudentFormProps {
  student?: Student;
  onSubmit: (data: Omit<Student, "id">) => void;
  onCancel: () => void;
}

export function StudentForm({ student, onSubmit, onCancel }: StudentFormProps) {
  const [firstName, setFirstName] = useState(student?.firstName || "");
  const [lastName, setLastName] = useState(student?.lastName || "");
  const [className, setClassName] = useState(student?.class || "");
  const [schoolYear, setSchoolYear] = useState(student?.schoolYear || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !className.trim() || !schoolYear.trim()) {
      return;
    }
    onSubmit({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      class: className.trim(),
      schoolYear: schoolYear.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">Vorname</Label>
          <Input
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Vorname"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Nachname</Label>
          <Input
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Nachname"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="class">Klasse</Label>
          <Input
            id="class"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="z.B. 3a"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="schoolYear">Schuljahr</Label>
          <Input
            id="schoolYear"
            value={schoolYear}
            onChange={(e) => setSchoolYear(e.target.value)}
            placeholder="z.B. 2024/2025"
            required
          />
        </div>
      </div>
      <div className="flex gap-2">
        <Button type="submit">
          {student ? "Speichern" : "Schueler anlegen"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Abbrechen
        </Button>
      </div>
    </form>
  );
}
