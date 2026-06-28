import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addFaculty, getFaculty } from "../../services/facultyService";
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
    photo: "",
    dob: "",
    joiningDate: "",
    experienceYears: "",
    subjects: "",
    officeRoom: "",
    address: "",
  });

  // Handle Input Change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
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
      !faculty.name.trim() ||
      !faculty.facultyId.trim() ||
      !faculty.department ||
      !faculty.designation ||
      !faculty.qualification ||
      !faculty.email.trim() ||
      !faculty.phone.trim()
    ) {
      alert("Please fill all the fields.");
      return;
    }

    // email validation
    if (!/\S+@\S+\.\S+/.test(faculty.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // phone validation
    if (!/^[0-9]{10}$/.test(faculty.phone)) {
      alert("Phone number must contain exactly 10 digits.");
      return;
    }

    // facultyId uniqueness
    const existing = getFaculty().some((f) => f.facultyId === faculty.facultyId);
    if (existing) {
      alert("Faculty ID already exists. Use a unique Faculty ID.");
      return;
    }

    // convert experienceYears to number
    const experienceYears = faculty.experienceYears ? Number(faculty.experienceYears) : undefined;

    addFaculty({
      id: Date.now(),
      name: faculty.name,
      facultyId: faculty.facultyId,
      department: faculty.department,
      designation: faculty.designation,
      qualification: faculty.qualification,
      email: faculty.email,
      phone: faculty.phone,
      photo: faculty.photo || undefined,
      dob: faculty.dob || undefined,
      joiningDate: faculty.joiningDate || undefined,
      experienceYears,
      subjects: faculty.subjects || undefined,
      officeRoom: faculty.officeRoom || undefined,
      address: faculty.address || undefined,
    });

    alert("Faculty Added Successfully!");

    navigate("/view-faculty");
  };

  return (
    <div className="faculty-container">
      <div className="faculty-card">

        <h1>Add Faculty</h1>

        <form onSubmit={handleSubmit}>

          {/* Faculty Name */}
          <input
            type="text"
            name="name"
            placeholder="Faculty Name"
            value={faculty.name}
            onChange={handleChange}
          />

          {/* Faculty ID */}
          <input
            type="text"
            name="facultyId"
            placeholder="Faculty ID (Example: FAC001)"
            value={faculty.facultyId}
            onChange={handleChange}
          />

          {/* Department */}
          <select
            name="department"
            value={faculty.department}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            <option value="Information Technology">
              Information Technology
            </option>
            <option value="Computer Science Engineering">
              Computer Science Engineering
            </option>
            <option value="Artificial Intelligence & Data Science">
              Artificial Intelligence & Data Science
            </option>
            <option value="Electronics and Communication">
              Electronics and Communication
            </option>
            <option value="Electrical and Electronics">
              Electrical and Electronics
            </option>
            <option value="Mechanical Engineering">
              Mechanical Engineering
            </option>
            <option value="Civil Engineering">
              Civil Engineering
            </option>
          </select>

          {/* Designation */}
          <select
            name="designation"
            value={faculty.designation}
            onChange={handleChange}
          >
            <option value="">Select Designation</option>
            <option value="HOD">HOD</option>
            <option value="Professor">Professor</option>
            <option value="Associate Professor">
              Associate Professor
            </option>
            <option value="Assistant Professor">
              Assistant Professor
            </option>
            <option value="Lecturer">Lecturer</option>
          </select>

          {/* Qualification */}
          <select
            name="qualification"
            value={faculty.qualification}
            onChange={handleChange}
          >
            <option value="">Select Qualification</option>
            <option value="M.E">M.E</option>
            <option value="M.Tech">M.Tech</option>
            <option value="M.Sc">M.Sc</option>
            <option value="MBA">MBA</option>
            <option value="Ph.D">Ph.D</option>
          </select>

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Faculty Email"
            value={faculty.email}
            onChange={handleChange}
          />

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            maxLength={10}
            value={faculty.phone}
            onChange={handleChange}
          />

          {/* Photo */}
          <div className="photo-group">
            <label>Photo (optional)</label>
            <input type="file" accept="image/*" onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => setFaculty((prev) => ({ ...prev, photo: String(reader.result) }));
              reader.readAsDataURL(file);
            }} />
            {faculty.photo && (
              <img src={faculty.photo} alt="preview" className="photo-preview" />
            )}
          </div>

          {/* DOB & Joining Date */}
          <div className="two-columns">
            <input type="date" name="dob" value={faculty.dob} onChange={handleChange} />
            <input type="date" name="joiningDate" value={faculty.joiningDate} onChange={handleChange} />
          </div>

          {/* Experience & Subjects */}
          <input type="number" name="experienceYears" placeholder="Experience (years)" value={faculty.experienceYears} onChange={handleChange} />
          <input type="text" name="subjects" placeholder="Subjects (comma-separated)" value={faculty.subjects} onChange={handleChange} />

          {/* Office & Address */}
          <input type="text" name="officeRoom" placeholder="Office Room" value={faculty.officeRoom} onChange={handleChange} />
          <textarea name="address" placeholder="Address" value={faculty.address} onChange={handleChange} />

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