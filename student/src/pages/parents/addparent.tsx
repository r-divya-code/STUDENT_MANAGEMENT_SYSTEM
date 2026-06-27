import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Parent,
  addParent,
} from "../../services/parentService";
import "./addparent.css";

const AddParent: React.FC = () => {
  const navigate = useNavigate();

  const [parent, setParent] = useState({
    parentName: "",
    parentId: "",
    studentName: "",
    relationship: "",
    occupation: "",
    email: "",
    phone: "",
    address: "",
  });

  // ================= Handle Input =================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setParent({
      ...parent,
      [e.target.name]: e.target.value,
    });
  };

  // ================= Handle Submit =================

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !parent.parentName ||
      !parent.parentId ||
      !parent.studentName ||
      !parent.relationship ||
      !parent.occupation ||
      !parent.email ||
      !parent.phone ||
      !parent.address
    ) {
      alert("Please fill all the fields.");
      return;
    }

    addParent({
      id: Date.now(),
      ...parent,
    });

    alert("Parent Added Successfully!");

    navigate("/view-parent");
  };

  return (
    <div className="parent-container">
      <div className="parent-card">

        <h1>Add Parent</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="parentName"
            placeholder="Parent Name"
            value={parent.parentName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="parentId"
            placeholder="Parent ID"
            value={parent.parentId}
            onChange={handleChange}
          />

          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={parent.studentName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="relationship"
            placeholder="Relationship"
            value={parent.relationship}
            onChange={handleChange}
          />

          <input
            type="text"
            name="occupation"
            placeholder="Occupation"
            value={parent.occupation}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={parent.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={parent.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={parent.address}
            onChange={handleChange}
          />

          <button type="submit">
            Add Parent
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

export default AddParent;