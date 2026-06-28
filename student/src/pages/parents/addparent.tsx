import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  type Parent,
  addParent,
} from "../../services/parentService";
import "./addparent.css";

const AddParent: React.FC = () => {
  const navigate = useNavigate();

  const [parent, setParent] = useState<Omit<Parent, "id">>({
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

  // ================= Handle Input =================

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setParent({ ...parent, [name]: value } as unknown as Omit<Parent, "id">);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setParent((p) => ({ ...p, photo: String(reader.result) } as Omit<Parent, "id">));
    reader.readAsDataURL(file);
  };

  // ================= Handle Submit =================

  const handleSubmit = (e: React.FormEvent) => {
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
      alert("Please fill all the fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(parent.email)) {
      alert("Please enter a valid email.");
      return;
    }

    if (!/^[0-9]{10}$/.test(parent.phone)) {
      alert("Phone must be 10 digits.");
      return;
    }

    addParent({ ...parent, id: Date.now() });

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

          <input type="text" name="occupation" placeholder="Occupation" value={parent.occupation} onChange={handleChange} />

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