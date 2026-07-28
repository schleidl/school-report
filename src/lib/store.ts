import {
  Student,
  Subject,
  SchoolReport,
  Teacher,
  SchoolSettings,
  SchoolClass,
  CompetencyGrid,
  StudentCompetencyRating,
  GradeEntry,
  GradeGroup,
  SharedTextBlock,
  CorrectionComment,
} from "@/types";

const STUDENTS_KEY = "school-report-students";
const REPORTS_KEY = "school-report-reports";
const TEACHERS_KEY = "school-report-teachers";
const SCHOOL_SETTINGS_KEY = "school-report-school-settings";
const CLASSES_KEY = "school-report-classes";
const SUBJECTS_KEY = "school-report-subjects";
const COMPETENCY_GRIDS_KEY = "school-report-competency-grids";
const COMPETENCY_RATINGS_KEY = "school-report-competency-ratings";
const GRADE_ENTRIES_KEY = "school-report-grade-entries";
const GRADE_GROUPS_KEY = "school-report-grade-groups";
const SHARED_TEXT_BLOCKS_KEY = "school-report-shared-text-blocks";
const CORRECTIONS_KEY = "school-report-corrections";

// Generic helpers
function getItems<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(key);
  if (!data) return [];
  try {
    return JSON.parse(data) as T[];
  } catch {
    return [];
  }
}

function saveItems<T>(key: string, items: T[]): void {
  localStorage.setItem(key, JSON.stringify(items));
}

// Students
export function getStudents(): Student[] {
  return getItems<Student>(STUDENTS_KEY);
}

export function saveStudents(students: Student[]): void {
  saveItems(STUDENTS_KEY, students);
}

// Reports
export function getReports(): SchoolReport[] {
  return getItems<SchoolReport>(REPORTS_KEY);
}

export function saveReports(reports: SchoolReport[]): void {
  saveItems(REPORTS_KEY, reports);
}

// Teachers
export function getTeachers(): Teacher[] {
  return getItems<Teacher>(TEACHERS_KEY);
}

export function saveTeachers(teachers: Teacher[]): void {
  saveItems(TEACHERS_KEY, teachers);
}

// School Settings
export function getSchoolSettings(): SchoolSettings | null {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem(SCHOOL_SETTINGS_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data) as SchoolSettings;
  } catch {
    return null;
  }
}

export function saveSchoolSettings(settings: SchoolSettings): void {
  localStorage.setItem(SCHOOL_SETTINGS_KEY, JSON.stringify(settings));
}

// Classes
export function getClasses(): SchoolClass[] {
  return getItems<SchoolClass>(CLASSES_KEY);
}

export function saveClasses(classes: SchoolClass[]): void {
  saveItems(CLASSES_KEY, classes);
}

// Subjects
export function getSubjects(): Subject[] {
  return getItems<Subject>(SUBJECTS_KEY);
}

export function saveSubjects(subjects: Subject[]): void {
  saveItems(SUBJECTS_KEY, subjects);
}

// Competency Grids
export function getCompetencyGrids(): CompetencyGrid[] {
  return getItems<CompetencyGrid>(COMPETENCY_GRIDS_KEY);
}

export function saveCompetencyGrids(grids: CompetencyGrid[]): void {
  saveItems(COMPETENCY_GRIDS_KEY, grids);
}

// Student Competency Ratings
export function getCompetencyRatings(): StudentCompetencyRating[] {
  return getItems<StudentCompetencyRating>(COMPETENCY_RATINGS_KEY);
}

export function saveCompetencyRatings(ratings: StudentCompetencyRating[]): void {
  saveItems(COMPETENCY_RATINGS_KEY, ratings);
}

// Grade Entries
export function getGradeEntries(): GradeEntry[] {
  return getItems<GradeEntry>(GRADE_ENTRIES_KEY);
}

export function saveGradeEntries(entries: GradeEntry[]): void {
  saveItems(GRADE_ENTRIES_KEY, entries);
}

// Grade Groups
export function getGradeGroups(): GradeGroup[] {
  return getItems<GradeGroup>(GRADE_GROUPS_KEY);
}

export function saveGradeGroups(groups: GradeGroup[]): void {
  saveItems(GRADE_GROUPS_KEY, groups);
}

// Shared Text Blocks
export function getSharedTextBlocks(): SharedTextBlock[] {
  return getItems<SharedTextBlock>(SHARED_TEXT_BLOCKS_KEY);
}

export function saveSharedTextBlocks(blocks: SharedTextBlock[]): void {
  saveItems(SHARED_TEXT_BLOCKS_KEY, blocks);
}

// Corrections
export function getCorrections(): CorrectionComment[] {
  return getItems<CorrectionComment>(CORRECTIONS_KEY);
}

export function saveCorrections(corrections: CorrectionComment[]): void {
  saveItems(CORRECTIONS_KEY, corrections);
}

// ID generation
export function generateId(): string {
  return crypto.randomUUID();
}
