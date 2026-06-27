import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUsers,
  FaClipboardCheck,
  FaClipboardList,
  FaChartBar,
  FaArrowLeft,
} from "react-icons/fa";

import {
  getTotalStudents,
  getTotalFaculty,
  getTotalParents,
  getTotalAttendance,
  getTotalMarks,
} from "../../services/analyticsService";

import "./analytics.css";

const DashboardAnalytics: React.FC = () => {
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

  return (
    <div className="analytics-container">

      <h1 className="analytics-title">
        Dashboard Analytics
      </h1>

      <div className="analytics-grid">

        <div className="analytics-card">
          <FaUserGraduate className="analytics-icon" />
          <h2>Total Students</h2>
          <h3>{students}</h3>
        </div>

        <div className="analytics-card">
          <FaChalkboardTeacher className="analytics-icon" />
          <h2>Total Faculty</h2>
          <h3>{faculty}</h3>
        </div>

        <div className="analytics-card">
          <FaUsers className="analytics-icon" />
          <h2>Total Parents</h2>
          <h3>{parents}</h3>
        </div>

        <div className="analytics-card">
          <FaClipboardCheck className="analytics-icon" />
          <h2>Attendance Records</h2>
          <h3>{attendance}</h3>
        </div>

        <div className="analytics-card">
          <FaClipboardList className="analytics-icon" />
          <h2>Marks Records</h2>
          <h3>{marks}</h3>
        </div>

        <div className="analytics-card">
          <FaChartBar className="analytics-icon" />
          <h2>Analytics</h2>
          <p>View complete system statistics</p>
        </div>

      </div>

      <div className="analytics-buttons">

        <button
          onClick={() => navigate("/statistics")}
        >
          View Statistics
        </button>

        <button
          onClick={() => navigate("/charts")}
        >
          View Charts
        </button>

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          <FaArrowLeft />
          Back to Dashboard
        </button>

      </div>

    </div>
  );
};

export default DashboardAnalytics;