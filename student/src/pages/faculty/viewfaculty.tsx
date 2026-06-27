import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Faculty,
  getFaculty,
  deleteFaculty,
} from "../../services/facultyService";

import "./viewfaculty.css";

const ViewFaculty: React.FC = () => {
  const navigate = useNavigate();

  const [faculties, setFaculties] = useState<Faculty[]>([]);

  useEffect(() => {
    loadFaculty();
  }, []);

  // Load Faculty
  const loadFaculty = () => {
    setFaculties(getFaculty());
  };

  // Delete Faculty
  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this faculty?"
    );

    if (confirmDelete) {
      deleteFaculty(id);

      alert("Faculty Deleted Successfully!");

      loadFaculty();
    }
  };

  return (
    <div className="viewfaculty-container">
      <div className="viewfaculty-card">

        <h1>Faculty List</h1>

        {faculties.length === 0 ? (
          <p className="no-data">
            No Faculty Found
          </p>
        ) : (
          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Faculty ID</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Qualification</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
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

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/edit-faculty/${faculty.id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(faculty.id)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>
        )}

        <button
          className="dashboard-btn"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

      </div>
    </div>
  );
};

export default ViewFaculty;