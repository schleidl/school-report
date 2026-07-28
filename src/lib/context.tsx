"use client";

import React, {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
} from "react";
import { Student, SchoolReport } from "@/types";
import {
  getStudents,
  saveStudents,
  getReports,
  saveReports,
  generateId,
} from "./store";

interface AppContextType {
  students: Student[];
  reports: SchoolReport[];
  addStudent: (student: Omit<Student, "id">) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;
  addReport: (report: Omit<SchoolReport, "id" | "createdAt" | "updatedAt">) => void;
  updateReport: (report: SchoolReport) => void;
  deleteReport: (id: string) => void;
  getStudentById: (id: string) => Student | undefined;
  getReportById: (id: string) => SchoolReport | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// External store implementation
let studentsData: Student[] = [];
let reportsData: SchoolReport[] = [];
let studentsInitialized = false;
let reportsInitialized = false;
const studentsListeners = new Set<() => void>();
const reportsListeners = new Set<() => void>();

function subscribeStudents(listener: () => void) {
  studentsListeners.add(listener);
  return () => { studentsListeners.delete(listener); };
}

function getStudentsSnapshot(): Student[] {
  if (!studentsInitialized && typeof window !== "undefined") {
    studentsData = getStudents();
    studentsInitialized = true;
  }
  return studentsData;
}

function getStudentsServerSnapshot(): Student[] {
  return [];
}

function setStudentsData(updater: (prev: Student[]) => Student[]) {
  studentsData = updater(studentsData);
  saveStudents(studentsData);
  studentsListeners.forEach((l) => l());
}

function subscribeReports(listener: () => void) {
  reportsListeners.add(listener);
  return () => { reportsListeners.delete(listener); };
}

function getReportsSnapshot(): SchoolReport[] {
  if (!reportsInitialized && typeof window !== "undefined") {
    reportsData = getReports();
    reportsInitialized = true;
  }
  return reportsData;
}

function getReportsServerSnapshot(): SchoolReport[] {
  return [];
}

function setReportsData(updater: (prev: SchoolReport[]) => SchoolReport[]) {
  reportsData = updater(reportsData);
  saveReports(reportsData);
  reportsListeners.forEach((l) => l());
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const students = useSyncExternalStore(
    subscribeStudents,
    getStudentsSnapshot,
    getStudentsServerSnapshot
  );

  const reports = useSyncExternalStore(
    subscribeReports,
    getReportsSnapshot,
    getReportsServerSnapshot
  );

  const addStudent = useCallback((studentData: Omit<Student, "id">) => {
    const newStudent: Student = {
      ...studentData,
      id: generateId(),
    };
    setStudentsData((prev) => [...prev, newStudent]);
  }, []);

  const updateStudent = useCallback((student: Student) => {
    setStudentsData((prev) =>
      prev.map((s) => (s.id === student.id ? student : s))
    );
  }, []);

  const deleteStudent = useCallback((id: string) => {
    setStudentsData((prev) => prev.filter((s) => s.id !== id));
    // Cascade delete: remove all reports associated with this student
    setReportsData((prev) => prev.filter((r) => r.studentId !== id));
  }, []);

  const addReport = useCallback(
    (reportData: Omit<SchoolReport, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const newReport: SchoolReport = {
        ...reportData,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      };
      setReportsData((prev) => [...prev, newReport]);
    },
    []
  );

  const updateReport = useCallback((report: SchoolReport) => {
    setReportsData((prev) =>
      prev.map((r) =>
        r.id === report.id
          ? { ...report, updatedAt: new Date().toISOString() }
          : r
      )
    );
  }, []);

  const deleteReport = useCallback((id: string) => {
    setReportsData((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const getStudentById = useCallback(
    (id: string) => students.find((s) => s.id === id),
    [students]
  );

  const getReportById = useCallback(
    (id: string) => reports.find((r) => r.id === id),
    [reports]
  );

  return (
    <AppContext.Provider
      value={{
        students,
        reports,
        addStudent,
        updateStudent,
        deleteStudent,
        addReport,
        updateReport,
        deleteReport,
        getStudentById,
        getReportById,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
