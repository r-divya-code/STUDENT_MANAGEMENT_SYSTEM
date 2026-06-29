 import React from "react";
import { useNavigate } from "react-router-dom";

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
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
      }}
    >
      {/* ================= Header ================= */}

      <h1>Student Dashboard</h1>

      <p>
        Welcome to the Student Management System.
      </p>

      <hr />

      {/* ================= Student Options ================= */}

      <h2>Student Menu</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <button
          onClick={() => navigate("/view-attendance")}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          View Attendance
        </button>

        <button
          onClick={() => navigate("/view-marks")}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          View Marks
        </button>

        <button
          onClick={() => navigate("/student-report")}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          Student Report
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

      {/* ================= Navigation Buttons ================= */}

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

export default StudentDashboard;