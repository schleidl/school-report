"use client";

import { ReportEditor } from "@/components/ReportEditor";

export default function NeuesZeugnisPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Neues Zeugnis erstellen</h1>
        <p className="text-muted-foreground mt-1">
          Erstellen Sie ein neues Zeugnis mit Hilfe von Textbausteinen
        </p>
      </div>

      <ReportEditor />
    </div>
  );
}
