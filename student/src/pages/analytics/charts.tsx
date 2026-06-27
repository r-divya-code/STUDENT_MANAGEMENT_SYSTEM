import React from "react";
import { useNavigate } from "react-router-dom";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie, Line, Doughnut } from "react-chartjs-2";

import {
  getTotalStudents,
  getTotalFaculty,
  getTotalParents,
  getTotalAttendance,
  getTotalMarks,
} from "../../services/analyticsService";

import "./analytics.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Charts: React.FC = () => {
  const navigate = useNavigate();

  const students = getTotalStudents();
  const faculty = getTotalFaculty();
  const parents = getTotalParents();
  const attendance = getTotalAttendance();
  const marks = getTotalMarks();

  const labels = [
    "Students",
    "Faculty",
    "Parents",
    "Attendance",
    "Marks",
  ];

  const values = [
    students,
    faculty,
    parents,
    attendance,
    marks,
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "Student Management System",
        data: values,
        backgroundColor: [
          "#F7C14D",
          "#42A5F5",
          "#66BB6A",
          "#EF5350",
          "#AB47BC",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="analytics-container">

      <h1 className="analytics-title">
        Analytics Charts
      </h1>

      {/* ================= BAR CHART ================= */}

      <div className="analytics-card">

        <h2>Bar Chart</h2>

        <Bar data={data} />

      </div>

      <br />

      {/* ================= PIE CHART ================= */}

      <div className="analytics-card">

        <h2>Pie Chart</h2>

        <Pie data={data} />

      </div>

      <br />

      {/* ================= LINE CHART ================= */}

      <div className="analytics-card">

        <h2>Line Chart</h2>

        <Line data={data} />

      </div>

      <br />

      {/* ================= DOUGHNUT CHART ================= */}

      <div className="analytics-card">

        <h2>Doughnut Chart</h2>

        <Doughnut data={data} />

      </div>

      <div className="analytics-buttons">

        <button
          onClick={() => navigate("/statistics")}
        >
          View Statistics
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

export default Charts;