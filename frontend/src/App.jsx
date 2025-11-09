import React, { useState } from "react";
import RepoInput from "./components/RepoInput";
import SummaryCard from "./components/SummaryCard";
import Charts from "./components/Charts";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async (repo) => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:3000/api/github/issues?repo=${repo}`);
      setData(res.data);
    } catch (e) {
      alert(e.response?.data?.error || "Error fetching data. Check repo name or backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>GitHub Issue Analyzer</h1>
        <p className="subtitle">Analyze any public repository’s issue trends</p>
      </header>

      <div className="content-box">
        <RepoInput onAnalyze={analyze} />
        {loading && <p className="loading">Fetching data...</p>}

        {data && (
          <>
            <SummaryCard analysis={data.analysis} count={data.count} repo={data.repo} />
            <Charts analysis={data.analysis} />
          </>
        )}
      </div>

      <footer className="footer">
        © {new Date().getFullYear()} GitHub Issue Analyzer by Shalini
      </footer>
    </div>
  );
}

export default App;
