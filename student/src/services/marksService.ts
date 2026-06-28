import { getStudents } from "./studentService";
import type { Marks } from "./Marks";

const STORAGE_KEY = "marks";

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

export const addMarks = (mark: Marks): void => {
  const marks = getMarks();
  marks.push(mark);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
};

export const getMarksById = (id: number): Marks | undefined => {
  return getMarks().find((mark) => mark.id === id);
};

export const updateMarks = (updatedMark: Marks): void => {
  const marks = getMarks().map((mark) =>
    mark.id === updatedMark.id ? updatedMark : mark
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
};

export const deleteMarks = (id: number): void => {
  const marks = getMarks().filter((mark) => mark.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
};

export const seedMarks = (): void => {
  const existing = getMarks();

  if (existing.length > 0) {
    return;
  }

  const students = getStudents();
  const subjects = ["Maths", "Physics", "Chemistry", "DBMS", "Java", "Signals", "Engineering", "Electronics"];

  const seedData: Marks[] = students.slice(0, 100).map((student, index) => {
    const internalMarks = 20 + ((index * 7) % 25);
    const externalMarks = 25 + ((index * 11) % 35);
    const total = internalMarks + externalMarks;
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

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
};