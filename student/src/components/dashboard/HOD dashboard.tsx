import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaClipboardList,
  FaChartBar,
  FaFileAlt,
  FaSignOutAlt,
} from "react-icons/fa";

import "./dashboard.css";

const HODDashboard: React.FC = () => {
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

        <h1>HOD Dashboard</h1>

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

        <h2>Welcome Head of Department 👨‍🏫</h2>

        <p>
          Monitor and manage your department's
          students, faculty, attendance and reports.
        </p>

      </section>

      {/* ================= Dashboard Cards ================= */}

      <div className="dashboard-grid">

        {/* Students */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-students")}
        >
          <FaUserGraduate className="card-icon" />

          <h3>Department Students</h3>

          <p>
            View and Manage Department Students
          </p>

        </div>

        {/* Faculty */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-faculty")}
        >
          <FaChalkboardTeacher className="card-icon" />

          <h3>Faculty List</h3>

          <p>
            View Department Faculty Members
          </p>

        </div>

        {/* Attendance */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/attendance")}
        >
          <FaClipboardList className="card-icon" />

          <h3>Attendance</h3>

          <p>
            Monitor Student Attendance
          </p>

        </div>

        {/* Marks */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-marks")}
        >
          <FaClipboardList className="card-icon" />

          <h3>Marks</h3>

          <p>
            View and Manage Student Marks
          </p>

        </div>

        {/* Reports */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/student-report")}
        >
          <FaFileAlt className="card-icon" />

          <h3>Department Reports</h3>

          <p>
            Student, Faculty and Marks Reports
          </p>

        </div>

        {/* Analytics */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/analytics")}
        >
          <FaChartBar className="card-icon" />

          <h3>Department Analytics</h3>

          <p>
            View Performance Analytics
          </p>

        </div>

      </div>

    </div>
  );
};

export default HODDashboard;