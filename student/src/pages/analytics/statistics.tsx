import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getTotalStudents,
  getTotalFaculty,
  getTotalParents,
  getTotalAttendance,
  getTotalMarks,
} from "../../services/analyticsService";

import "./analytics.css";

const Statistics: React.FC = () => {
  const navigate = useNavigate();

  const [students, setStudents] = useState(0);
  const [faculty, setFaculty] = useState(0);
  const [parents, setParents] = useState(0);
  const [attendance, setAttendance] = useState(0);
  const [marks, setMarks] = useState(0);

  useEffect(() => {
    setStudents(getTotalStudents());
    setFaculty(getTotalFaculty());
    setParents(getTotalParents());
    setAttendance(getTotalAttendance());
    setMarks(getTotalMarks());
  }, []);

  // ================= Calculations =================

  const attendancePercentage =
    students === 0
      ? 0
      : ((attendance / students) * 100).toFixed(2);

  const averageMarks =
    students === 0
      ? 0
      : (marks / students).toFixed(2);

  return (
    <div className="analytics-container">

      <h1 className="analytics-title">
        System Statistics
      </h1>

      <div className="analytics-grid">

        <div className="analytics-card">
          <h2>Total Students</h2>
          <h3>{students}</h3>
        </div>

        <div className="analytics-card">
          <h2>Total Faculty</h2>
          <h3>{faculty}</h3>
        </div>

        <div className="analytics-card">
          <h2>Total Parents</h2>
          <h3>{parents}</h3>
        </div>

        <div className="analytics-card">
          <h2>Attendance Records</h2>
          <h3>{attendance}</h3>
        </div>

        <div className="analytics-card">
          <h2>Marks Records</h2>
          <h3>{marks}</h3>
        </div>

        <div className="analytics-card">
          <h2>Attendance %</h2>
          <h3>{attendancePercentage}%</h3>
        </div>

        <div className="analytics-card">
          <h2>Average Marks</h2>
          <h3>{averageMarks}</h3>
        </div>

      </div>

      <div className="analytics-buttons">

        <button
          onClick={() => navigate("/charts")}
        >
          View Charts
        </button>

        <button
          className="back-btn"
          onClick={() => navigate("/analytics")}
        >
          Back to Analytics
        </button>

      </div>

    </div>
  );
};

export default Statistics;