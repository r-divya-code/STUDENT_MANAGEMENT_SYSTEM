import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  type Faculty,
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
    photo: undefined,
    dob: undefined,
    joiningDate: undefined,
    experienceYears: undefined,
    subjects: undefined,
    officeRoom: undefined,
    address: undefined,
  });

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

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    // convert numeric field
    if (name === "experienceYears") {
      setFaculty({ ...faculty, experienceYears: value === "" ? undefined : Number(value) });
      return;
    }

    setFaculty({
      ...faculty,
      [name]: value,
    } as unknown as Faculty);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFaculty((prev) => ({ ...prev, photo: String(reader.result) } as Faculty));
    };
    reader.readAsDataURL(file);
  };

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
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

    if (!/^[0-9]{10}$/.test(faculty.phone)) {
      alert("Phone number must contain exactly 10 digits.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(faculty.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // ensure experienceYears is a number or undefined
    const updated = { ...faculty } as Faculty;
    if (typeof updated.experienceYears === 'string') {
      updated.experienceYears = updated.experienceYears ? Number(updated.experienceYears) : undefined;
    }

    updateFaculty(updated);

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
            placeholder="Faculty ID (Example: FAC001)"
            value={faculty.facultyId}
            onChange={handleChange}
          />

          <select
            name="department"
            value={faculty.department}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Computer Science Engineering">Computer Science Engineering</option>
            <option value="Artificial Intelligence & Data Science">Artificial Intelligence & Data Science</option>
            <option value="Electronics and Communication">Electronics and Communication</option>
            <option value="Electrical and Electronics">Electrical and Electronics</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
            <option value="Civil Engineering">Civil Engineering</option>
          </select>

          <select
            name="designation"
            value={faculty.designation}
            onChange={handleChange}
          >
            <option value="">Select Designation</option>
            <option value="HOD">HOD</option>
            <option value="Principal">Principal</option>
            <option value="Professor">Professor</option>
            <option value="Associate Professor">Associate Professor</option>
            <option value="Assistant Professor">Assistant Professor</option>
            <option value="Lecturer">Lecturer</option>
          </select>

          <select
            name="qualification"
            value={faculty.qualification}
            onChange={handleChange}
          >
            <option value="">Select Qualification</option>
            <option value="B.E">B.E</option>
            <option value="B.Tech">B.Tech</option>
            <option value="M.E">M.E</option>
            <option value="M.Tech">M.Tech</option>
            <option value="M.Sc">M.Sc</option>
            <option value="MBA">MBA</option>
            <option value="Ph.D">Ph.D</option>
          </select>

          <input
            type="email"
            name="email"
            placeholder="Faculty Email"
            value={faculty.email}
            onChange={handleChange}
          />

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
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {faculty.photo && (
              <img src={faculty.photo} alt="preview" className="photo-preview" />
            )}
          </div>

          {/* DOB & Joining Date */}
          <div className="two-columns">
            <input type="date" name="dob" value={faculty.dob ?? ""} onChange={handleChange} />
            <input type="date" name="joiningDate" value={faculty.joiningDate ?? ""} onChange={handleChange} />
          </div>

          <input type="number" name="experienceYears" placeholder="Experience (years)" value={faculty.experienceYears ?? "" as any} onChange={handleChange} />

          <input type="text" name="subjects" placeholder="Subjects (comma-separated)" value={faculty.subjects ?? ""} onChange={handleChange} />

          <input type="text" name="officeRoom" placeholder="Office Room" value={faculty.officeRoom ?? ""} onChange={handleChange} />

          <textarea name="address" placeholder="Address" value={faculty.address ?? ""} onChange={handleChange} />

          <div className="button-group">
            <button type="submit" className="update-btn">
              Update Faculty
            </button>
            <button
              type="button"
              className="back-btn"
              onClick={() => navigate("/view-faculty")}
            >
              Back to Faculty List
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditFaculty;
