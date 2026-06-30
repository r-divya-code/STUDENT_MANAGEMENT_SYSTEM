import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import type { Marks } from "../../services/MarkService";
import { getMarks, deleteMarks } from "../../services/marksService";

import "./viewmarks.css";

const ViewMarks: React.FC = () => {
  const navigate = useNavigate();

  const [marks, setMarks] = useState<Marks[]>([]);

  useEffect(() => {
    loadMarks();
  }, []);

  // ================= Load Marks =================

  const loadMarks = () => {
    setMarks(getMarks());
  };

  // ================= Delete Marks =================

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this marks record?"
    );

    if (confirmDelete) {
      deleteMarks(id);

      alert("Marks Deleted Successfully!");

      loadMarks();
    }
  };

  return (
    <div className="viewmarks-container">

      <div className="viewmarks-card">

        <h1>Marks List</h1>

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

                <th>Actions</th>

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

                  <td>{mark.total}</td>

                  <td>{mark.grade}</td>

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/edit-marks/${mark.id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(mark.id)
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

export default ViewMarks;