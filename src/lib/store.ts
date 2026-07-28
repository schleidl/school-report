import { Student, SchoolReport } from "@/types";

const STUDENTS_KEY = "school-report-students";
const REPORTS_KEY = "school-report-reports";

export function getStudents(): Student[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STUDENTS_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data) as Student[];
  } catch {
    return [];
  }
}

export function saveStudents(students: Student[]): void {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}

export function getReports(): SchoolReport[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(REPORTS_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data) as SchoolReport[];
  } catch {
    return [];
  }
}

export function saveReports(reports: SchoolReport[]): void {
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
}

export function generateId(): string {
  return crypto.randomUUID();
}
