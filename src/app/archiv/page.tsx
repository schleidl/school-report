"use client";

import { useState, useMemo } from "react";
import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SchoolReport } from "@/types";
import { Archive, Search, ChevronDown, ChevronRight } from "lucide-react";

export default function ArchivPage() {
  const { reports, subjects, classes, getStudentById } = useAppContext();

  const [filterSchoolYear, setFilterSchoolYear] = useState<string>("all");
  const [filterClass, setFilterClass] = useState<string>("all");
  const [filterSemester, setFilterSemester] = useState<string>("all");
  const [searchText, setSearchText] = useState("");
  const [expandedReportId, setExpandedReportId] = useState<string | null>(null);

  // Only show approved/archived reports
  const archivedReports = useMemo(() => {
    return reports.filter(
      (r) => r.status === "approved" || r.status === "archived"
    );
  }, [reports]);

  // Extract unique school years
  const schoolYears = useMemo(() => {
    const years = new Set(archivedReports.map((r) => r.schoolYear));
    return Array.from(years).sort().reverse();
  }, [archivedReports]);

  // Helper to get subject name
  const getSubjectName = (subjectId: string) => {
    const subject = subjects.find((s) => s.id === subjectId);
    return subject?.name || subjectId;
  };

  // Helper to get student's class
  const getStudentClass = (studentId: string) => {
    const student = getStudentById(studentId);
    if (!student) return "";
    if (student.classId) {
      const cls = classes.find((c) => c.id === student.classId);
      return cls?.name || student.class || "";
    }
    return student.class || "";
  };

  // Filter reports
  const filteredReports = useMemo(() => {
    let result = archivedReports;

    // Filter by school year
    if (filterSchoolYear !== "all") {
      result = result.filter((r) => r.schoolYear === filterSchoolYear);
    }

    // Filter by class
    if (filterClass !== "all") {
      result = result.filter((r) => {
        const student = getStudentById(r.studentId);
        return (student?.classId || "") === filterClass;
      });
    }

    // Filter by semester
    if (filterSemester !== "all") {
      result = result.filter((r) => r.semester === filterSemester);
    }

    // Search filter (student name + report content)
    if (searchText.trim()) {
      const query = searchText.toLowerCase().trim();
      result = result.filter((r) => {
        const student = getStudentById(r.studentId);
        const studentName = student
          ? `${student.firstName} ${student.lastName}`.toLowerCase()
          : "";

        // Search student name
        if (studentName.includes(query)) return true;

        // Search general comments
        if (r.generalComments?.toLowerCase().includes(query)) return true;

        // Search text blocks in entries
        for (const entry of r.entries) {
          for (const block of entry.textBlocks) {
            if (block.toLowerCase().includes(query)) return true;
          }
        }

        return false;
      });
    }

    // Sort by date descending
    return result.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }, [archivedReports, filterSchoolYear, filterClass, filterSemester, searchText, getStudentById]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("de-DE");
  };

  const toggleExpand = (reportId: string) => {
    setExpandedReportId((prev) => (prev === reportId ? null : reportId));
  };

  const getStatusBadge = (status: string) => {
    if (status === "approved") {
      return (
        <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
          Freigegeben
        </span>
      );
    }
    return (
      <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
        Archiviert
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Archive className="size-8 text-muted-foreground" />
        <div>
          <h1 className="text-3xl font-bold">Archiv</h1>
          <p className="text-muted-foreground mt-1">
            Alle freigegebenen und archivierten Zeugnisse
          </p>
        </div>
      </div>

      {/* Filter Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Filter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-1.5">
              <Label>Schuljahr</Label>
              <Select value={filterSchoolYear} onValueChange={(val) => setFilterSchoolYear(val ?? filterSchoolYear)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Alle Schuljahre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Alle Schuljahre</SelectItem>
                  {schoolYears.map((year) => (
                    <SelectItem key={year} value={year}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>Klasse</Label>
              <Select value={filterClass} onValueChange={(val) => setFilterClass(val ?? filterClass)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Alle Klassen" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Alle Klassen</SelectItem>
                  {classes.map((cls) => (
                    <SelectItem key={cls.id} value={cls.id}>
                      {cls.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>Halbjahr</Label>
              <Select value={filterSemester} onValueChange={(val) => setFilterSemester(val ?? filterSemester)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Alle Halbjahre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Alle</SelectItem>
                  <SelectItem value="1">Halbjahr 1</SelectItem>
                  <SelectItem value="2">Halbjahr 2</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5 lg:col-span-2">
              <Label>Suche</Label>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Name oder Zeugnisinhalt suchen..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Ergebnisse ({filteredReports.length} von {archivedReports.length} Zeugnissen)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredReports.length === 0 ? (
            <p className="text-muted-foreground text-sm py-4 text-center">
              {archivedReports.length === 0
                ? "Noch keine archivierten Zeugnisse vorhanden."
                : "Keine Zeugnisse entsprechen den Filterkriterien."}
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-8"></TableHead>
                  <TableHead>Schueler</TableHead>
                  <TableHead>Klasse</TableHead>
                  <TableHead>Schuljahr</TableHead>
                  <TableHead>Halbjahr</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Datum</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReports.map((report) => {
                  const student = getStudentById(report.studentId);
                  const studentName = student
                    ? `${student.firstName} ${student.lastName}`
                    : "Unbekannt";
                  const isExpanded = expandedReportId === report.id;

                  return (
                    <ReportRow
                      key={report.id}
                      report={report}
                      studentName={studentName}
                      className={getStudentClass(report.studentId)}
                      isExpanded={isExpanded}
                      onToggle={() => toggleExpand(report.id)}
                      formatDate={formatDate}
                      getStatusBadge={getStatusBadge}
                      getSubjectName={getSubjectName}
                    />
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ReportRow({
  report,
  studentName,
  className,
  isExpanded,
  onToggle,
  formatDate,
  getStatusBadge,
  getSubjectName,
}: {
  report: SchoolReport;
  studentName: string;
  className: string;
  isExpanded: boolean;
  onToggle: () => void;
  formatDate: (d: string) => string;
  getStatusBadge: (status: string) => React.ReactNode;
  getSubjectName: (id: string) => string;
}) {
  return (
    <>
      <TableRow
        className="cursor-pointer hover:bg-muted/50"
        onClick={onToggle}
      >
        <TableCell>
          {isExpanded ? (
            <ChevronDown className="size-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="size-4 text-muted-foreground" />
          )}
        </TableCell>
        <TableCell className="font-medium">{studentName}</TableCell>
        <TableCell>{className || "-"}</TableCell>
        <TableCell>{report.schoolYear}</TableCell>
        <TableCell>Halbjahr {report.semester}</TableCell>
        <TableCell>{getStatusBadge(report.status)}</TableCell>
        <TableCell>{formatDate(report.updatedAt)}</TableCell>
      </TableRow>
      {isExpanded && (
        <TableRow>
          <TableCell colSpan={7} className="bg-muted/30 p-0">
            <div className="p-4 space-y-4">
              {/* Subject Entries */}
              {report.entries.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">Fachbewertungen</h4>
                  <div className="grid gap-3">
                    {report.entries.map((entry, idx) => (
                      <div
                        key={idx}
                        className="rounded-md border bg-background p-3"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">
                            {getSubjectName(entry.subjectId)}
                          </span>
                          {entry.rating && (
                            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                              {entry.rating}
                            </span>
                          )}
                        </div>
                        {entry.textBlocks.length > 0 && (
                          <p className="text-sm text-muted-foreground">
                            {entry.textBlocks.join(" ")}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* General Comments */}
              {report.generalComments && (
                <div className="space-y-1">
                  <h4 className="font-semibold text-sm">Allgemeine Bemerkungen</h4>
                  <p className="text-sm text-muted-foreground rounded-md border bg-background p-3">
                    {report.generalComments}
                  </p>
                </div>
              )}

              {report.entries.length === 0 && !report.generalComments && (
                <p className="text-sm text-muted-foreground italic">
                  Keine Inhalte vorhanden.
                </p>
              )}
            </div>
          </TableCell>
        </TableRow>
      )}
    </>
  );
}
