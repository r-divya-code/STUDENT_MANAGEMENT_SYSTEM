import { getStudents } from "./studentService";

export interface Attendance {
  id: number;
  studentName: string;
  rollNo: string;
  department: string;
  month: string;
  year: string;
  date: string;
  status: string;
}

const STORAGE_KEY = "attendance";
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const getAttendance = (): Attendance[] => {
  const storedAttendance = localStorage.getItem(STORAGE_KEY);

  if (!storedAttendance) {
    return [];
  }

  try {
    return JSON.parse(storedAttendance) as Attendance[];
  } catch {
    return [];
  }
};

export const addAttendance = (record: Attendance): void => {
  const attendance = getAttendance();
  attendance.push(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(attendance));
};

export const getAttendanceById = (id: number): Attendance | undefined => {
  return getAttendance().find((record) => record.id === id);
};

export const updateAttendance = (updatedRecord: Attendance): void => {
  const attendance = getAttendance().map((record) =>
    record.id === updatedRecord.id ? updatedRecord : record
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(attendance));
};

export const deleteAttendance = (id: number): void => {
  const attendance = getAttendance().filter((record) => record.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(attendance));
};

export const seedAttendance = (): void => {
  const existing = getAttendance();

  if (existing.length > 0) {
    return;
  }

  const students = getStudents();
  const statuses: Array<"Present" | "Absent" | "Leave"> = ["Present", "Absent", "Leave"];
  const seedData: Attendance[] = [];

  students.slice(0, 100).forEach((student, studentIndex) => {
    MONTHS.forEach((month, monthIndex) => {
      seedData.push({
        id: seedData.length + 1,
        studentName: student.name,
        rollNo: student.rollNo,
        department: student.department,
        month,
        year: "2026",
        date: `2026-${String(monthIndex + 1).padStart(2, "0")}`,
        status: statuses[(studentIndex + monthIndex) % statuses.length],
      });
    });
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
};