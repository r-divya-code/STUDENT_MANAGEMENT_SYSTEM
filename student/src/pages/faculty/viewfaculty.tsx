import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  type Faculty,
  getFaculty,
  deleteFaculty,
} from "../../services/facultyService";

import "./viewfaculty.css";

const ViewFaculty: React.FC = () => {
  const navigate = useNavigate();

  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadFaculty();
  }, []);

  const loadFaculty = () => {
    const data = getFaculty();
    setFaculties(data);
  };

  const filteredFaculty = faculties.filter((faculty) =>
    faculty.name.toLowerCase().includes(search.toLowerCase()) ||
    faculty.facultyId.toLowerCase().includes(search.toLowerCase()) ||
    faculty.department.toLowerCase().includes(search.toLowerCase()) ||
    faculty.designation.toLowerCase().includes(search.toLowerCase())
  );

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
        <h1>Faculty Management</h1>

        <p className="faculty-count">Total Faculty: {filteredFaculty.length}</p>

        <input
          type="text"
          placeholder="Search by Name, Faculty ID, Department..."
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredFaculty.length === 0 ? (
          <p className="no-data">No Faculty Found</p>
        ) : (
          <table>
            <thead>
              <tr>
                  <th>Photo</th>
                <th>Faculty Name</th>
                <th>Faculty ID</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Qualification</th>
                <th>Email</th>
                <th>Phone</th>
                  <th>Subjects</th>
                  <th>Office</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFaculty.map((faculty) => (
                <tr key={faculty.id}>
                  <td>
                    {faculty.photo ? (
                      <img src={faculty.photo} alt="photo" className="faculty-thumb" />
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>{faculty.name}</td>
                  <td>{faculty.facultyId}</td>
                  <td>{faculty.department}</td>
                  <td>{faculty.designation}</td>
                  <td>{faculty.qualification}</td>
                  <td>{faculty.email}</td>
                  <td>{faculty.phone}</td>
                  <td>{faculty.subjects ?? "-"}</td>
                  <td>{faculty.officeRoom ?? "-"}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => navigate(`/edit-faculty/${faculty.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(faculty.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="button-group">
          <button
            className="dashboard-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewFaculty;
