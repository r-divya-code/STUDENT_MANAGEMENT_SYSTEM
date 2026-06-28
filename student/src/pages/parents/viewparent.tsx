import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  type Parent,
  getParents,
  deleteParent,
} from "../../services/parentService";

import "./viewparents.css";

const ViewParents = () => {
  const navigate = useNavigate();

  const [parents, setParents] = useState<Parent[]>([]);
  useEffect(() => {
    loadParents();
  }, []);

  // ================= Load Parents =================

  const loadParents = () => {
    setParents(getParents());
  };

  // ================= Delete Parent =================

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this parent?"
    );

    if (confirmDelete) {
      deleteParent(id);

      alert("Parent Deleted Successfully!");

      loadParents();
    }
  };

  return (
    <div className="viewparents-container">

      <div className="viewparents-card">

        <h1>Parent List</h1>

        {parents.length === 0 ? (

          <p className="no-data">
            No Parents Found
          </p>

        ) : (

          <table>

            <thead>

              <tr>

                <th>Photo</th>

                <th>Parent Name</th>

                <th>Parent ID</th>

                <th>Student Name</th>

                <th>Relationship</th>

                <th>Occupation</th>

                <th>Email</th>

                <th>Phone</th>

                <th>Alt Phone</th>

                <th>DOB</th>

                <th>Address</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {parents.map((parent) => (

                <tr key={parent.id}>

                  <td>
                    {parent.photo ? (
                      <img src={parent.photo} alt="p" className="parent-thumb" />
                    ) : (
                      "-"
                    )}
                  </td>

                  <td>{parent.parentName}</td>

                  <td>{parent.parentId}</td>

                  <td>{parent.studentName}</td>

                  <td>{parent.relationship}</td>

                  <td>{parent.occupation}</td>

                  <td>{parent.email}</td>

                  <td>{parent.phone}</td>

                  <td>{parent.altPhone ?? "-"}</td>

                  <td>{parent.dob ?? "-"}</td>

                  <td>{parent.address}</td>
                  <td>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/edit-parent/${parent.id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(parent.id)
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

export default ViewParents;