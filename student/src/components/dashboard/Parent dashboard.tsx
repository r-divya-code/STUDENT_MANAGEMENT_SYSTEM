import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChild,
  FaClipboardCheck,
  FaClipboardList,
  FaChartLine,
  FaChalkboardTeacher,
  FaSignOutAlt,
} from "react-icons/fa";

import "./dashboard.css";

const ParentDashboard: React.FC = () => {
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

        <h1>Parent Dashboard</h1>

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

        <h2>Welcome Parent 👨‍👩‍👧</h2>

        <p>
          Monitor your child's academic progress,
          attendance, marks and communicate with teachers.
        </p>

      </section>

      {/* ================= Dashboard Cards ================= */}

      <div className="dashboard-grid">

        {/* Child Details */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/child-details")}
        >
          <FaChild className="card-icon" />

          <h3>Child Details</h3>

          <p>
            View Child Information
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
            View Child Attendance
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
            View Child Marks
          </p>

        </div>

        {/* Progress Report */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/student-report")}
        >
          <FaChartLine className="card-icon" />

          <h3>Progress Report</h3>

          <p>
            View Academic Progress
          </p>

        </div>

        {/* Teacher Details */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-faculty")}
        >
          <FaChalkboardTeacher className="card-icon" />

          <h3>Teacher Details</h3>

          <p>
            View Faculty Information
          </p>

        </div>

      </div>

    </div>
  );
};

export default ParentDashboard;