export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  class: string;
  schoolYear: string;
}

export interface Subject {
  id: string;
  name: string;
}

export interface ReportEntry {
  subjectId: string;
  rating: string;
  textBlocks: string[];
}

export interface SchoolReport {
  id: string;
  studentId: string;
  schoolYear: string;
  semester: string;
  entries: ReportEntry[];
  generalComments: string;
  createdAt: string;
  updatedAt: string;
}
