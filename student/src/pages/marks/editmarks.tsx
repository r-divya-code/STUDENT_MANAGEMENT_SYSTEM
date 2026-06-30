import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import type { Marks } from "../../services/MarkService";
import { getMarksById, updateMarks } from "../../services/marksService";

import "./editmarks.css";

const EditMarks: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [mark, setMark] = useState<Marks>({
    id: 0,
    studentName: "",
    rollNo: "",
    department: "",
    subject: "",
    internalMarks: 0,
    externalMarks: 0,
    total: 0,
    totalMarks: 0,
    grade: "",
  });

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

  const calculateMarks = (updatedMark: Marks) => {
    const total = updatedMark.internalMarks + updatedMark.externalMarks;
    let grade = "F";

    if (total >= 90) grade = "A+";
    else if (total >= 80) grade = "A";
    else if (total >= 70) grade = "B+";
    else if (total >= 60) grade = "B";
    else if (total >= 50) grade = "C";
    else if (total >= 40) grade = "D";

    return {
      ...updatedMark,
      total,
      totalMarks: total,
      grade,
    };
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    const updatedMark = {
      ...mark,
      [name]: name === "internalMarks" || name === "externalMarks" ? Number(value) : value,
    } as Marks;

    setMark(calculateMarks(updatedMark));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!mark.studentName.trim() || !mark.rollNo.trim() || !mark.department.trim() || !mark.subject.trim()) {
      alert("Please fill all the fields.");
      return;
    }

    updateMarks(calculateMarks(mark));

    alert("Marks Updated Successfully!");
    navigate("/view-marks");
  };

  return (
    <div className="editmarks-container">
      <div className="editmarks-card">
        <h1>Edit Marks</h1>

        <form onSubmit={handleSubmit}>
          <input type="text" name="studentName" placeholder="Student Name" value={mark.studentName} onChange={handleChange} />
          <input type="text" name="rollNo" placeholder="Roll Number" value={mark.rollNo} onChange={handleChange} />
          <input type="text" name="department" placeholder="Department" value={mark.department} onChange={handleChange} />
          <input type="text" name="subject" placeholder="Subject" value={mark.subject} onChange={handleChange} />

          <input type="number" name="internalMarks" placeholder="Internal Marks" value={mark.internalMarks} onChange={handleChange} />
          <input type="number" name="externalMarks" placeholder="External Marks" value={mark.externalMarks} onChange={handleChange} />

          <input type="number" value={mark.total} readOnly placeholder="Total Marks" />
          <input type="text" value={mark.grade} readOnly placeholder="Grade" />

          <button type="submit">Update Marks</button>
          <button type="button" className="back-btn" onClick={() => navigate("/view-marks")}>Back</button>
        </form>
      </div>
    </div>
  );
};

export default EditMarks;