import React from "react";
import "./SummaryCard.css";

export default function SummaryCard({ analysis, count, repo }) {
  return (
    <div className="summary-card">
      <h2>{repo}</h2>
      <p>Total fetched issues: {count}</p>
      <p>
        <strong style={{ color: "#3fb950" }}>Open:</strong> {analysis.openCount} &nbsp;|&nbsp;
        <strong style={{ color: "#f85149" }}>Closed:</strong> {analysis.closedCount}
      </p>
      <p>
        <strong>Top contributors:</strong> {analysis.topContributors.map((c) => c[0]).join(", ")}
      </p>
      <p>
        <strong>Top labels:</strong> {analysis.topLabels.map((l) => l[0]).join(", ")}
      </p>
    </div>
  );
}
