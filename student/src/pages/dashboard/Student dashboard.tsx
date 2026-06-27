import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaClipboardCheck,
  FaClipboardList,
  FaBook,
  FaGraduationCap,
  FaSignOutAlt,
} from "react-icons/fa";

import "./dashboard.css";

const StudentDashboard: React.FC = () => {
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

        <h1>Student Dashboard</h1>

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

        <h2>Welcome Student 🎓</h2>

        <p>
          View your profile, attendance,
          marks, subjects and semester results.
        </p>

      </section>

      {/* ================= Dashboard Cards ================= */}

      <div className="dashboard-grid">

        {/* My Profile */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/student-profile")}
        >
          <FaUserCircle className="card-icon" />

          <h3>My Profile</h3>

          <p>
            View Personal Information
          </p>

        </div>

        {/* Attendance */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/attendance-report")}
        >
          <FaClipboardCheck className="card-icon" />

          <h3>Attendance</h3>

          <p>
            View Attendance Percentage
          </p>

        </div>

        {/* Marks */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/marks-report")}
        >
          <FaClipboardList className="card-icon" />

          <h3>Marks</h3>

          <p>
            View Internal & External Marks
          </p>

        </div>

        {/* Subjects */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/subjects")}
        >
          <FaBook className="card-icon" />

          <h3>Subjects</h3>

          <p>
            View Semester Subjects
          </p>

        </div>

        {/* Semester Results */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/semester-results")}
        >
          <FaGraduationCap className="card-icon" />

          <h3>Semester Results</h3>

          <p>
            View Overall Academic Results
          </p>

        </div>

      </div>

    </div>
  );
};

export default StudentDashboard;