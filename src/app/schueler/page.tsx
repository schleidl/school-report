"use client";

import { useState } from "react";
import { Student } from "@/types";
import { useAppContext } from "@/lib/context";
import { StudentForm } from "@/components/StudentForm";
import { StudentList } from "@/components/StudentList";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SchuelerPage() {
  const { students, addStudent, updateStudent, deleteStudent } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | undefined>();

  const handleAdd = (data: Omit<Student, "id">) => {
    addStudent(data);
    setShowForm(false);
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleUpdate = (data: Omit<Student, "id">) => {
    if (editingStudent) {
      updateStudent({ ...data, id: editingStudent.id });
      setEditingStudent(undefined);
      setShowForm(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Moechten Sie diesen Schueler wirklich loeschen?")) {
      deleteStudent(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingStudent(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Schueler</h1>
          <p className="text-muted-foreground mt-1">
            Verwalten Sie Ihre Schueler
          </p>
        </div>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>
            Neuen Schueler anlegen
          </Button>
        )}
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingStudent ? "Schueler bearbeiten" : "Neuen Schueler anlegen"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <StudentForm
              student={editingStudent}
              onSubmit={editingStudent ? handleUpdate : handleAdd}
              onCancel={handleCancel}
            />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Schuelerliste</CardTitle>
        </CardHeader>
        <CardContent>
          <StudentList
            students={students}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </CardContent>
      </Card>
    </div>
  );
}
