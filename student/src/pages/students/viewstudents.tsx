import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import type { Student } from "../../services/studentService";
import { getStudents, deleteStudent } from "../../services/studentService";

import "./ViewStudents.css";

const ViewStudents: React.FC = () => {
  const navigate = useNavigate();

  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    loadStudents();
  }, []);

  // Load Students
  const loadStudents = () => {
    setStudents(getStudents());
  };

  // Delete Student
  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      deleteStudent(id);

      alert("Student Deleted Successfully!");

      loadStudents();
    }
  };

  return (
    <div className="view-container">

      <div className="view-card">

        <h1>Student List</h1>

        {students.length === 0 ? (
          <p className="no-data">
            No Students Found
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
                <th>Actions</th>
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

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/edit-student/${student.id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(student.id)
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

export default ViewStudents;