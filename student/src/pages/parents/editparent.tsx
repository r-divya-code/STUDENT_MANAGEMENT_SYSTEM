import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Parent,
  getParentById,
  updateParent,
} from "../../services/parentService";

import "./editparent.css";


import {
  Parent,
  getParentById,
  updateParent,
} from "../../services/parentService";

import "./editparent.css";

const EditParent: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [parent, setParent] = useState<Parent>({
    id: 0,
    parentName: "",
    parentId: "",
    studentName: "",
    relationship: "",
    occupation: "",
    email: "",
    phone: "",
    address: "",
  });

  // ================= Load Parent =================

  useEffect(() => {
    if (id) {
      const existingParent = getParentById(Number(id));

      if (existingParent) {
        setParent(existingParent);
      } else {
        alert("Parent not found.");
        navigate("/view-parent");
      }
    }
  }, [id, navigate]);

  // ================= Handle Input =================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setParent({
      ...parent,
      [e.target.name]: e.target.value,
    });
  };

  // ================= Update Parent =================

  const handleUpdate = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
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

    updateParent(parent);

    alert("Parent Updated Successfully!");

    navigate("/view-parent");
  };

  return (
    <div className="editparent-container">

      <div className="editparent-card">

        <h1>Edit Parent</h1>

        <form onSubmit={handleUpdate}>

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
            Update Parent
          </button>

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/view-parent")}
          >
            Back
          </button>

        </form>

      </div>

    </div>
  );
};

export default EditParent;