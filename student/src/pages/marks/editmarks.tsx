import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Marks,
  getMarksById,
  updateMarks,
} from "../../services/marksService";

import "./editmarks.css";

const EditMarks: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [mark, setMark] = useState<Marks>({
    id: 0,
    studentName: "",
    rollNo: "",
    subject: "",
    internalMarks: 0,
    externalMarks: 0,
    total: 0,
    grade: "",
  });

  // ================= Load Marks =================

  useEffect(() => {
    if (id) {
      const existingMark = getMarksById(Number(id));

      if (existingMark) {
        setMark(existingMark);
      } else {
        alert("Marks Record Not Found");
        navigate("/view-marks");
      }
    }
  }, [id, navigate]);

  // ================= Handle Change =================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    const updatedMark = {
      ...mark,
      [name]:
        name === "internalMarks" ||
        name === "externalMarks"
          ? Number(value)
          : value,
    };

    // Auto Calculate Total
    updatedMark.total =
      updatedMark.internalMarks +
      updatedMark.externalMarks;

    // Auto Calculate Grade
    if (updatedMark.total >= 90) {
      updatedMark.grade = "A+";
    } else if (updatedMark.total >= 80) {
      updatedMark.grade = "A";
    } else if (updatedMark.total >= 70) {
      updatedMark.grade = "B+";
    } else if (updatedMark.total >= 60) {
      updatedMark.grade = "B";
    } else if (updatedMark.total >= 50) {
      updatedMark.grade = "C";
    } else if (updatedMark.total >= 40) {
      updatedMark.grade = "D";
    } else {
      updatedMark.grade = "F";
    }

    setMark(updatedMark);
  };

  // ================= Update Marks =================

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (
      !mark.studentName ||
      !mark.rollNo ||
      !mark.subject
    ) {
      alert("Please fill all the fields.");
      return;
    }

    updateMarks(mark);

    alert("Marks Updated Successfully!");

    navigate("/view-marks");
  };

  return (
    <div className="editmarks-container">

      <div className="editmarks-card">

        <h1>Edit Marks</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={mark.studentName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="rollNo"
            placeholder="Roll Number"
            value={mark.rollNo}
            onChange={handleChange}
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={mark.subject}
            onChange={handleChange}
          />

          <input
            type="number"
            name="internalMarks"
            placeholder="Internal Marks"
            value={mark.internalMarks}
            onChange={handleChange}
          />

          <input
            type="number"
            name="externalMarks"
            placeholder="External Marks"
            value={mark.externalMarks}
            onChange={handleChange}
          />

          <input
            type="number"
            value={mark.total}
            readOnly
          />

          <input
            type="text"
            value={mark.grade}
            readOnly
          />

          <button type="submit">
            Update Marks
          </button>

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/view-marks")}
          >
            Back
          </button>

        </form>

      </div>

    </div>
  );
};

export default EditMarks;