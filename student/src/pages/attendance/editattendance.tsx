import React, { useEffect, useState } from "react";
import type { FormEvent, ChangeEvent } from "react";

import { useNavigate, useParams } from "react-router-dom";

import type { Attendance } from "../../services/attendanceService";
import { getAttendanceById, updateAttendance } from "../../services/attendanceService";

import "./editattendance.css";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const EditAttendance: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [attendance, setAttendance] = useState<Attendance>({
    id: 0,
    studentName: "",
    rollNo: "",
    department: "",
    month: "January",
    year: String(new Date().getFullYear()),
    date: `${new Date().getFullYear()}-01`,
    status: "Present",
  });

  useEffect(() => {
    if (id) {
      const existingAttendance = getAttendanceById(Number(id));

      if (existingAttendance) {
        const monthName = existingAttendance.month || MONTHS[Number(existingAttendance.date.split("-")[1]) - 1] || "January";
        const yearValue = existingAttendance.year || existingAttendance.date.split("-")[0] || String(new Date().getFullYear());
        const normalizedDate = existingAttendance.date || `${yearValue}-${String(MONTHS.indexOf(monthName) + 1).padStart(2, "0")}`;

        setAttendance({
          ...existingAttendance,
          month: monthName,
          year: yearValue,
          date: normalizedDate,
        });
      } else {
        alert("Attendance Record Not Found");
        navigate("/view-attendance");
      }
    }
  }, [id, navigate]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    setAttendance((prev) => {
      const updatedAttendance = { ...prev, [name]: value };

      if (name === "month" || name === "year") {
        const monthIndex = MONTHS.indexOf(updatedAttendance.month);
        const selectedMonth = monthIndex >= 0 ? monthIndex + 1 : 1;
        updatedAttendance.date = `${updatedAttendance.year}-${String(selectedMonth).padStart(2, "0")}`;
      }

      return updatedAttendance;
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!attendance.studentName.trim() || !attendance.rollNo.trim() || !attendance.department.trim() || !attendance.date || !attendance.status) {
      alert("Please fill all the fields.");
      return;
    }

    updateAttendance({
      ...attendance,
      date: `${attendance.year}-${String(MONTHS.indexOf(attendance.month) + 1).padStart(2, "0")}`,
    });

    alert("Attendance Updated Successfully!");
    navigate("/view-attendance");
  };

  return (
    <div className="editattendance-container">
      <div className="editattendance-card">
        <h1>Edit Attendance</h1>

        <form onSubmit={handleSubmit}>
          <input type="text" name="studentName" placeholder="Student Name" value={attendance.studentName} onChange={handleChange} />
          <input type="text" name="rollNo" placeholder="Roll Number" value={attendance.rollNo} onChange={handleChange} />
          <input type="text" name="department" placeholder="Department" value={attendance.department} onChange={handleChange} />

          <select name="month" value={attendance.month} onChange={handleChange}>
            {MONTHS.map((month) => (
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

          <select name="status" value={attendance.status} onChange={handleChange}>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Leave">Leave</option>
          </select>

          <button type="submit">Update Attendance</button>
          <button type="button" className="back-btn" onClick={() => navigate("/view-attendance")}>Back</button>
        </form>
      </div>
    </div>
  );
};

export default EditAttendance;