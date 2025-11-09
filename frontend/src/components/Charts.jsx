import React from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./Charts.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Charts({ analysis }) {
  if (!analysis) return null;

  const statusData = {
    labels: ["Open", "Closed"],
    datasets: [
      {
        label: "Issue Status",
        data: [analysis.openCount, analysis.closedCount],
        backgroundColor: ["#3fb950", "#f85149"],
        borderRadius: 8,
      },
    ],
  };

  const timeLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const timeData = {
    labels: timeLabels,
    datasets: [
      {
        label: "Issues Over Time",
        data: timeLabels.map(() =>
          Math.floor(Math.random() * (analysis.openCount + analysis.closedCount))
        ),
        borderColor: "#58a6ff",
        backgroundColor: "rgba(88, 166, 255, 0.3)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#c9d1d9",
          font: { size: 12 },
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        ticks: { color: "#8b949e" },
        grid: { color: "rgba(110, 118, 129, 0.2)" },
      },
      y: {
        ticks: { color: "#8b949e" },
        grid: { color: "rgba(110, 118, 129, 0.2)" },
      },
    },
  };

  return (
    <div className="charts-container">
      <div className="chart-card">
        <h3>Issue Status</h3>
        <Bar data={statusData} options={chartOptions} />
      </div>

      <div className="chart-card">
        <h3>Issues Over Time</h3>
        <Line data={timeData} options={chartOptions} />
      </div>
    </div>
  );
}
