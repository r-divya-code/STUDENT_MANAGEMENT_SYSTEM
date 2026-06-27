// ===============================
// Faculty Interface
// ===============================

export interface Faculty {
  id: number;
  name: string;
  facultyId: string;
  department: string;
  designation: string;
  qualification: string;
  email: string;
  phone: string;
}

// ===============================
// Local Storage Key
// ===============================

const STORAGE_KEY = "faculties";

// ===============================
// Get All Faculty
// ===============================

export const getFaculty = (): Faculty[] => {
  const faculty = localStorage.getItem(STORAGE_KEY);

  if (faculty) {
    return JSON.parse(faculty);
  }

  return [];
};

// ===============================
// Add Faculty
// ===============================

export const addFaculty = (
  faculty: Faculty
): void => {

  const faculties = getFaculty();

  faculties.push(faculty);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(faculties)
  );

};

// ===============================
// Get Faculty By ID
// ===============================

export const getFacultyById = (
  id: number
): Faculty | undefined => {

  const faculties = getFaculty();

  return faculties.find(
    (faculty) => faculty.id === id
  );

};

// ===============================
// Update Faculty
// ===============================

export const updateFaculty = (
  updatedFaculty: Faculty
): void => {

  const faculties = getFaculty().map(
    (faculty) =>
      faculty.id === updatedFaculty.id
        ? updatedFaculty
        : faculty
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(faculties)
  );

};

// ===============================
// Delete Faculty
// ===============================

export const deleteFaculty = (
  id: number
): void => {

  const faculties = getFaculty().filter(
    (faculty) => faculty.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(faculties)
  );

};