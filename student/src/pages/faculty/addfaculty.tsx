 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addFaculty } from "../../services/facultyService";
import "./addfaculty.css";

const AddFaculty: React.FC = () => {
  const navigate = useNavigate();

  const [faculty, setFaculty] = useState({
    name: "",
    facultyId: "",
    department: "",
    designation: "",
    qualification: "",
    email: "",
    phone: "",
  });

  // Handle Input Change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFaculty({
      ...faculty,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !faculty.name ||
      !faculty.facultyId ||
      !faculty.department ||
      !faculty.designation ||
      !faculty.qualification ||
      !faculty.email ||
      !faculty.phone
    ) {
      alert("Please fill all the fields.");
      return;
    }

    addFaculty({
      id: Date.now(),
      ...faculty,
    });

    alert("Faculty Added Successfully!");

    navigate("/view-faculty");
  };

  return (
    <div className="faculty-container">
      <div className="faculty-card">

        <h1>Add Faculty</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Faculty Name"
            value={faculty.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="facultyId"
            placeholder="Faculty ID"
            value={faculty.facultyId}
            onChange={handleChange}
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={faculty.department}
            onChange={handleChange}
          />

          <input
            type="text"
            name="designation"
            placeholder="Designation"
            value={faculty.designation}
            onChange={handleChange}
          />

          <input
            type="text"
            name="qualification"
            placeholder="Qualification"
            value={faculty.qualification}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={faculty.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={faculty.phone}
            onChange={handleChange}
          />

          <button type="submit">
            Add Faculty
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

export default AddFaculty;