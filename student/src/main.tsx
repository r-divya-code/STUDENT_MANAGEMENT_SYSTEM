import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import { seedStudents } from "./services/studentService";
import { seedFaculty } from "./services/facultyService";
import { seedParents } from "./services/parentService";
import { seedAttendance } from "./services/attendanceService";
import { seedMarks } from "./services/marksService";
import { seedUsers } from "./services/authService";

import "./index.css";
import "./App.css";

seedStudents();
seedFaculty();
seedParents();
seedAttendance();
seedMarks();
seedUsers();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);