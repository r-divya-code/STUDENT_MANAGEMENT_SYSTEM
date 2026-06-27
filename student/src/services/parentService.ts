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
}

// ===============================
// Local Storage Key
// ===============================

const STORAGE_KEY = "parents";

// ===============================
// Get All Parents
// ===============================

export const getParents = (): Parent[] => {
  const parents = localStorage.getItem(STORAGE_KEY);

  if (parents) {
    return JSON.parse(parents);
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