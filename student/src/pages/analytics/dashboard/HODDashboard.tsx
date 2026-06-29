import React from "react";
import { useNavigate } from "react-router-dom";

const HODDashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to Logout?");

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
      <h1>HOD Dashboard</h1>
      <p>Welcome to the Head of Department Dashboard.</p>

      <hr />

      <h2>Department Overview</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <button onClick={() => navigate("/view-students")} style={{ padding: "12px 20px", cursor: "pointer" }}>
          View Students
        </button>
        <button onClick={() => navigate("/view-faculty")} style={{ padding: "12px 20px", cursor: "pointer" }}>
          View Faculty
        </button>
        <button onClick={() => navigate("/view-attendance")} style={{ padding: "12px 20px", cursor: "pointer" }}>
          Attendance
        </button>
        <button onClick={() => navigate("/view-marks")} style={{ padding: "12px 20px", cursor: "pointer" }}>
          Marks
        </button>
        <button onClick={() => navigate("/student-report")} style={{ padding: "12px 20px", cursor: "pointer" }}>
          Reports
        </button>
        <button onClick={() => navigate("/analytics")} style={{ padding: "12px 20px", cursor: "pointer" }}>
          Analytics
        </button>
      </div>

      <br />
      <br />

      <button onClick={() => navigate("/dashboard")} style={{ padding: "10px 20px", marginRight: "15px", cursor: "pointer" }}>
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

export default HODDashboard;