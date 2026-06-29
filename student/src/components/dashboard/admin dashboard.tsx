import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUsers,
  FaClipboardList,
  FaFileAlt,
  FaSignOutAlt,
} from "react-icons/fa";

import "./dashboard.css";

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  // ================= Logout =================

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to Logout?"
    );

    if (confirmLogout) {
      localStorage.removeItem("loggedInUser");
      navigate("/");
    }
  };

  return (
    <div className="dashboard-container">

      {/* ================= Header ================= */}

      <header className="dashboard-header">

        <h1>Admin Dashboard</h1>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          Logout
        </button>

      </header>

      {/* ================= Welcome ================= */}

      <section className="welcome-section">

        <h2>Welcome Admin 👋</h2>

        <p>
          Manage Students, Faculty, Parents,
          Attendance, Marks and Reports.
        </p>

      </section>

      {/* ================= Dashboard Cards ================= */}

      <div className="dashboard-grid">

        {/* Student */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-students")}
        >
          <FaUserGraduate className="card-icon" />

          <h3>Student Management</h3>

          <p>Add, View, Edit and Delete Students</p>

        </div>

        {/* Faculty */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-faculty")}
        >
          <FaChalkboardTeacher className="card-icon" />

          <h3>Faculty Management</h3>

          <p>Add, View, Edit and Delete Faculty</p>

        </div>

        {/* Parent */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-parent")}
        >
          <FaUsers className="card-icon" />

          <h3>Parent Management</h3>

          <p>Add, View, Edit and Delete Parents</p>

        </div>

        {/* Attendance */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/attendance")}
        >
          <FaClipboardList className="card-icon" />

          <h3>Attendance</h3>

          <p>Manage Student Attendance</p>

        </div>

        {/* Marks */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-marks")}
        >
          <FaClipboardList className="card-icon" />

          <h3>Marks Management</h3>

          <p>Add, View, Edit and Delete Marks</p>

        </div>

        {/* Reports */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/student-report")}
        >
          <FaFileAlt className="card-icon" />

          <h3>Reports</h3>

          <p>
            Student, Faculty, Attendance &
            Marks Reports
          </p>

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;