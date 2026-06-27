import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addAttendance } from "../../services/attendanceService";
import "./markattendance.css";

const MarkAttendance: React.FC = () => {
  const navigate = useNavigate();

  const [attendance, setAttendance] = useState({
    studentName: "",
    rollNo: "",
    department: "",
    date: "",
    status: "Present",
  });

  // ================= Handle Input Change =================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setAttendance({
      ...attendance,
      [e.target.name]: e.target.value,
    });
  };

  // ================= Submit Attendance =================

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      attendance.studentName.trim() === "" ||
      attendance.rollNo.trim() === "" ||
      attendance.department.trim() === "" ||
      attendance.date === ""
    ) {
      alert("Please fill all the fields.");
      return;
    }

    addAttendance({
      id: Date.now(),
      studentName: attendance.studentName,
      rollNo: attendance.rollNo,
      department: attendance.department,
      date: attendance.date,
      status: attendance.status,
    });

    alert("Attendance Marked Successfully!");

    navigate("/view-attendance");
  };

  return (
    <div className="attendance-container">
      <div className="attendance-card">

        <h1>Mark Attendance</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={attendance.studentName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="rollNo"
            placeholder="Roll Number"
            value={attendance.rollNo}
            onChange={handleChange}
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={attendance.department}
            onChange={handleChange}
          />

          <input
            type="date"
            name="date"
            value={attendance.date}
            onChange={handleChange}
          />

          <select
            name="status"
            value={attendance.status}
            onChange={handleChange}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Leave">Leave</option>
          </select>

          <button type="submit">
            Mark Attendance
          </button>

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>

        </form>

      </div>
    </div>
  );
};

export default MarkAttendance;