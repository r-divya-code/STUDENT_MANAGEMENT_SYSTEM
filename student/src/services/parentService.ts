import { getStudents } from "./studentService";

// ===============================
// Parent Interface
// ===============================

export interface Parent {
  id: number;
  parentName: string;
  parentId: string;
  studentName: string;
  relationship: string;
  occupation: string;
  email: string;
  phone: string;
  address: string;
  photo?: string;
  dob?: string;
  altPhone?: string;
}

// ===============================
// Local Storage Key
// ===============================

const STORAGE_KEY = "parents";

// ===============================
// Get All Parents
// ===============================

export const getParents = (): Parent[] => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (data) {
    return JSON.parse(data);
  }

  return [];
};

// ===============================
// Add Parent
// ===============================

export const addParent = (parent: Parent): void => {
  const parents = getParents();

  parents.push(parent);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(parents)
  );
};

// ===============================
// Get Parent By ID
// ===============================

export const getParentById = (
  id: number
): Parent | undefined => {
  const parents = getParents();

  return parents.find(
    (parent) => parent.id === id
  );
};

// ===============================
// Update Parent
// ===============================

export const updateParent = (
  updatedParent: Parent
): void => {
  const parents = getParents().map((parent) =>
    parent.id === updatedParent.id
      ? updatedParent
      : parent
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(parents)
  );
};

// ===============================
// Delete Parent
// ===============================

export const deleteParent = (
  id: number
): void => {
  const parents = getParents().filter(
    (parent) => parent.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(parents)
  );
};

export const seedParents = (): void => {
  const existing = getParents();

  if (existing.length >= 100) {
    return;
  }

  const students = getStudents();
  const seedData: Parent[] = [...existing];
  const startId = seedData.length > 0 ? Math.max(...seedData.map((item) => item.id)) + 1 : 1;

  for (let index = seedData.length; index < 100; index += 1) {
    const student = students[index];

    if (!student) {
      break;
    }

    seedData.push({
      id: startId + (index - seedData.length),
      parentName: `${student.name.split(" ")[0]} Family`,
      parentId: `P${String(startId + (index - seedData.length)).padStart(3, "0")}`,
      studentName: student.name,
      relationship: index % 2 === 0 ? "Father" : "Mother",
      occupation: index % 3 === 0 ? "Engineer" : index % 3 === 1 ? "Doctor" : "Business",
      email: `${student.name.split(" ")[0].toLowerCase()}parent${startId + (index - seedData.length)}@example.com`,
      phone: `8${String(100000000 + index).slice(1, 10)}`,
      address: ["Delhi", "Mumbai", "Bengaluru", "Chennai", "Hyderabad", "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Lucknow"][index % 10],
    });
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
};