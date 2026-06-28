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
  photo?: string;
  dob?: string;
  joiningDate?: string;
  experienceYears?: number;
  subjects?: string;
  officeRoom?: string;
  address?: string;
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

export const seedFaculty = (): void => {
  const existing = getFaculty();

  if (existing.length >= 100) {
    return;
  }

  const firstNames = ["Asha", "Bharat", "Chitra", "Deepa", "Eeshan", "Farah", "Gokul", "Hema", "Ishaan", "Jaya", "Karthik", "Lata", "Madan", "Nisha", "Om", "Pallavi", "Qamar", "Ravi", "Sana", "Tarun", "Uma", "Vikas", "Wafa", "Xenia", "Yogesh", "Zara", "Ajay", "Bhoomika", "Chetan", "Disha", "Ekta", "Faisal", "Gauri", "Harsha", "Inaya", "Jatin", "Kavita", "Lalit", "Megha", "Naveen", "Ojas", "Priya", "Rohini", "Siddharth", "Tanuja", "Uday", "Vaishnavi", "Waseem", "Xavier", "Yamini", "Zain"];
  const lastNames = ["Sharma", "Patel", "Rao", "Menon", "Nair", "Kumar", "Iyer", "Singh", "Bhat", "Das", "Reddy", "Thomas", "Joshi", "Gupta", "Verma", "Malhotra", "Seth", "Pillai", "Prasad", "Murthy"];
  const departments = ["CSE", "ECE", "EEE", "MECH", "IT"];
  const designations = ["Professor", "Associate Professor", "Assistant Professor", "HOD"];
  const qualifications = ["PhD", "M.Tech", "M.E", "B.Tech"];

  const seedData: Faculty[] = [...existing];
  const startId = seedData.length > 0 ? Math.max(...seedData.map((item) => item.id)) + 1 : 1;

  for (let index = 0; index < 100 - seedData.length; index += 1) {
    const personIndex = seedData.length + index;
    const firstName = firstNames[personIndex % firstNames.length];
    const lastName = lastNames[(personIndex * 2) % lastNames.length];

    seedData.push({
      id: startId + index,
      name: `${firstName} ${lastName}`,
      facultyId: `F${String(startId + index).padStart(3, "0")}`,
      department: departments[personIndex % departments.length],
      designation: designations[personIndex % designations.length],
      qualification: qualifications[personIndex % qualifications.length],
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${startId + index}@example.com`,
      phone: `9${String(100000000 + personIndex).slice(1, 10)}`,
    });
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
};