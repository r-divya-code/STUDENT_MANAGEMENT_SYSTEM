import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUsers,
  FaClipboardList,
  FaChartBar,
  FaFileAlt,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa";

import "./dashboard.css";

const SuperAdminDashboard: React.FC = () => {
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

        <h1>Super Admin Dashboard</h1>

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

        <h2>Welcome Super Admin 👑</h2>

        <p>
          Manage the complete Student Management
          System from one place.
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

          <h3>Students</h3>

          <p>Manage Student Records</p>

        </div>

        {/* Faculty */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-faculty")}
        >
          <FaChalkboardTeacher className="card-icon" />

          <h3>Faculty</h3>

          <p>Manage Faculty Records</p>

        </div>

        {/* Parents */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-parent")}
        >
          <FaUsers className="card-icon" />

          <h3>Parents</h3>

          <p>Manage Parent Records</p>

        </div>

        {/* Attendance */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/attendance")}
        >
          <FaClipboardList className="card-icon" />

          <h3>Attendance</h3>

          <p>Manage Attendance</p>

        </div>

        {/* Marks */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-marks")}
        >
          <FaClipboardList className="card-icon" />

          <h3>Marks</h3>

          <p>Manage Student Marks</p>

        </div>

        {/* Reports */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/student-report")}
        >
          <FaFileAlt className="card-icon" />

          <h3>Reports</h3>

          <p>Generate Reports</p>

        </div>

        {/* Analytics */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/analytics")}
        >
          <FaChartBar className="card-icon" />

          <h3>Analytics</h3>

          <p>View System Analytics</p>

        </div>

        {/* Admin Management */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/admin")}
        >
          <FaUserShield className="card-icon" />

          <h3>Admin Panel</h3>

          <p>Manage System Administrators</p>

        </div>

      </div>

    </div>
  );
};

export default SuperAdminDashboard;