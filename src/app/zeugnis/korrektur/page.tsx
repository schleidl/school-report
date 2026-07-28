"use client";

import { useState, useMemo } from "react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SchoolReport, CorrectionComment } from "@/types";
import {
  ClipboardCheck,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Send,
  XCircle,
  Archive,
  MessageSquarePlus,
} from "lucide-react";

export default function KorrekturPage() {
  const {
    reports,
    updateReport,
    subjects,
    classes,
    corrections,
    addCorrection,
    updateCorrection,
    getStudentById,
    currentRole,
  } = useAppContext();

  const [expandedReportId, setExpandedReportId] = useState<string | null>(null);
  const [correctionField, setCorrectionField] = useState<string>("");
  const [correctionComment, setCorrectionComment] = useState<string>("");

  // Determine which reports to show based on role
  const relevantReports = useMemo(() => {
    if (currentRole === "schulleitung") {
      // Schulleitung sees all submitted/in_correction reports
      return reports.filter(
        (r) => r.status === "submitted" || r.status === "in_correction"
      );
    } else {
      // Teachers see their own reports that are in_correction (they get corrections feedback)
      return reports.filter((r) => r.status === "in_correction");
    }
  }, [reports, currentRole]);

  // Also show approved reports for schulleitung (to archive)
  const approvedReports = useMemo(() => {
    if (currentRole === "schulleitung") {
      return reports.filter((r) => r.status === "approved");
    }
    return [];
  }, [reports, currentRole]);

  const allDisplayReports = useMemo(() => {
    return [...relevantReports, ...approvedReports].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }, [relevantReports, approvedReports]);

  const getSubjectName = (subjectId: string) => {
    const subject = subjects.find((s) => s.id === subjectId);
    return subject?.name || subjectId;
  };

  const getStudentClass = (studentId: string) => {
    const student = getStudentById(studentId);
    if (!student) return "";
    if (student.classId) {
      const cls = classes.find((c) => c.id === student.classId);
      return cls?.name || student.class || "";
    }
    return student.class || "";
  };

  const getCorrectionsForReport = (reportId: string) => {
    return corrections.filter((c) => c.reportId === reportId);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("de-DE");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "submitted":
        return (
          <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
            Eingereicht
          </span>
        );
      case "in_correction":
        return (
          <span className="inline-flex items-center rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-800">
            In Korrektur
          </span>
        );
      case "approved":
        return (
          <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
            Freigegeben
          </span>
        );
      case "archived":
        return (
          <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
            Archiviert
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
            {status}
          </span>
        );
    }
  };

  const handleApprove = (report: SchoolReport) => {
    updateReport({ ...report, status: "approved" });
    setExpandedReportId(null);
  };

  const handleReject = (report: SchoolReport) => {
    updateReport({ ...report, status: "in_correction" });
  };

  const handleArchive = (report: SchoolReport) => {
    updateReport({ ...report, status: "archived" });
    setExpandedReportId(null);
  };

  const handleResubmit = (report: SchoolReport) => {
    updateReport({ ...report, status: "submitted" });
  };

  const handleAddCorrection = (reportId: string) => {
    if (!correctionField || !correctionComment.trim()) return;

    addCorrection({
      reportId,
      field: correctionField,
      comment: correctionComment.trim(),
      authorId: "schulleitung",
      resolved: false,
    });

    setCorrectionComment("");
    setCorrectionField("");
  };

  const handleToggleResolved = (correction: CorrectionComment) => {
    updateCorrection({ ...correction, resolved: !correction.resolved });
  };

  const toggleExpand = (reportId: string) => {
    setExpandedReportId((prev) => (prev === reportId ? null : reportId));
    setCorrectionField("");
    setCorrectionComment("");
  };

  // Build field options for correction comment based on report entries
  const getFieldOptions = (report: SchoolReport) => {
    const options: { value: string; label: string }[] = [];
    for (const entry of report.entries) {
      options.push({
        value: entry.subjectId,
        label: getSubjectName(entry.subjectId),
      });
    }
    options.push({
      value: "allgemeine_bemerkungen",
      label: "Allgemeine Bemerkungen",
    });
    return options;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <ClipboardCheck className="size-8 text-muted-foreground" />
        <div>
          <h1 className="text-3xl font-bold">Korrektur</h1>
          <p className="text-muted-foreground mt-1">
            {currentRole === "schulleitung"
              ? "Pruefen und korrigieren Sie eingereichte Zeugnisse"
              : "Korrekturen einsehen und Zeugnis ueberarbeiten"}
          </p>
        </div>
      </div>

      {/* Report List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {currentRole === "schulleitung"
              ? `Zu pruefende Zeugnisse (${allDisplayReports.length})`
              : `Zeugnisse in Korrektur (${allDisplayReports.length})`}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {allDisplayReports.length === 0 ? (
            <p className="text-muted-foreground text-sm py-4 text-center">
              {currentRole === "schulleitung"
                ? "Keine eingereichten Zeugnisse zur Pruefung vorhanden."
                : "Keine Zeugnisse mit Korrekturbedarf vorhanden."}
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-8"></TableHead>
                  <TableHead>Schueler</TableHead>
                  <TableHead>Klasse</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Korrekturen</TableHead>
                  <TableHead>Eingereicht am</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allDisplayReports.map((report) => {
                  const student = getStudentById(report.studentId);
                  const studentName = student
                    ? `${student.firstName} ${student.lastName}`
                    : "Unbekannt";
                  const isExpanded = expandedReportId === report.id;
                  const reportCorrections = getCorrectionsForReport(report.id);
                  const unresolvedCount = reportCorrections.filter(
                    (c) => !c.resolved
                  ).length;

                  return (
                    <ReportDetailRow
                      key={report.id}
                      report={report}
                      studentName={studentName}
                      studentClass={getStudentClass(report.studentId)}
                      isExpanded={isExpanded}
                      onToggle={() => toggleExpand(report.id)}
                      formatDate={formatDate}
                      getStatusBadge={getStatusBadge}
                      getSubjectName={getSubjectName}
                      reportCorrections={reportCorrections}
                      unresolvedCount={unresolvedCount}
                      currentRole={currentRole}
                      onApprove={() => handleApprove(report)}
                      onReject={() => handleReject(report)}
                      onArchive={() => handleArchive(report)}
                      onResubmit={() => handleResubmit(report)}
                      onAddCorrection={() => handleAddCorrection(report.id)}
                      onToggleResolved={handleToggleResolved}
                      correctionField={correctionField}
                      setCorrectionField={setCorrectionField}
                      correctionComment={correctionComment}
                      setCorrectionComment={setCorrectionComment}
                      fieldOptions={getFieldOptions(report)}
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

function ReportDetailRow({
  report,
  studentName,
  studentClass,
  isExpanded,
  onToggle,
  formatDate,
  getStatusBadge,
  getSubjectName,
  reportCorrections,
  unresolvedCount,
  currentRole,
  onApprove,
  onReject,
  onArchive,
  onResubmit,
  onAddCorrection,
  onToggleResolved,
  correctionField,
  setCorrectionField,
  correctionComment,
  setCorrectionComment,
  fieldOptions,
}: {
  report: SchoolReport;
  studentName: string;
  studentClass: string;
  isExpanded: boolean;
  onToggle: () => void;
  formatDate: (d: string) => string;
  getStatusBadge: (status: string) => React.ReactNode;
  getSubjectName: (id: string) => string;
  reportCorrections: CorrectionComment[];
  unresolvedCount: number;
  currentRole: string;
  onApprove: () => void;
  onReject: () => void;
  onArchive: () => void;
  onResubmit: () => void;
  onAddCorrection: () => void;
  onToggleResolved: (c: CorrectionComment) => void;
  correctionField: string;
  setCorrectionField: (val: string) => void;
  correctionComment: string;
  setCorrectionComment: (val: string) => void;
  fieldOptions: { value: string; label: string }[];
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
        <TableCell>{studentClass || "-"}</TableCell>
        <TableCell>{getStatusBadge(report.status)}</TableCell>
        <TableCell>
          {reportCorrections.length > 0 ? (
            <span className="text-sm">
              {reportCorrections.length} Kommentar{reportCorrections.length !== 1 ? "e" : ""}
              {unresolvedCount > 0 && (
                <span className="text-orange-600 ml-1">
                  ({unresolvedCount} offen)
                </span>
              )}
            </span>
          ) : (
            <span className="text-sm text-muted-foreground">-</span>
          )}
        </TableCell>
        <TableCell>{formatDate(report.updatedAt)}</TableCell>
      </TableRow>

      {isExpanded && (
        <TableRow>
          <TableCell colSpan={6} className="bg-muted/30 p-0">
            <div className="p-4 space-y-5">
              {/* Report Content */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">Zeugnisinhalt</h4>
                {report.entries.length > 0 ? (
                  <div className="grid gap-2">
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
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    Keine Fachbewertungen vorhanden.
                  </p>
                )}

                {report.generalComments && (
                  <div className="space-y-1">
                    <h4 className="font-semibold text-sm">
                      Allgemeine Bemerkungen
                    </h4>
                    <p className="text-sm text-muted-foreground rounded-md border bg-background p-3">
                      {report.generalComments}
                    </p>
                  </div>
                )}
              </div>

              {/* Existing Corrections */}
              {reportCorrections.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">
                    Korrekturkommentare ({reportCorrections.length})
                  </h4>
                  <div className="space-y-2">
                    {reportCorrections
                      .sort(
                        (a, b) =>
                          new Date(b.createdAt).getTime() -
                          new Date(a.createdAt).getTime()
                      )
                      .map((correction) => (
                        <div
                          key={correction.id}
                          className={`rounded-md border p-3 ${
                            correction.resolved
                              ? "bg-green-50 border-green-200"
                              : "bg-orange-50 border-orange-200"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium text-xs uppercase tracking-wide">
                                  {correction.field === "allgemeine_bemerkungen"
                                    ? "Allgemeine Bemerkungen"
                                    : fieldOptions.find(
                                        (f) => f.value === correction.field
                                      )?.label || correction.field}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {formatDate(correction.createdAt)}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  von {correction.authorId}
                                </span>
                              </div>
                              <p className="text-sm">{correction.comment}</p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleResolved(correction);
                              }}
                              className="shrink-0 mt-0.5"
                              title={
                                correction.resolved
                                  ? "Als offen markieren"
                                  : "Als erledigt markieren"
                              }
                            >
                              {correction.resolved ? (
                                <CheckCircle2 className="size-5 text-green-600" />
                              ) : (
                                <Circle className="size-5 text-orange-500" />
                              )}
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Add Correction Form - only for schulleitung on submitted/in_correction reports */}
              {currentRole === "schulleitung" &&
                (report.status === "submitted" ||
                  report.status === "in_correction") && (
                  <div className="space-y-3 border-t pt-4">
                    <h4 className="font-semibold text-sm flex items-center gap-1.5">
                      <MessageSquarePlus className="size-4" />
                      Korrekturkommentar hinzufuegen
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-[200px_1fr_auto]">
                      <div className="space-y-1.5">
                        <Label className="text-xs">Feld</Label>
                        <Select
                          value={correctionField}
                          onValueChange={(val) =>
                            setCorrectionField(val ?? correctionField)
                          }
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Feld waehlen" />
                          </SelectTrigger>
                          <SelectContent>
                            {fieldOptions.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">Kommentar</Label>
                        <Textarea
                          placeholder="Korrekturhinweis eingeben..."
                          value={correctionComment}
                          onChange={(e) => setCorrectionComment(e.target.value)}
                          className="min-h-10"
                        />
                      </div>
                      <div className="flex items-end">
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddCorrection();
                          }}
                          disabled={
                            !correctionField || !correctionComment.trim()
                          }
                        >
                          Hinzufuegen
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 border-t pt-4">
                {currentRole === "schulleitung" && (
                  <>
                    {(report.status === "submitted" ||
                      report.status === "in_correction") && (
                      <>
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onApprove();
                          }}
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          <CheckCircle2 className="size-4 mr-1.5" />
                          Freigeben
                        </Button>
                        {report.status === "submitted" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              onReject();
                            }}
                            className="border-orange-300 text-orange-700 hover:bg-orange-50"
                          >
                            <XCircle className="size-4 mr-1.5" />
                            Zurueckweisen
                          </Button>
                        )}
                      </>
                    )}
                    {report.status === "approved" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          onArchive();
                        }}
                      >
                        <Archive className="size-4 mr-1.5" />
                        Archivieren
                      </Button>
                    )}
                  </>
                )}

                {currentRole !== "schulleitung" &&
                  report.status === "in_correction" && (
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onResubmit();
                      }}
                    >
                      <Send className="size-4 mr-1.5" />
                      Erneut einreichen
                    </Button>
                  )}
              </div>
            </div>
          </TableCell>
        </TableRow>
      )}
    </>
  );
}
