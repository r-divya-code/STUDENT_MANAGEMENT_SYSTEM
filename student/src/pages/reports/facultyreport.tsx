import React from "react";
import { useNavigate } from "react-router-dom";
import { getFaculty } from "../../services/facultyService";
import "./report.css";

const FacultyReport: React.FC = () => {
  const navigate = useNavigate();

  const faculties = getFaculty();

  return (
    <div className="report-container">

      <div className="report-card">

        <h1>Faculty Report</h1>

        {faculties.length === 0 ? (

          <p className="no-data">
            No Faculty Records Found
          </p>

        ) : (

          <table>

            <thead>

              <tr>

                <th>Faculty Name</th>

                <th>Faculty ID</th>

                <th>Department</th>

                <th>Designation</th>

                <th>Qualification</th>

                <th>Email</th>

                <th>Phone</th>

              </tr>

            </thead>

            <tbody>

              {faculties.map((faculty) => (

                <tr key={faculty.id}>

                  <td>{faculty.name}</td>

                  <td>{faculty.facultyId}</td>

                  <td>{faculty.department}</td>

                  <td>{faculty.designation}</td>

                  <td>{faculty.qualification}</td>

                  <td>{faculty.email}</td>

                  <td>{faculty.phone}</td>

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

export default FacultyReport;