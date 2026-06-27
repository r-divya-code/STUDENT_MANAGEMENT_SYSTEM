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
  const marks = localStorage.getItem(STORAGE_KEY);

  if (marks) {
    return JSON.parse(marks);
  }

  return [];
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
  const marks = getMarks();

  return marks.find(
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