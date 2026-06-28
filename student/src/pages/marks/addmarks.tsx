import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addMarks } from "../../services/marksService";
import "./addmarks.css";

const AddMarks = () => {
  const navigate = useNavigate();

  const [marks, setMarks] = useState({
    studentName: "",
    rollNo: "",
    subject: "",
    internalMarks: "",
    externalMarks: "",
  });

  // ================= Handle Change =================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setMarks({
      ...marks,
      [e.target.name]: e.target.value,
    });
  };

  // ================= Calculate Total =================

  const total =
    (Number(marks.internalMarks) || 0) +
    (Number(marks.externalMarks) || 0);

  // ================= Calculate Grade =================

  let grade = "F";

  if (total >= 90) grade = "A+";
  else if (total >= 80) grade = "A";
  else if (total >= 70) grade = "B+";
  else if (total >= 60) grade = "B";
  else if (total >= 50) grade = "C";
  else if (total >= 40) grade = "D";

  // ================= Submit =================

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !marks.studentName ||
      !marks.rollNo ||
      !marks.subject ||
      !marks.internalMarks ||
      !marks.externalMarks
    ) {
      alert("Please fill all the fields.");
      return;
    }

    addMarks({
      id: Date.now(),
      studentName: marks.studentName,
      rollNo: marks.rollNo,
      subject: marks.subject,
      internalMarks: Number(marks.internalMarks),
      externalMarks: Number(marks.externalMarks),
      total: total,
      grade: grade,
      department: "",
      totalMarks: 0
    });

    alert("Marks Added Successfully!");

    navigate("/view-marks");
  };

  return (
    <div className="marks-container">
      <div className="marks-card">
        <h1>Add Marks</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={marks.studentName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="rollNo"
            placeholder="Roll Number"
            value={marks.rollNo}
            onChange={handleChange}
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={marks.subject}
            onChange={handleChange}
          />

          <input
            type="number"
            name="internalMarks"
            placeholder="Internal Marks"
            value={marks.internalMarks}
            onChange={handleChange}
          />

          <input
            type="number"
            name="externalMarks"
            placeholder="External Marks"
            value={marks.externalMarks}
            onChange={handleChange}
          />

          <input
            type="text"
            value={total}
            readOnly
            placeholder="Total Marks"
          />

          <input
            type="text"
            value={grade}
            readOnly
            placeholder="Grade"
          />

          <button type="submit">
            Add Marks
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

export default AddMarks;
    