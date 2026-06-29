import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserGraduate,
  FaClipboardCheck,
  FaClipboardList,
  FaFileAlt,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

import "./dashboard.css";

const TeacherDashboard: React.FC = () => {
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

        <h1>Teacher Dashboard</h1>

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

        <h2>Welcome Teacher 👨‍🏫</h2>

        <p>
          Manage attendance, student marks,
          reports and your teaching profile.
        </p>

      </section>

      {/* ================= Dashboard Cards ================= */}

      <div className="dashboard-grid">

        {/* My Students */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-students")}
        >
          <FaUserGraduate className="card-icon" />

          <h3>My Students</h3>

          <p>
            View Assigned Students
          </p>

        </div>

        {/* Attendance */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/attendance")}
        >
          <FaClipboardCheck className="card-icon" />

          <h3>Attendance</h3>

          <p>
            Mark Student Attendance
          </p>

        </div>

        {/* Marks */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-marks")}
        >
          <FaClipboardList className="card-icon" />

          <h3>Marks Entry</h3>

          <p>
            Add and Update Student Marks
          </p>

        </div>

        {/* Reports */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/student-report")}
        >
          <FaFileAlt className="card-icon" />

          <h3>Reports</h3>

          <p>
            View Student Reports
          </p>

        </div>

        {/* Profile */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/teacher-profile")}
        >
          <FaUserCircle className="card-icon" />

          <h3>My Profile</h3>

          <p>
            View and Update Profile
          </p>

        </div>

      </div>

    </div>
  );
};

export default TeacherDashboard;