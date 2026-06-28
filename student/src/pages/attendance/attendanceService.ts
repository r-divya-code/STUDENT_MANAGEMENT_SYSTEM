// ===============================
// Attendance Interface
// ===============================

export interface Attendance {
  id: number;
  studentName: string;
  rollNo: string;
  department: string;
  date: string;
  status: string;
}

// ===============================
// Local Storage Key
// ===============================

const STORAGE_KEY = "attendance";

// ===============================
// Get All Attendance
// ===============================

export const getAttendance = (): Attendance[] => {
  const attendance = localStorage.getItem(STORAGE_KEY);

  if (attendance) {
    return JSON.parse(attendance);
  }

  return [];
};

// ===============================
// Add Attendance
// ===============================

export const addAttendance = (
  record: Attendance
): void => {

  const attendance = getAttendance();

  attendance.push(record);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(attendance)
  );

};

// ===============================
// Get Attendance By ID
// ===============================

export const getAttendanceById = (
  id: number
): Attendance | undefined => {

  const attendance = getAttendance();

  return attendance.find(
    (record) => record.id === id
  );

};

// ===============================
// Update Attendance
// ===============================

export const updateAttendance = (
  updatedRecord: Attendance
): void => {

  const attendance = getAttendance().map(
    (record) =>
      record.id === updatedRecord.id
        ? updatedRecord
        : record
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(attendance)
  );

};

// ===============================
// Delete Attendance
// ===============================

export const deleteAttendance = (
  id: number
): void => {

  const attendance = getAttendance().filter(
    (record) => record.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(attendance)
  );

};