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
  return getStudents().length;
};

// ===============================
// Get Total Faculty
// ===============================

export const getTotalFaculty = (): number => {
  return getFaculty().length;
};

// ===============================
// Get Total Parents
// ===============================

export const getTotalParents = (): number => {
  return getParents().length;
};

// ===============================
// Get Total Attendance
// ===============================

export const getTotalAttendance = (): number => {
  return getAttendance().length;
};

// ===============================
// Get Total Marks
// ===============================

export const getTotalMarks = (): number => {
  return getMarks().length;
};

// ===============================
// Calculate Attendance Percentage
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
// Calculate Average Marks
// ===============================

export const getAverageMarks = (): number => {
  const marks = getMarks();

  if (marks.length === 0) {
    return 0;
  }

  const total = marks.reduce(
    (sum, mark) => sum + Number(mark.totalMarks),
    0
  );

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