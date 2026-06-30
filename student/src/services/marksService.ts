// ===============================
// Student Service
// ===============================

import { getStudents } from "./studentService";

// ===============================
// Marks Interface
// ===============================

export interface Marks {
  id: number;
  studentName: string;
  rollNo: string;
  department: string;
  subject: string;
  internalMarks: number;
  externalMarks: number;
  total: number;
  totalMarks: number;
  grade: string;
}

// ===============================
// Local Storage Key
// ===============================

const STORAGE_KEY = "marks";

// ===============================
// Get All Marks
// ===============================

export const getMarks = (): Marks[] => {
  const storedMarks = localStorage.getItem(STORAGE_KEY);

  if (!storedMarks) {
    return [];
  }

  try {
    return JSON.parse(storedMarks) as Marks[];
  } catch {
    return [];
  }
};

// ===============================
// Add Marks
// ===============================

export const addMarks = (mark: Marks): void => {
  const marks = getMarks();

  marks.push(mark);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(marks)
  );
};

// ===============================
// Get Marks By ID
// ===============================

export const getMarksById = (
  id: number
): Marks | undefined => {
  return getMarks().find(
    (mark) => mark.id === id
  );
};

// ===============================
// Update Marks
// ===============================

export const updateMarks = (
  updatedMark: Marks
): void => {
  const marks = getMarks().map((mark) =>
    mark.id === updatedMark.id
      ? updatedMark
      : mark
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(marks)
  );
};

// ===============================
// Delete Marks
// ===============================

export const deleteMarks = (
  id: number
): void => {
  const marks = getMarks().filter(
    (mark) => mark.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(marks)
  );
};

// ===============================
// Seed Marks
// ===============================

export const seedMarks = (): void => {
  const existing = getMarks();

  if (existing.length > 0) {
    return;
  }

  const students = getStudents();

  const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Database",
    "Java",
    "Networking",
    "Operating System",
    "Web Technology",
  ];

  const seedData: Marks[] = students
    .slice(0, 100)
    .map((student, index) => {

      const internalMarks =
        20 + ((index * 7) % 25);

      const externalMarks =
        35 + ((index * 9) % 45);

      const total =
        internalMarks + externalMarks;

      let grade = "F";

      if (total >= 90) grade = "A+";
      else if (total >= 80) grade = "A";
      else if (total >= 70) grade = "B+";
      else if (total >= 60) grade = "B";
      else if (total >= 50) grade = "C";
      else if (total >= 40) grade = "D";

      return {
        id: index + 1,
        studentName: student.name,
        rollNo: student.rollNo,
        department: student.department,
        subject: subjects[index % subjects.length],
        internalMarks,
        externalMarks,
        total,
        totalMarks: 100,
        grade,
      };
    });

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(seedData)
  );
};