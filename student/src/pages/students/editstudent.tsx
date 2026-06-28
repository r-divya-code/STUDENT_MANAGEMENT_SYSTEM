import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import type {
  Student,
} from "../../services/studentService";
import {
  getStudentById,
  updateStudent,
} from "../../services/studentService";

import "./EditStudent.css";

const EditStudent: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [student, setStudent] = useState<Student>({
    id: 0,
    name: "",
    rollNo: "",
    department: "",
    year: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (id) {
      const existingStudent = getStudentById(Number(id));

      if (existingStudent) {
        setStudent(existingStudent);
      } else {
        alert("Student not found.");
        navigate("/view-students");
      }
    }
  }, [id, navigate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  function handleUpdate(e: React.FormEvent): void {
    e.preventDefault();

    if (!student.name ||
      !student.rollNo ||
      !student.department ||
      !student.year ||
      !student.email ||
      !student.phone) {
      alert("Please fill all the fields.");
      return;
    }

    updateStudent(student);

    alert("Student Updated Successfully!");

    navigate("/view-students");
  }

  return (
    <div className="edit-container">
      <div className="edit-card">

        <h1>Edit Student</h1>

        <form onSubmit={handleUpdate}>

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
            Update Student
          </button>

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/view-students")}
          >
            Back
          </button>

        </form>

      </div>
    </div>
  );
};

export default EditStudent;