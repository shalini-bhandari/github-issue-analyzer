import React, { useState } from "react";
import "./RepoInput.css";

export default function RepoInput({ onAnalyze }) {
  const [repo, setRepo] = useState("metabrainz/bookbrainz-site");

  return (
    <div className="repo-input">
      <input
        type="text"
        value={repo}
        onChange={(e) => setRepo(e.target.value)}
        placeholder="Enter repo name (e.g., metabrainz/bookbrainz-site)"
      />
      <button onClick={() => onAnalyze(repo)}>Analyze</button>
    </div>
  );
}
