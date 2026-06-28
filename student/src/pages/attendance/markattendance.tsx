import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addAttendance } from "../../services/attendanceService";
import "./markattendance.css";

const MarkAttendance: React.FC = () => {
  const navigate = useNavigate();
  const currentDate = new Date();
  const currentYear = String(currentDate.getFullYear());
  const currentMonth = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][currentDate.getMonth()];

  const [attendance, setAttendance] = useState({
    studentName: "",
    rollNo: "",
    department: "",
    month: currentMonth,
    year: currentYear,
    date: `${currentYear}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`,
    status: "Present",
  });

  // ================= Handle Input Change =================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setAttendance((prev) => {
      const updatedAttendance = { ...prev, [name]: value };

      if (name === "month" || name === "year") {
        const monthIndex = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].indexOf(updatedAttendance.month);
        const selectedMonth = monthIndex >= 0 ? monthIndex + 1 : 1;
        updatedAttendance.date = `${updatedAttendance.year}-${String(selectedMonth).padStart(2, "0")}`;
      }

      return updatedAttendance;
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
      month: attendance.month,
      year: attendance.year,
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

          <select name="month" value={attendance.month} onChange={handleChange}>
            {[
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December",
            ].map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>

          <select name="year" value={attendance.year} onChange={handleChange}>
            {[2025, 2026, 2027, 2028].map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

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