import React from "react";
import { useNavigate } from "react-router-dom";
import { getStudents } from "../../services/studentService";
import "./report.css";

const StudentReport: React.FC = () => {
  const navigate = useNavigate();

  const students = getStudents();

  return (
    <div className="report-container">

      <div className="report-card">

        <h1>Student Report</h1>

        {students.length === 0 ? (

          <p className="no-data">
            No Student Records Found
          </p>

        ) : (

          <table>

            <thead>

              <tr>

                <th>Name</th>

                <th>Roll No</th>

                <th>Department</th>

                <th>Year</th>

                <th>Email</th>

                <th>Phone</th>

              </tr>

            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.id}>

                  <td>{student.name}</td>

                  <td>{student.rollNo}</td>

                  <td>{student.department}</td>

                  <td>{student.year}</td>

                  <td>{student.email}</td>

                  <td>{student.phone}</td>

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

export default StudentReport;