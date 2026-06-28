import React from "react";
import { useNavigate } from "react-router-dom";
import "./report.css";

interface Attendance {
  id: number;
  studentName: string;
  rollNo: string;
  date: string;
  status: string;
  percentage: number;
}

const AttendanceReport: React.FC = () => {
  const navigate = useNavigate();

  // Sample Attendance Data
  const attendance: Attendance[] = [
    {
      id: 1,
      studentName: "Rahul",
      rollNo: "IT101",
      date: "26-06-2026",
      status: "Present",
      percentage: 95,
    },
    {
      id: 2,
      studentName: "Divya",
      rollNo: "IT102",
      date: "26-06-2026",
      status: "Absent",
      percentage: 82,
    },
    {
      id: 3,
      studentName: "Kavin",
      rollNo: "IT103",
      date: "26-06-2026",
      status: "Present",
      percentage: 91,
    },
  ];

  return (
    <div className="report-container">

      <div className="report-card">

        <h1>Attendance Report</h1>

        {attendance.length === 0 ? (

          <p className="no-data">
            No Attendance Records Found
          </p>

        ) : (

          <table>

            <thead>

              <tr>

                <th>Student Name</th>

                <th>Roll No</th>

                <th>Date</th>

                <th>Status</th>

                <th>Attendance %</th>

              </tr>

            </thead>

            <tbody>

              {attendance.map((record) => (

                <tr key={record.id}>

                  <td>{record.studentName}</td>

                  <td>{record.rollNo}</td>

                  <td>{record.date}</td>

                  <td>{record.status}</td>

                  <td>{record.percentage}%</td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

        <div className="button-group">

          <button
            className="print-btn"
            onClick={() => window.print()}
          >
            Print Report
          </button>

          <button
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>

        </div>

      </div>

    </div>
  );
};

export default AttendanceReport;