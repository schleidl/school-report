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
import { BundeslandState, SchoolType, SchoolSettings } from "@/types";
import { generateId } from "@/lib/store";
import { Save, CheckCircle } from "lucide-react";

const BUNDESLAENDER: { value: BundeslandState; label: string }[] = [
  { value: "BW", label: "Baden-Wuerttemberg" },
  { value: "NRW", label: "Nordrhein-Westfalen" },
  { value: "RLP", label: "Rheinland-Pfalz" },
];

const SCHOOL_TYPES: { value: SchoolType; label: string }[] = [
  { value: "grundschule", label: "Grundschule" },
  { value: "gemeinschaftsschule", label: "Gemeinschaftsschule" },
  { value: "werkrealschule", label: "Werkrealschule" },
  { value: "sbbz", label: "SBBZ" },
];

const SEMESTERS = [
  { value: "1", label: "1. Halbjahr" },
  { value: "2", label: "2. Halbjahr" },
];

export default function EinstellungenPage() {
  const { schoolSettings, updateSchoolSettings, currentRole } = useAppContext();
  const [saved, setSaved] = useState(false);

  const defaults: SchoolSettings = {
    id: "",
    schoolName: "",
    address: "",
    city: "",
    postalCode: "",
    state: "BW",
    schoolType: "grundschule",
    schoolYear: "2024/2025",
    semester: "1",
  };

  const currentSettings = schoolSettings ?? defaults;

  const [formData, setFormData] = useState<SchoolSettings>(currentSettings);

  // Keep form in sync if schoolSettings loads from localStorage after initial render
  const settingsId = schoolSettings?.id ?? "";
  const [lastSettingsId, setLastSettingsId] = useState(settingsId);
  if (settingsId !== lastSettingsId) {
    setLastSettingsId(settingsId);
    if (schoolSettings) {
      setFormData(schoolSettings);
    }
  }

  const handleSave = () => {
    const settings: SchoolSettings = {
      ...formData,
      id: formData.id || generateId(),
    };
    updateSchoolSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (currentRole !== "schulleitung") {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Schuleinstellungen</h1>
          <p className="text-muted-foreground mt-2">
            Nur fuer Schulleitung zugaenglich.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Schuleinstellungen</h1>
        <p className="text-muted-foreground mt-2">
          Konfigurieren Sie die grundlegenden Schulangaben
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Schulkonfiguration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            {/* School Name */}
            <div className="sm:col-span-2 space-y-1.5">
              <Label htmlFor="schoolName">Schulname</Label>
              <Input
                id="schoolName"
                placeholder="z.B. Grundschule Musterstadt"
                value={formData.schoolName}
                onChange={(e) =>
                  setFormData({ ...formData, schoolName: e.target.value })
                }
              />
            </div>

            {/* Address */}
            <div className="sm:col-span-2 space-y-1.5">
              <Label htmlFor="address">Strasse und Hausnummer</Label>
              <Input
                id="address"
                placeholder="z.B. Schulstrasse 1"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />
            </div>

            {/* Postal Code */}
            <div className="space-y-1.5">
              <Label htmlFor="postalCode">PLZ</Label>
              <Input
                id="postalCode"
                placeholder="z.B. 70173"
                value={formData.postalCode}
                onChange={(e) =>
                  setFormData({ ...formData, postalCode: e.target.value })
                }
              />
            </div>

            {/* City */}
            <div className="space-y-1.5">
              <Label htmlFor="city">Ort</Label>
              <Input
                id="city"
                placeholder="z.B. Stuttgart"
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
              />
            </div>

            {/* Bundesland */}
            <div className="space-y-1.5">
              <Label>Bundesland</Label>
              <Select
                value={formData.state}
                onValueChange={(val) =>
                  setFormData({ ...formData, state: (val ?? formData.state) as BundeslandState })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Bundesland waehlen" />
                </SelectTrigger>
                <SelectContent>
                  {BUNDESLAENDER.map((bl) => (
                    <SelectItem key={bl.value} value={bl.value}>
                      {bl.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* School Type */}
            <div className="space-y-1.5">
              <Label>Schulart</Label>
              <Select
                value={formData.schoolType}
                onValueChange={(val) =>
                  setFormData({ ...formData, schoolType: (val ?? formData.schoolType) as SchoolType })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Schulart waehlen" />
                </SelectTrigger>
                <SelectContent>
                  {SCHOOL_TYPES.map((st) => (
                    <SelectItem key={st.value} value={st.value}>
                      {st.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* School Year */}
            <div className="space-y-1.5">
              <Label htmlFor="schoolYear">Schuljahr</Label>
              <Input
                id="schoolYear"
                placeholder="z.B. 2024/2025"
                value={formData.schoolYear}
                onChange={(e) =>
                  setFormData({ ...formData, schoolYear: e.target.value })
                }
              />
            </div>

            {/* Semester */}
            <div className="space-y-1.5">
              <Label>Halbjahr</Label>
              <Select
                value={formData.semester}
                onValueChange={(val) =>
                  setFormData({ ...formData, semester: val ?? formData.semester })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Halbjahr waehlen" />
                </SelectTrigger>
                <SelectContent>
                  {SEMESTERS.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <Button onClick={handleSave}>
              <Save className="size-4 mr-1.5" />
              Speichern
            </Button>
            {saved && (
              <span className="flex items-center gap-1 text-sm text-green-600">
                <CheckCircle className="size-4" />
                Gespeichert
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
