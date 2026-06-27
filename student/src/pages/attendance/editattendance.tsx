import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Attendance,
  getAttendanceById,
  updateAttendance,
} from "../../services/attendanceService";

import "./editattendance.css";

const EditAttendance: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [attendance, setAttendance] = useState<Attendance>({
    id: 0,
    studentName: "",
    rollNo: "",
    department: "",
    date: "",
    status: "Present",
  });

  // ================= Load Attendance =================

  useEffect(() => {
    if (id) {
      const existingAttendance = getAttendanceById(Number(id));

      if (existingAttendance) {
        setAttendance(existingAttendance);
      } else {
        alert("Attendance Record Not Found");
        navigate("/view-attendance");
      }
    }
  }, [id, navigate]);

  // ================= Handle Change =================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setAttendance({
      ...attendance,
      [e.target.name]: e.target.value,
    });
  };

  // ================= Update Attendance =================

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (
      !attendance.studentName ||
      !attendance.rollNo ||
      !attendance.department ||
      !attendance.date
    ) {
      alert("Please fill all the fields.");
      return;
    }

    updateAttendance(attendance);

    alert("Attendance Updated Successfully!");

    navigate("/view-attendance");
  };

  return (
    <div className="editattendance-container">

      <div className="editattendance-card">

        <h1>Edit Attendance</h1>

        <form onSubmit={handleSubmit}>

          {/* Student Name */}

          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={attendance.studentName}
            onChange={handleChange}
          />

          {/* Roll Number */}

          <input
            type="text"
            name="rollNo"
            placeholder="Roll Number"
            value={attendance.rollNo}
            onChange={handleChange}
          />

          {/* Department */}

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={attendance.department}
            onChange={handleChange}
          />

          {/* Date */}

          <input
            type="date"
            name="date"
            value={attendance.date}
            onChange={handleChange}
          />

          {/* Attendance Status */}

          <select
            name="status"
            value={attendance.status}
            onChange={handleChange}
          >
            <option value="Present">
              Present
            </option>

            <option value="Absent">
              Absent
            </option>

            <option value="Leave">
              Leave
            </option>

          </select>

          {/* Update Button */}

          <button type="submit">
            Update Attendance
          </button>

          {/* Back Button */}

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/view-attendance")}
          >
            Back
          </button>

        </form>

      </div>

    </div>
  );
};

export default EditAttendance;