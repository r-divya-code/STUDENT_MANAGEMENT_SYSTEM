// ===============================
// Import Existing Services
// ===============================

import { getStudents } from "./studentServices";
import { getFaculty } from "./facultyServices";
import { getParents } from "./parentServi";
import { getAttendance } from "./attendanceServices";
import { getMarks } from "./marksServices";

// ===============================
// Total Students
// ===============================

export const getTotalStudents = (): number => {
  return getStudents().length;
};

// ===============================
// Total Faculty
// ===============================

export const getTotalFaculty = (): number => {
  return getFaculty().length;
};

// ===============================
// Total Parents
// ===============================

export const getTotalParents = (): number => {
  return getParents().length;
};

// ===============================
// Total Attendance
// ===============================

export const getTotalAttendance = (): number => {
  return getAttendance().length;
};

// ===============================
// Total Marks
// ===============================

export const getTotalMarks = (): number => {
  return getMarks().length;
};

// ===============================
// Dashboard Statistics
// ===============================

export interface DashboardStatistics {
  totalStudents: number;
  totalFaculty: number;
  totalParents: number;
  totalAttendance: number;
  totalMarks: number;
}

export const getDashboardStatistics =
  (): DashboardStatistics => {
    return {
      totalStudents: getTotalStudents(),
      totalFaculty: getTotalFaculty(),
      totalParents: getTotalParents(),
      totalAttendance: getTotalAttendance(),
      totalMarks: getTotalMarks(),
    };
  };