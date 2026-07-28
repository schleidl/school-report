export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  class: string;
  classId?: string;
  schoolYear: string;
}

export interface Subject {
  id: string;
  name: string;
  active?: boolean;
}

export interface ReportEntry {
  subjectId: string;
  rating: string;
  textBlocks: string[];
}

export type ReportStatus = "draft" | "submitted" | "in_correction" | "approved" | "archived";

export interface SchoolReport {
  id: string;
  studentId: string;
  schoolYear: string;
  semester: string;
  entries: ReportEntry[];
  generalComments: string;
  status: ReportStatus;
  createdAt: string;
  updatedAt: string;
}

export type TeacherRole = "schulleitung" | "klassenleitung" | "fachlehrkraft";

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: TeacherRole;
  subjects: string[];
  classIds: string[];
}

export type BundeslandState = "BW" | "NRW" | "RLP";
export type SchoolType = "grundschule" | "gemeinschaftsschule" | "werkrealschule" | "sbbz";

export interface SchoolSettings {
  id: string;
  schoolName: string;
  address: string;
  city: string;
  postalCode: string;
  state: BundeslandState;
  schoolType: SchoolType;
  schoolYear: string;
  semester: string;
}

export type GradeLevel = 1 | 2 | 3 | 4;

export interface SchoolClass {
  id: string;
  name: string;
  grade: GradeLevel;
  schoolYear: string;
  classTeacherId: string;
  studentIds: string[];
}

export interface Competency {
  id: string;
  name: string;
  description: string;
  category: string;
}

export interface CompetencyGrid {
  id: string;
  name: string;
  grade: GradeLevel;
  subjectId: string;
  competencies: Competency[];
}

export interface StudentCompetencyRating {
  studentId: string;
  competencyId: string;
  rating: 1 | 2 | 3 | 4;
  semester: string;
}

export interface GradeEntry {
  id: string;
  studentId: string;
  subjectId: string;
  description: string;
  value: number;
  weight: number;
  groupId: string;
  date: string;
}

export interface GradeGroup {
  id: string;
  name: string;
  subjectId: string;
  weight: number;
}

export interface SharedTextBlock {
  id: string;
  subjectId: string;
  level: string;
  text: string;
  authorId: string;
  schoolId: string;
  isShared: boolean;
  category: string;
  competencyArea: string;
}

export interface CorrectionComment {
  id: string;
  reportId: string;
  field: string;
  comment: string;
  authorId: string;
  resolved: boolean;
  createdAt: string;
}
