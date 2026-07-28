"use client";

import { useState } from "react";
import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Subject } from "@/types";
import { Plus, Pencil, Trash2, X, Check, ToggleLeft, ToggleRight } from "lucide-react";

export default function FaecherPage() {
  const { subjects, addSubject, updateSubject, deleteSubject } = useAppContext();

  const [showForm, setShowForm] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [name, setName] = useState("");

  const resetForm = () => {
    setName("");
    setEditingSubject(null);
    setShowForm(false);
  };

  const handleEdit = (subject: Subject) => {
    setEditingSubject(subject);
    setName(subject.name);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingSubject) {
      updateSubject({
        ...editingSubject,
        name: name.trim(),
      });
    } else {
      addSubject({
        name: name.trim(),
        active: true,
      });
    }
    resetForm();
  };

  const handleToggleActive = (subject: Subject) => {
    updateSubject({
      ...subject,
      active: subject.active === false ? true : false,
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Fach wirklich loeschen? Dies kann Auswirkungen auf bestehende Berichte haben.")) {
      deleteSubject(id);
    }
  };

  const activeCount = subjects.filter((s) => s.active !== false).length;
  const inactiveCount = subjects.filter((s) => s.active === false).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Faecher</h1>
          <p className="text-muted-foreground mt-2">
            Verwalten Sie die Unterrichtsfaecher
          </p>
        </div>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>
            <Plus className="size-4 mr-1.5" />
            Fach hinzufuegen
          </Button>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingSubject ? "Fach bearbeiten" : "Neues Fach"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5 max-w-sm">
                <Label htmlFor="subjectName">Fachbezeichnung</Label>
                <Input
                  id="subjectName"
                  placeholder="z.B. Franzoesisch"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit">
                  {editingSubject ? "Speichern" : "Hinzufuegen"}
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

      {/* Subject List */}
      <Card>
        <CardHeader>
          <CardTitle>
            Faecher ({activeCount} aktiv{inactiveCount > 0 ? `, ${inactiveCount} inaktiv` : ""})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {subjects.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              Noch keine Faecher vorhanden.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fach</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aktionen</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subjects.map((subject) => (
                  <TableRow
                    key={subject.id}
                    className={subject.active === false ? "opacity-60" : ""}
                  >
                    <TableCell className="font-medium">{subject.name}</TableCell>
                    <TableCell>
                      {subject.active !== false ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">
                          <Check className="size-3" />
                          Aktiv
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                          Inaktiv
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleToggleActive(subject)}
                          title={
                            subject.active !== false
                              ? "Deaktivieren"
                              : "Aktivieren"
                          }
                        >
                          {subject.active !== false ? (
                            <ToggleRight className="size-4 text-green-600" />
                          ) : (
                            <ToggleLeft className="size-4 text-gray-400" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleEdit(subject)}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="icon-sm"
                          onClick={() => handleDelete(subject.id)}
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
