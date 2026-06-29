import React from "react";
import { useNavigate } from "react-router-dom";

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
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
      }}
    >
      {/* ================= Header ================= */}

      <h1>Super Admin Dashboard</h1>

      <p>
        Welcome to the Student Management System.
      </p>

      <hr />

      {/* ================= Quick Actions ================= */}

      <h2>Administration Panel</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <button
          onClick={() => navigate("/add-student")}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          Manage Students
        </button>

        <button
          onClick={() => navigate("/add-faculty")}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          Manage Faculty
        </button>

        <button
          onClick={() => navigate("/add-parent")}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          Manage Parents
        </button>

        <button
          onClick={() => navigate("/mark-attendance")}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          Attendance
        </button>

        <button
          onClick={() => navigate("/add-marks")}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          Marks
        </button>

        <button
          onClick={() => navigate("/student-report")}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          Reports
        </button>

        <button
          onClick={() => navigate("/analytics")}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          Analytics
        </button>
      </div>

      <br />
      <br />

      {/* ================= Navigation ================= */}

      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "10px 20px",
          marginRight: "15px",
          cursor: "pointer",
        }}
      >
        Main Dashboard
      </button>

      <button
        onClick={handleLogout}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          backgroundColor: "#d9534f",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default SuperAdminDashboard;