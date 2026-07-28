"use client";

import React, {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
} from "react";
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
  TeacherRole,
} from "@/types";
import {
  getStudents,
  saveStudents,
  getReports,
  saveReports,
  getTeachers,
  saveTeachers,
  getSchoolSettings,
  saveSchoolSettings,
  getClasses,
  saveClasses,
  getSubjects,
  saveSubjects,
  getCompetencyGrids,
  saveCompetencyGrids,
  getCompetencyRatings,
  saveCompetencyRatings,
  getGradeEntries,
  saveGradeEntries,
  getGradeGroups,
  saveGradeGroups,
  getSharedTextBlocks,
  saveSharedTextBlocks,
  getCorrections,
  saveCorrections,
  generateId,
} from "./store";
import { SUBJECTS } from "./subjects";

// ============================================================
// External store helpers - one per entity type
// ============================================================

function createListStore<T>(loader: () => T[], saver: (items: T[]) => void) {
  let data: T[] = [];
  let initialized = false;
  const listeners = new Set<() => void>();

  function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  }

  function getSnapshot(): T[] {
    if (!initialized && typeof window !== "undefined") {
      data = loader();
      initialized = true;
    }
    return data;
  }

  function getServerSnapshot(): T[] {
    return [];
  }

  function set(updater: (prev: T[]) => T[]) {
    data = updater(data);
    saver(data);
    listeners.forEach((l) => l());
  }

  return { subscribe, getSnapshot, getServerSnapshot, set };
}

// Stores
const studentsStore = createListStore<Student>(getStudents, saveStudents);
const reportsStore = createListStore<SchoolReport>(getReports, saveReports);
const teachersStore = createListStore<Teacher>(getTeachers, saveTeachers);
const classesStore = createListStore<SchoolClass>(getClasses, saveClasses);
const subjectsStore = createListStore<Subject>(() => {
  const saved = getSubjects();
  if (saved.length === 0) {
    // Initialize with default subjects
    const defaults = SUBJECTS.map((s) => ({ ...s, active: true }));
    saveSubjects(defaults);
    return defaults;
  }
  return saved;
}, saveSubjects);
const competencyGridsStore = createListStore<CompetencyGrid>(getCompetencyGrids, saveCompetencyGrids);
const competencyRatingsStore = createListStore<StudentCompetencyRating>(getCompetencyRatings, saveCompetencyRatings);
const gradeEntriesStore = createListStore<GradeEntry>(getGradeEntries, saveGradeEntries);
const gradeGroupsStore = createListStore<GradeGroup>(getGradeGroups, saveGradeGroups);
const sharedTextBlocksStore = createListStore<SharedTextBlock>(getSharedTextBlocks, saveSharedTextBlocks);
const correctionsStore = createListStore<CorrectionComment>(getCorrections, saveCorrections);

// School settings store (single object, not an array)
let schoolSettingsData: SchoolSettings | null = null;
let schoolSettingsInitialized = false;
const schoolSettingsListeners = new Set<() => void>();

function subscribeSchoolSettings(listener: () => void) {
  schoolSettingsListeners.add(listener);
  return () => { schoolSettingsListeners.delete(listener); };
}

function getSchoolSettingsSnapshot(): SchoolSettings | null {
  if (!schoolSettingsInitialized && typeof window !== "undefined") {
    schoolSettingsData = getSchoolSettings();
    schoolSettingsInitialized = true;
  }
  return schoolSettingsData;
}

function getSchoolSettingsServerSnapshot(): SchoolSettings | null {
  return null;
}

function setSchoolSettingsData(settings: SchoolSettings) {
  schoolSettingsData = settings;
  saveSchoolSettings(settings);
  schoolSettingsListeners.forEach((l) => l());
}

// Current role store (for demo role switching)
let currentRole: TeacherRole = "schulleitung";
let roleInitialized = false;
const roleListeners = new Set<() => void>();

function subscribeRole(listener: () => void) {
  roleListeners.add(listener);
  return () => { roleListeners.delete(listener); };
}

function getRoleSnapshot(): TeacherRole {
  if (!roleInitialized && typeof window !== "undefined") {
    const saved = localStorage.getItem("school-report-current-role");
    if (saved === "klassenleitung" || saved === "fachlehrkraft" || saved === "schulleitung") {
      currentRole = saved;
    }
    roleInitialized = true;
  }
  return currentRole;
}

function getRoleServerSnapshot(): TeacherRole {
  return "schulleitung";
}

function setCurrentRole(role: TeacherRole) {
  currentRole = role;
  if (typeof window !== "undefined") {
    localStorage.setItem("school-report-current-role", role);
  }
  roleListeners.forEach((l) => l());
}

// ============================================================
// Context interface
// ============================================================

interface AppContextType {
  // Students
  students: Student[];
  addStudent: (student: Omit<Student, "id">) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;
  getStudentById: (id: string) => Student | undefined;

  // Reports
  reports: SchoolReport[];
  addReport: (report: Omit<SchoolReport, "id" | "createdAt" | "updatedAt">) => void;
  updateReport: (report: SchoolReport) => void;
  deleteReport: (id: string) => void;
  getReportById: (id: string) => SchoolReport | undefined;

  // Teachers
  teachers: Teacher[];
  addTeacher: (teacher: Omit<Teacher, "id">) => void;
  updateTeacher: (teacher: Teacher) => void;
  deleteTeacher: (id: string) => void;

  // School Settings
  schoolSettings: SchoolSettings | null;
  updateSchoolSettings: (settings: SchoolSettings) => void;

  // Classes
  classes: SchoolClass[];
  addClass: (schoolClass: Omit<SchoolClass, "id">) => void;
  updateClass: (schoolClass: SchoolClass) => void;
  deleteClass: (id: string) => void;

  // Subjects
  subjects: Subject[];
  addSubject: (subject: Omit<Subject, "id">) => void;
  updateSubject: (subject: Subject) => void;
  deleteSubject: (id: string) => void;

  // Competency Grids
  competencyGrids: CompetencyGrid[];
  addCompetencyGrid: (grid: Omit<CompetencyGrid, "id">) => void;
  updateCompetencyGrid: (grid: CompetencyGrid) => void;
  deleteCompetencyGrid: (id: string) => void;

  // Competency Ratings
  competencyRatings: StudentCompetencyRating[];
  addCompetencyRating: (rating: StudentCompetencyRating) => void;
  updateCompetencyRating: (rating: StudentCompetencyRating) => void;
  deleteCompetencyRating: (studentId: string, competencyId: string, semester: string) => void;

  // Grade Entries
  gradeEntries: GradeEntry[];
  addGradeEntry: (entry: Omit<GradeEntry, "id">) => void;
  updateGradeEntry: (entry: GradeEntry) => void;
  deleteGradeEntry: (id: string) => void;

  // Grade Groups
  gradeGroups: GradeGroup[];
  addGradeGroup: (group: Omit<GradeGroup, "id">) => void;
  updateGradeGroup: (group: GradeGroup) => void;
  deleteGradeGroup: (id: string) => void;

  // Shared Text Blocks
  sharedTextBlocks: SharedTextBlock[];
  addSharedTextBlock: (block: Omit<SharedTextBlock, "id">) => void;
  updateSharedTextBlock: (block: SharedTextBlock) => void;
  deleteSharedTextBlock: (id: string) => void;

  // Corrections
  corrections: CorrectionComment[];
  addCorrection: (comment: Omit<CorrectionComment, "id" | "createdAt">) => void;
  updateCorrection: (comment: CorrectionComment) => void;
  deleteCorrection: (id: string) => void;

  // Role
  currentRole: TeacherRole;
  setCurrentRole: (role: TeacherRole) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Subscribe to all stores
  const students = useSyncExternalStore(
    studentsStore.subscribe,
    studentsStore.getSnapshot,
    studentsStore.getServerSnapshot
  );

  const reports = useSyncExternalStore(
    reportsStore.subscribe,
    reportsStore.getSnapshot,
    reportsStore.getServerSnapshot
  );

  const teachers = useSyncExternalStore(
    teachersStore.subscribe,
    teachersStore.getSnapshot,
    teachersStore.getServerSnapshot
  );

  const classes = useSyncExternalStore(
    classesStore.subscribe,
    classesStore.getSnapshot,
    classesStore.getServerSnapshot
  );

  const subjects = useSyncExternalStore(
    subjectsStore.subscribe,
    subjectsStore.getSnapshot,
    subjectsStore.getServerSnapshot
  );

  const competencyGrids = useSyncExternalStore(
    competencyGridsStore.subscribe,
    competencyGridsStore.getSnapshot,
    competencyGridsStore.getServerSnapshot
  );

  const competencyRatings = useSyncExternalStore(
    competencyRatingsStore.subscribe,
    competencyRatingsStore.getSnapshot,
    competencyRatingsStore.getServerSnapshot
  );

  const gradeEntries = useSyncExternalStore(
    gradeEntriesStore.subscribe,
    gradeEntriesStore.getSnapshot,
    gradeEntriesStore.getServerSnapshot
  );

  const gradeGroups = useSyncExternalStore(
    gradeGroupsStore.subscribe,
    gradeGroupsStore.getSnapshot,
    gradeGroupsStore.getServerSnapshot
  );

  const sharedTextBlocks = useSyncExternalStore(
    sharedTextBlocksStore.subscribe,
    sharedTextBlocksStore.getSnapshot,
    sharedTextBlocksStore.getServerSnapshot
  );

  const corrections = useSyncExternalStore(
    correctionsStore.subscribe,
    correctionsStore.getSnapshot,
    correctionsStore.getServerSnapshot
  );

  const schoolSettings = useSyncExternalStore(
    subscribeSchoolSettings,
    getSchoolSettingsSnapshot,
    getSchoolSettingsServerSnapshot
  );

  const currentRoleValue = useSyncExternalStore(
    subscribeRole,
    getRoleSnapshot,
    getRoleServerSnapshot
  );

  // Student operations
  const addStudent = useCallback((studentData: Omit<Student, "id">) => {
    const newStudent: Student = { ...studentData, id: generateId() };
    studentsStore.set((prev) => [...prev, newStudent]);
  }, []);

  const updateStudent = useCallback((student: Student) => {
    studentsStore.set((prev) => prev.map((s) => (s.id === student.id ? student : s)));
  }, []);

  const deleteStudent = useCallback((id: string) => {
    studentsStore.set((prev) => prev.filter((s) => s.id !== id));
    reportsStore.set((prev) => prev.filter((r) => r.studentId !== id));
  }, []);

  const getStudentById = useCallback(
    (id: string) => students.find((s) => s.id === id),
    [students]
  );

  // Report operations
  const addReport = useCallback(
    (reportData: Omit<SchoolReport, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const newReport: SchoolReport = {
        ...reportData,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      };
      reportsStore.set((prev) => [...prev, newReport]);
    },
    []
  );

  const updateReport = useCallback((report: SchoolReport) => {
    reportsStore.set((prev) =>
      prev.map((r) =>
        r.id === report.id ? { ...report, updatedAt: new Date().toISOString() } : r
      )
    );
  }, []);

  const deleteReport = useCallback((id: string) => {
    reportsStore.set((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const getReportById = useCallback(
    (id: string) => reports.find((r) => r.id === id),
    [reports]
  );

  // Teacher operations
  const addTeacher = useCallback((teacherData: Omit<Teacher, "id">) => {
    const newTeacher: Teacher = { ...teacherData, id: generateId() };
    teachersStore.set((prev) => [...prev, newTeacher]);
  }, []);

  const updateTeacher = useCallback((teacher: Teacher) => {
    teachersStore.set((prev) => prev.map((t) => (t.id === teacher.id ? teacher : t)));
  }, []);

  const deleteTeacher = useCallback((id: string) => {
    teachersStore.set((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // School Settings operations
  const updateSchoolSettingsFn = useCallback((settings: SchoolSettings) => {
    setSchoolSettingsData(settings);
  }, []);

  // Class operations
  const addClass = useCallback((classData: Omit<SchoolClass, "id">) => {
    const newClass: SchoolClass = { ...classData, id: generateId() };
    classesStore.set((prev) => [...prev, newClass]);
  }, []);

  const updateClass = useCallback((schoolClass: SchoolClass) => {
    classesStore.set((prev) => prev.map((c) => (c.id === schoolClass.id ? schoolClass : c)));
  }, []);

  const deleteClass = useCallback((id: string) => {
    classesStore.set((prev) => prev.filter((c) => c.id !== id));
  }, []);

  // Subject operations
  const addSubject = useCallback((subjectData: Omit<Subject, "id">) => {
    const newSubject: Subject = { ...subjectData, id: generateId() };
    subjectsStore.set((prev) => [...prev, newSubject]);
  }, []);

  const updateSubject = useCallback((subject: Subject) => {
    subjectsStore.set((prev) => prev.map((s) => (s.id === subject.id ? subject : s)));
  }, []);

  const deleteSubject = useCallback((id: string) => {
    subjectsStore.set((prev) => prev.filter((s) => s.id !== id));
  }, []);

  // Competency Grid operations
  const addCompetencyGrid = useCallback((gridData: Omit<CompetencyGrid, "id">) => {
    const newGrid: CompetencyGrid = { ...gridData, id: generateId() };
    competencyGridsStore.set((prev) => [...prev, newGrid]);
  }, []);

  const updateCompetencyGrid = useCallback((grid: CompetencyGrid) => {
    competencyGridsStore.set((prev) => prev.map((g) => (g.id === grid.id ? grid : g)));
  }, []);

  const deleteCompetencyGrid = useCallback((id: string) => {
    competencyGridsStore.set((prev) => prev.filter((g) => g.id !== id));
  }, []);

  // Competency Rating operations
  const addCompetencyRating = useCallback((rating: StudentCompetencyRating) => {
    competencyRatingsStore.set((prev) => [...prev, rating]);
  }, []);

  const updateCompetencyRating = useCallback((rating: StudentCompetencyRating) => {
    competencyRatingsStore.set((prev) =>
      prev.map((r) =>
        r.studentId === rating.studentId && r.competencyId === rating.competencyId && r.semester === rating.semester ? rating : r
      )
    );
  }, []);

  const deleteCompetencyRating = useCallback((studentId: string, competencyId: string, semester: string) => {
    competencyRatingsStore.set((prev) =>
      prev.filter((r) => !(r.studentId === studentId && r.competencyId === competencyId && r.semester === semester))
    );
  }, []);

  // Grade Entry operations
  const addGradeEntry = useCallback((entryData: Omit<GradeEntry, "id">) => {
    const newEntry: GradeEntry = { ...entryData, id: generateId() };
    gradeEntriesStore.set((prev) => [...prev, newEntry]);
  }, []);

  const updateGradeEntry = useCallback((entry: GradeEntry) => {
    gradeEntriesStore.set((prev) => prev.map((e) => (e.id === entry.id ? entry : e)));
  }, []);

  const deleteGradeEntry = useCallback((id: string) => {
    gradeEntriesStore.set((prev) => prev.filter((e) => e.id !== id));
  }, []);

  // Grade Group operations
  const addGradeGroup = useCallback((groupData: Omit<GradeGroup, "id">) => {
    const newGroup: GradeGroup = { ...groupData, id: generateId() };
    gradeGroupsStore.set((prev) => [...prev, newGroup]);
  }, []);

  const updateGradeGroup = useCallback((group: GradeGroup) => {
    gradeGroupsStore.set((prev) => prev.map((g) => (g.id === group.id ? group : g)));
  }, []);

  const deleteGradeGroup = useCallback((id: string) => {
    gradeGroupsStore.set((prev) => prev.filter((g) => g.id !== id));
  }, []);

  // Shared Text Block operations
  const addSharedTextBlock = useCallback((blockData: Omit<SharedTextBlock, "id">) => {
    const newBlock: SharedTextBlock = { ...blockData, id: generateId() };
    sharedTextBlocksStore.set((prev) => [...prev, newBlock]);
  }, []);

  const updateSharedTextBlock = useCallback((block: SharedTextBlock) => {
    sharedTextBlocksStore.set((prev) => prev.map((b) => (b.id === block.id ? block : b)));
  }, []);

  const deleteSharedTextBlock = useCallback((id: string) => {
    sharedTextBlocksStore.set((prev) => prev.filter((b) => b.id !== id));
  }, []);

  // Correction operations
  const addCorrection = useCallback((commentData: Omit<CorrectionComment, "id" | "createdAt">) => {
    const newComment: CorrectionComment = {
      ...commentData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    correctionsStore.set((prev) => [...prev, newComment]);
  }, []);

  const updateCorrection = useCallback((comment: CorrectionComment) => {
    correctionsStore.set((prev) => prev.map((c) => (c.id === comment.id ? comment : c)));
  }, []);

  const deleteCorrection = useCallback((id: string) => {
    correctionsStore.set((prev) => prev.filter((c) => c.id !== id));
  }, []);

  // Role operations
  const setCurrentRoleFn = useCallback((role: TeacherRole) => {
    setCurrentRole(role);
  }, []);

  return (
    <AppContext.Provider
      value={{
        students,
        addStudent,
        updateStudent,
        deleteStudent,
        getStudentById,

        reports,
        addReport,
        updateReport,
        deleteReport,
        getReportById,

        teachers,
        addTeacher,
        updateTeacher,
        deleteTeacher,

        schoolSettings,
        updateSchoolSettings: updateSchoolSettingsFn,

        classes,
        addClass,
        updateClass,
        deleteClass,

        subjects,
        addSubject,
        updateSubject,
        deleteSubject,

        competencyGrids,
        addCompetencyGrid,
        updateCompetencyGrid,
        deleteCompetencyGrid,

        competencyRatings,
        addCompetencyRating,
        updateCompetencyRating,
        deleteCompetencyRating,

        gradeEntries,
        addGradeEntry,
        updateGradeEntry,
        deleteGradeEntry,

        gradeGroups,
        addGradeGroup,
        updateGradeGroup,
        deleteGradeGroup,

        sharedTextBlocks,
        addSharedTextBlock,
        updateSharedTextBlock,
        deleteSharedTextBlock,

        corrections,
        addCorrection,
        updateCorrection,
        deleteCorrection,

        currentRole: currentRoleValue,
        setCurrentRole: setCurrentRoleFn,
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
