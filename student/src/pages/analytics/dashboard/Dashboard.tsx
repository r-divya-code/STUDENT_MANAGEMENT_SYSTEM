import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserGraduate,
  FaUsers,
  FaChalkboardTeacher,
  FaClipboardCheck,
  FaClipboardList,
  FaFileAlt,
  FaChartBar,
  FaSignOutAlt,
} from "react-icons/fa";

import "./Dashboard.css";

const Dashboard: React.FC = () => {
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

        <h1>Student Management System</h1>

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
          Attendance, Marks, Reports and Analytics
          from one dashboard.
        </p>

      </section>

      {/* ================= Dashboard Cards ================= */}

      <div className="dashboard-grid">

        {/* ================= Add Student ================= */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/add-student")}
        >
          <FaUserGraduate className="card-icon" />

          <h3>Add Student</h3>

          <p>Add New Student Records</p>

        </div>

        {/* ================= View Students ================= */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-students")}
        >
          <FaUsers className="card-icon" />

          <h3>View Students</h3>

          <p>View, Edit & Delete Students</p>

        </div>

        {/* ================= Faculty ================= */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-faculty")}
        >
          <FaChalkboardTeacher className="card-icon" />

          <h3>Faculty Management</h3>

          <p>Add, View, Edit & Delete Faculty</p>

        </div>

        {/* ================= Parent ================= */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-parent")}
        >
          <FaUsers className="card-icon" />

          <h3>Parent Management</h3>

          <p>Add, View, Edit & Delete Parents</p>

        </div>

        {/* ================= Attendance ================= */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-attendance")}
        >
          <FaClipboardCheck className="card-icon" />

          <h3>Attendance Management</h3>

          <p>Mark, View, Edit & Delete Attendance</p>

        </div>

        {/* ================= Marks ================= */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-marks")}
        >
          <FaClipboardList className="card-icon" />

          <h3>Marks Management</h3>

          <p>Add, View, Edit & Delete Marks</p>

        </div>

        {/* ================= Reports ================= */}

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

        {/* ================= Analytics ================= */}

        <div
          className="dashboard-card"
          onClick={() => navigate("/analytics")}
        >
          <FaChartBar className="card-icon" />

          <h3>Analytics</h3>

          <p>
            View Statistics and Charts
          </p>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;