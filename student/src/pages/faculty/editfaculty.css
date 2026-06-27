import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Faculty,
  getFacultyById,
  updateFaculty,
} from "../../services/facultyService";

import "./editfaculty.css";

const EditFaculty: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [faculty, setFaculty] = useState<Faculty>({
    id: 0,
    name: "",
    facultyId: "",
    department: "",
    designation: "",
    qualification: "",
    email: "",
    phone: "",
  });

  // ================= Load Faculty =================

  useEffect(() => {
    if (id) {
      const existingFaculty = getFacultyById(Number(id));

      if (existingFaculty) {
        setFaculty(existingFaculty);
      } else {
        alert("Faculty not found.");
        navigate("/view-faculty");
      }
    }
  }, [id, navigate]);

  // ================= Handle Change =================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFaculty({
      ...faculty,
      [e.target.name]: e.target.value,
    });
  };

  // ================= Update Faculty =================

  const handleUpdate = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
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

    updateFaculty(faculty);

    alert("Faculty Updated Successfully!");

    navigate("/view-faculty");
  };

  return (
    <div className="editfaculty-container">

      <div className="editfaculty-card">

        <h1>Edit Faculty</h1>

        <form onSubmit={handleUpdate}>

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

          <button
            type="submit"
          >
            Update Faculty
          </button>

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/view-faculty")}
          >
            Back
          </button>

        </form>

      </div>

    </div>
  );
};

export default EditFaculty;