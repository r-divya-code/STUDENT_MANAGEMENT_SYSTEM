// ===============================
// Student Interface
// ===============================

export interface Student {
  id: number;
  name: string;
  rollNo: string;
  department: string;
  year: string;
  email: string;
  phone: string;
}

// ===============================
// Local Storage Key
// ===============================

const STORAGE_KEY = "students";

// ===============================
// Get All Students
// ===============================

export const getStudents = (): Student[] => {
  const students = localStorage.getItem(STORAGE_KEY);

  if (students) {
    return JSON.parse(students);
  }

  return [];
};

// ===============================
// Add Student
// ===============================

export const addStudent = (student: Student): void => {
  const students = getStudents();

  students.push(student);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );
};

// ===============================
// Get Student By ID
// ===============================

export const getStudentById = (
  id: number
): Student | undefined => {
  const students = getStudents();

  return students.find(
    (student) => student.id === id
  );
};

// ===============================
// Update Student
// ===============================

export const updateStudent = (
  updatedStudent: Student
): void => {
  const students = getStudents().map((student) =>
    student.id === updatedStudent.id
      ? updatedStudent
      : student
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );
};

// ===============================
// Delete Student
// ===============================

export const deleteStudent = (
  id: number
): void => {
  const students = getStudents().filter(
    (student) => student.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );
};