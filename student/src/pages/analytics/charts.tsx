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

  const data = {
    labels: [
      "Students",
      "Faculty",
      "Parents",
      "Attendance",
      "Marks",
    ],

    datasets: [
      {
        label: "Student Management System",

        data: [
          students,
          faculty,
          parents,
          attendance,
          marks,
        ],

        backgroundColor: [
          "#4CAF50",
          "#2196F3",
          "#FF9800",
          "#9C27B0",
          "#F44336",
        ],

        borderColor: [
          "#388E3C",
          "#1976D2",
          "#F57C00",
          "#7B1FA2",
          "#D32F2F",
        ],

        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        position: "top" as const,
      },

      title: {
        display: true,
        text: "Student Management System Analytics",
      },
    },
  };

  return (
    <div className="analytics-container">

      <h1 className="analytics-title">
        Analytics Charts
      </h1>

      <div className="analytics-card">
        <h2>Bar Chart</h2>
        <Bar data={data} options={options} />
      </div>

      <div className="analytics-card">
        <h2>Pie Chart</h2>
        <Pie data={data} />
      </div>

      <div className="analytics-card">
        <h2>Line Chart</h2>
        <Line data={data} options={options} />
      </div>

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
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

      </div>

    </div>
  );
};

export default Charts;