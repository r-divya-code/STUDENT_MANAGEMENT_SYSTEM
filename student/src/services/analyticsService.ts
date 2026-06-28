// ===============================
// Import Existing Services
// ===============================

import { getStudents } from "./studentService";
import { getFaculty } from "./facultyService";
import { getParents } from "./parentService";
import { getAttendance } from "./attendanceService";
import { getMarks } from "./marksService";

// ===============================
// Get Total Students
// ===============================

export const getTotalStudents = (): number => {
  const students = getStudents();
  return students ? students.length : 0;
};

// ===============================
// Get Total Faculty
// ===============================

export const getTotalFaculty = (): number => {
  const faculty = getFaculty();
  return faculty ? faculty.length : 0;
};

// ===============================
// Get Total Parents
// ===============================

export const getTotalParents = (): number => {
  const parents = getParents();
  return parents ? parents.length : 0;
};

// ===============================
// Get Total Attendance
// ===============================

export const getTotalAttendance = (): number => {
  const attendance = getAttendance();
  return attendance ? attendance.length : 0;
};

// ===============================
// Get Total Marks
// ===============================

export const getTotalMarks = (): number => {
  const marks = getMarks();
  return marks ? marks.length : 0;
};

// ===============================
// Attendance Percentage
// ===============================

export const getAttendancePercentage = (): number => {
  const totalStudents = getTotalStudents();
  const totalAttendance = getTotalAttendance();

  if (totalStudents === 0) {
    return 0;
  }

  return Number(
    ((totalAttendance / totalStudents) * 100).toFixed(2)
  );
};

// ===============================
// Average Marks
// ===============================

export const getAverageMarks = (): number => {
  const marks = getMarks();

  if (!marks || marks.length === 0) {
    return 0;
  }

  const total = marks.reduce((sum: number, mark: any) => {
    return sum + Number(mark.totalMarks || 0);
  }, 0);

  return Number((total / marks.length).toFixed(2));
};

// ===============================
// Dashboard Statistics Interface
// ===============================

export interface DashboardStatistics {
  totalStudents: number;
  totalFaculty: number;
  totalParents: number;
  totalAttendance: number;
  totalMarks: number;
  attendancePercentage: number;
  averageMarks: number;
}

// ===============================
// Dashboard Statistics
// ===============================

export const getDashboardStatistics =
(): DashboardStatistics => {

  return {

    totalStudents: getTotalStudents(),

    totalFaculty: getTotalFaculty(),

    totalParents: getTotalParents(),

    totalAttendance: getTotalAttendance(),

    totalMarks: getTotalMarks(),

    attendancePercentage: getAttendancePercentage(),

    averageMarks: getAverageMarks(),

  };

};