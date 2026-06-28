import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addStudent } from "../../services/studentService";
import "./AddStudent.css";

const AddStudent: React.FC = () => {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    rollNo: "",
    department: "",
    year: "",
    email: "",
    phone: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !student.name ||
      !student.rollNo ||
      !student.department ||
      !student.year ||
      !student.email ||
      !student.phone
    ) {
      alert("Please fill all the fields.");
      return;
    }

    addStudent({
      id: Date.now(),
      ...student,
    });

    alert("Student Added Successfully!");

    navigate("/view-students");
  };

  return (
    <div className="add-container">
      <div className="add-card">
        <h1>Add Student</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={student.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="rollNo"
            placeholder="Roll Number"
            value={student.rollNo}
            onChange={handleChange}
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={student.department}
            onChange={handleChange}
          />

          <select
            name="year"
            value={student.year}
            onChange={handleChange}
          >
            <option value="">Select Year</option>
            <option value="I">I Year</option>
            <option value="II">II Year</option>
            <option value="III">III Year</option>
            <option value="IV">IV Year</option>
          </select>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={student.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={student.phone}
            onChange={handleChange}
          />

          <button type="submit">
            Add Student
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

export default AddStudent;