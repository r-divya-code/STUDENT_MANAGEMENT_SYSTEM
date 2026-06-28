 import React from "react";
import { useNavigate } from "react-router-dom";

const AttendanceReport: React.FC = () => {
  const navigate = useNavigate();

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

      <h1>Attendance Report</h1>

      <p>
        View and manage attendance reports of students.
      </p>

      <hr />

      {/* ================= Report Table ================= */}

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#1976d2", color: "white" }}>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>
              Roll No
            </th>

            <th style={{ padding: "10px", border: "1px solid #ccc" }}>
              Student Name
            </th>

            <th style={{ padding: "10px", border: "1px solid #ccc" }}>
              Department
            </th>

            <th style={{ padding: "10px", border: "1px solid #ccc" }}>
              Attendance %
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={{ padding: "10px", border: "1px solid #ccc" }}>
              IT001
            </td>

            <td style={{ padding: "10px", border: "1px solid #ccc" }}>
              R. Divya
            </td>

            <td style={{ padding: "10px", border: "1px solid #ccc" }}>
              Information Technology
            </td>

            <td style={{ padding: "10px", border: "1px solid #ccc" }}>
              95%
            </td>
          </tr>

          <tr>
            <td style={{ padding: "10px", border: "1px solid #ccc" }}>
              IT002
            </td>

            <td style={{ padding: "10px", border: "1px solid #ccc" }}>
              Student 2
            </td>

            <td style={{ padding: "10px", border: "1px solid #ccc" }}>
              Information Technology
            </td>

            <td style={{ padding: "10px", border: "1px solid #ccc" }}>
              90%
            </td>
          </tr>
        </tbody>
      </table>

      <br />
      <br />

      {/* ================= Buttons ================= */}

      <button
        onClick={() => window.print()}
        style={{
          padding: "10px 20px",
          marginRight: "15px",
          cursor: "pointer",
        }}
      >
        Print Report
      </button>

      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Back to Dashboard
      </button>
    </div>
  );
};

export default AttendanceReport;