export type UserRole =
  | "superadmin"
  | "admin"
  | "hod"
  | "teacher"
  | "student"
  | "parent";

export interface AppUser {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  department?: string;
}

const STORAGE_KEY = "demoUsers";

// =========================
// Get Users
// =========================

export const getUsers = (): AppUser[] => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) return [];

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
};

// =========================
// Save Users
// =========================

export const saveUsers = (users: AppUser[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

// =========================
// Create Default Users
// =========================

export const seedUsers = () => {
  const users = getUsers();

  if (users.length > 0) return;

  const demoUsers: AppUser[] = [
    {
      id: 1,
      name: "Super Admin",
      email: "superadmin@school.com",
      password: "123456",
      role: "superadmin",
    },
    {
      id: 2,
      name: "Admin",
      email: "admin@school.com",
      password: "123456",
      role: "admin",
    },
    {
      id: 3,
      name: "HOD",
      email: "hod@school.com",
      password: "123456",
      role: "hod",
      department: "Information Technology",
    },
    {
      id: 4,
      name: "Teacher",
      email: "teacher@school.com",
      password: "123456",
      role: "teacher",
      department: "Information Technology",
    },
    {
      id: 5,
      name: "Student",
      email: "student@school.com",
      password: "123456",
      role: "student",
    },
    {
      id: 6,
      name: "Parent",
      email: "parent@school.com",
      password: "123456",
      role: "parent",
    },
      
    {
      id: 7,
      name: "Divya",
      email: "divyar@gmail.com",
      password: "12345",
      role: "student",
    },

    // ==========================
    // Your Login
    // ==========================

    {
      id: 7,
      name: "Divya",
      email: "divyar@gmail.com",
      password: "12345",
      role: "student",
    },
  ];

  saveUsers(demoUsers);
};

// =========================
// Register User
// =========================

export const registerUser = (user: AppUser) => {
  seedUsers();

  const users = getUsers();

  users.push(user);

  saveUsers(users);
};

// =========================
// Login
// =========================

export const authenticateUser = (
  email: string,
  password: string
): AppUser | undefined => {
  // IMPORTANT
  seedUsers();

  const users = getUsers();

  return users.find(
    (user) =>
      user.email.trim().toLowerCase() === email.trim().toLowerCase() &&
      user.password === password
  );
};

// =========================
// Dashboard Route
// =========================

export const getDashboardRoute = (role: UserRole): string => {
  switch (role) {
    case "superadmin":
      return "/super-admin";

    case "admin":
      return "/admin";

    case "hod":
      return "/hod";

    case "teacher":
      return "/teacher";

    case "student":
      return "/dashboard";

    case "parent":
      return "/parent-dashboard";

    default:
      return "/dashboard";
  }
};