import React from "react";
import { useNavigate } from "react-router-dom";
import "./report.css";

interface Mark {
  id: number;
  studentName: string;
  rollNo: string;
  subject: string;
  internalMarks: number;
  externalMarks: number;
  totalMarks: number;
  grade: string;
}

const MarksReport: React.FC = () => {
  const navigate = useNavigate();

  // Sample Marks Data
  const marks: Mark[] = [
    {
      id: 1,
      studentName: "Rahul",
      rollNo: "IT101",
      subject: "Java Programming",
      internalMarks: 25,
      externalMarks: 65,
      totalMarks: 90,
      grade: "A+",
    },
    {
      id: 2,
      studentName: "Divya",
      rollNo: "IT102",
      subject: "Python Programming",
      internalMarks: 23,
      externalMarks: 60,
      totalMarks: 83,
      grade: "A",
    },
    {
      id: 3,
      studentName: "Kavin",
      rollNo: "IT103",
      subject: "Database Management",
      internalMarks: 20,
      externalMarks: 55,
      totalMarks: 75,
      grade: "B+",
    },
  ];

  return (
    <div className="report-container">

      <div className="report-card">

        <h1>Marks Report</h1>

        {marks.length === 0 ? (

          <p className="no-data">
            No Marks Records Found
          </p>

        ) : (

          <table>

            <thead>

              <tr>

                <th>Student Name</th>

                <th>Roll No</th>

                <th>Subject</th>

                <th>Internal</th>

                <th>External</th>

                <th>Total</th>

                <th>Grade</th>

              </tr>

            </thead>

            <tbody>

              {marks.map((mark) => (

                <tr key={mark.id}>

                  <td>{mark.studentName}</td>

                  <td>{mark.rollNo}</td>

                  <td>{mark.subject}</td>

                  <td>{mark.internalMarks}</td>

                  <td>{mark.externalMarks}</td>

                  <td>{mark.totalMarks}</td>

                  <td>{mark.grade}</td>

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

export default MarksReport;