import { BrowserRouter, Routes, Route } from "react-router-dom";

// ================= Authentication =================

import Login from "./pages/authentication/login";
import Register from "./pages/authentication/register";

// ================= Dashboard =================

import Dashboard from "./pages/dashboard/Dashboard";
import SuperAdminDashboard from "./pages/dashboard/SuperAdminDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import HODDashboard from "./pages/dashboard/HODDashboard";
import TeacherDashboard from "./pages/dashboard/TeacherDashboard";
import StudentDashboard from "./pages/dashboard/StudentDashboard";
import ParentDashboard from "./pages/dashboard/ParentDashboard";

// ================= Student =================

import AddStudent from "./pages/students/addstudent";
import ViewStudents from "./pages/students/viewstudents";
import EditStudent from "./pages/students/editstudent";

// ================= Faculty =================

import AddFaculty from "./pages/faculty/addfaculty";
import ViewFaculty from "./pages/faculty/viewfaculty";
import EditFaculty from "./pages/faculty/editfaculty";

// ================= Parent =================

import AddParent from "./pages/parents/addparent";
import ViewParent from "./pages/parents/viewparent";
import EditParent from "./pages/parents/editparent";

// ================= Attendance =================

import MarkAttendance from "./pages/attendance/markattendance";
import ViewAttendance from "./pages/attendance/viewattendance";
import EditAttendance from "./pages/attendance/editattendance";

// ================= Marks =================

import AddMarks from "./pages/marks/addmarks";
import ViewMarks from "./pages/marks/viewmarks";
import EditMarks from "./pages/marks/editmarks";

// ================= Reports =================

import StudentReport from "./pages/reports/studentreport";
import FacultyReport from "./pages/reports/facultyreport";
import AttendanceReport from "./pages/reports/attendancereport";
import MarksReport from "./pages/reports/marksreport";

// ================= Analytics =================

import DashboardAnalytics from "./pages/analytics/dashboardanalytics";
import Statistics from "./pages/analytics/statistics";
import Charts from "./pages/analytics/charts";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* ================= Authentication ================= */}

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= Dashboard ================= */}

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/super-admin" element={<SuperAdminDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/hod" element={<HODDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/parent-dashboard" element={<ParentDashboard />} />

        {/* ================= Student ================= */}

        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/view-students" element={<ViewStudents />} />
        <Route path="/edit-student/:id" element={<EditStudent />} />

        {/* ================= Faculty ================= */}

        <Route path="/add-faculty" element={<AddFaculty />} />
        <Route path="/view-faculty" element={<ViewFaculty />} />
        <Route path="/edit-faculty/:id" element={<EditFaculty />} />

        {/* ================= Parent ================= */}

        <Route path="/add-parent" element={<AddParent />} />
        <Route path="/view-parent" element={<ViewParent />} />
        <Route path="/edit-parent/:id" element={<EditParent />} />

        {/* ================= Attendance ================= */}

        <Route
          path="/mark-attendance"
          element={<MarkAttendance />}
        />

        <Route
          path="/view-attendance"
          element={<ViewAttendance />}
        />

        <Route
          path="/edit-attendance/:id"
          element={<EditAttendance />}
        />

        {/* ================= Marks ================= */}

        <Route path="/add-marks" element={<AddMarks />} />

        <Route path="/view-marks" element={<ViewMarks />} />

        <Route
          path="/edit-marks/:id"
          element={<EditMarks />}
        />

        {/* ================= Reports ================= */}

        <Route
          path="/student-report"
          element={<StudentReport />}
        />

        <Route
          path="/faculty-report"
          element={<FacultyReport />}
        />

        <Route
          path="/attendance-report"
          element={<AttendanceReport />}
        />

        <Route
          path="/marks-report"
          element={<MarksReport />}
        />

        {/* ================= Analytics ================= */}

        <Route
          path="/analytics"
          element={<DashboardAnalytics />}
        />

        <Route
          path="/statistics"
          element={<Statistics />}
        />

        <Route
          path="/charts"
          element={<Charts />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;