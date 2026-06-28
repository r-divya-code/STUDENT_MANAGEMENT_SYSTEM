// ===============================
// Student Interface
// ===============================

import type { ReactNode } from "react";

export interface Student {
  id: number;
  name: string;
  rollNo: string;
  department: string;
  year: string;
  email: string;
  phone: string;
}

// ===============================
// Local Storage Key
// ===============================

const STORAGE_KEY = "students";

// ===============================
// Get All Students
// ===============================

export const getStudents = (): Student[] => {
  const students = localStorage.getItem(STORAGE_KEY);

  if (students) {
    return JSON.parse(students);
  }

  return [];
};

// ===============================
// Add Student
// ===============================

export const addStudent = (student: Student): void => {
  const students = getStudents();

  students.push(student);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );
};

// ===============================
// Get Student By ID
// ===============================

export const getStudentById = (
  id: number
): Student | undefined => {
  const students = getStudents();

  return students.find(
    (student) => student.id === id
  );
};

// ===============================
// Update Student
// ===============================

export const updateStudent = (
  updatedStudent: Student
): void => {
  const students = getStudents().map((student) =>
    student.id === updatedStudent.id
      ? updatedStudent
      : student
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );
};

// ===============================
// Delete Student
// ===============================

export const deleteStudent = (
  id: number
): void => {
  const students = getStudents().filter(
    (student) => student.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );
};

export const seedStudents = (): void => {
  const existing = getStudents();

  if (existing.length > 0) {
    return;
  }

  const firstNames = ["Aarav", "Diya", "Rahul", "Meera", "Karthik", "Sneha", "Rohit", "Nisha", "Vikram", "Ananya", "Harini", "Sanjay", "Arjun", "Pooja", "Mohan", "Isha", "Aditya", "Veda", "Krish", "Neha", "Yash", "Riya", "Suresh", "Aditi", "Naveen", "Tara", "Varun", "Kavya", "Deepak", "Mira", "Gaurav", "Shreya", "Lokesh", "Pranav", "Anjali", "Bhavya", "Chetan", "Divya", "Eshan", "Falguni", "Girish", "Hitesh", "Jaya", "Kunal", "Lalita", "Mrunal", "Naman", "Ovi", "Pallavi", "Qais", "Rashmi", "Sahil", "Tejas", "Uday", "Vani", "Waseem", "Xavier", "Yamini", "Zoya", "Aman", "Bharat", "Chandru", "Diksha", "Esha", "Farhan", "Gayatri", "Hemanth", "Ira", "Jasmin", "Kiran", "Lakshmi", "Madhav", "Nidhi", "Omkar", "Pari", "Rohan", "Sakshi", "Trisha", "Urvashi", "Vivek", "Winnie", "Yogesh", "Zainab"];
  const lastNames = ["Sharma", "Patel", "Verma", "Iyer", "Rao", "Nair", "Kumar", "Thomas", "Singh", "Das", "Reddy", "Murthy", "Menon", "Bhat", "Joshi", "Kapoor", "Malhotra", "Seth", "Chauhan", "Gupta", "Agarwal", "Pillai", "Prasad", "Sekhar", "Nandan", "Soni", "Rangan", "Kulkarni", "Mishra", "Bharadwaj"];
  const departments = ["CSE", "ECE", "EEE", "MECH", "IT"];
  const years = ["I", "II", "III", "IV"];

  const seedData: Student[] = Array.from({ length: 100 }, (_, index) => {
    const firstName = firstNames[index % firstNames.length];
    const lastName = lastNames[(index * 3) % lastNames.length];
    const department = departments[index % departments.length];
    const year = years[(index + 1) % years.length];

    return {
      id: index + 1,
      name: `${firstName} ${lastName}`,
      rollNo: `S${String(index + 1).padStart(3, "0")}`,
      department,
      year,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index + 1}@example.com`,
      phone: `9${String(100000000 + index).slice(1, 10)}`,
    };
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
};

export type NewType = ReactNode;
