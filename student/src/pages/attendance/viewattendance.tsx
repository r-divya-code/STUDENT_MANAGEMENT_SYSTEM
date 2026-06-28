import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  type Attendance,
  getAttendance,
  deleteAttendance,
} from "../../services/attendanceService";

import "./viewattendance.css";

const ViewAttendance = () => {
  const navigate = useNavigate();

  const [attendance, setAttendance] = useState<Attendance[]>([]);

  useEffect(() => {
    loadAttendance();
  }, []);

  // ================= Load Attendance =================

  const loadAttendance = () => {
    setAttendance(getAttendance());
  };

  // ================= Delete Attendance =================

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this attendance record?"
    );

    if (confirmDelete) {
      deleteAttendance(id);

      alert("Attendance Deleted Successfully!");

      loadAttendance();
    }
  };

  return (
    <div className="viewattendance-container">

      <div className="viewattendance-card">

        <h1>Attendance Records</h1>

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

                <th>Department</th>

                <th>Month</th>

                <th>Year</th>

                <th>Status</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {attendance.map((record) => (

                <tr key={record.id}>

                  <td>{record.studentName}</td>

                  <td>{record.rollNo}</td>

                  <td>{record.department}</td>

                  <td>{record.month}</td>

                  <td>{record.year}</td>

                  <td>{record.status}</td>

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/edit-attendance/${record.id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(record.id)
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

export default ViewAttendance;