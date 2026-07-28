import { Student, SchoolReport } from "@/types";

const STUDENTS_KEY = "school-report-students";
const REPORTS_KEY = "school-report-reports";

export function getStudents(): Student[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STUDENTS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveStudents(students: Student[]): void {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}

export function getReports(): SchoolReport[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(REPORTS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveReports(reports: SchoolReport[]): void {
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}
