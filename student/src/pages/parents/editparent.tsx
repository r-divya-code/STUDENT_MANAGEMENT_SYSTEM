import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getParentById,
  updateParent,
} from "../../services/parentService";

import type { Parent } from "../../services/parentService";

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
    photo: undefined,
    dob: undefined,
    altPhone: undefined,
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
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setParent({
      ...parent,
      [name]: value,
    } as unknown as Parent);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setParent((p) => ({ ...p, photo: String(reader.result) } as Parent));
    reader.readAsDataURL(file);
  };

  // ================= Update Parent =================

  const handleUpdate = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (
      !parent.parentName.trim() ||
      !parent.parentId.trim() ||
      !parent.studentName.trim() ||
      !parent.relationship.trim() ||
      !parent.occupation.trim() ||
      !parent.email.trim() ||
      !parent.phone.trim() ||
      !parent.address.trim()
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(parent.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(parent.phone)) {
      alert("Phone number must contain exactly 10 digits.");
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

          {/* Photo */}
          <div className="photo-group">
            <label>Photo (optional)</label>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {parent.photo && <img src={parent.photo} alt="preview" className="photo-preview" />}
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={parent.email}
            onChange={handleChange}
          />

          <div className="two-columns">
            <input type="tel" name="phone" placeholder="Phone Number" value={parent.phone} onChange={handleChange} />
            <input type="tel" name="altPhone" placeholder="Alternate Phone (optional)" value={parent.altPhone ?? ""} onChange={handleChange} />
          </div>

          <input type="date" name="dob" value={parent.dob ?? ""} onChange={handleChange} />

          <textarea name="address" placeholder="Address" value={parent.address} onChange={handleChange} />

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