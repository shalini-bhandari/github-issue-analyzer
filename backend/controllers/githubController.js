import fetch from "node-fetch"; // or global fetch in Node18+
import { analyzeIssues } from "../utils/analyzeIssues.js";

const GITHUB_API = "https://api.github.com";

const getHeaders = () => {
  const headers = { "Accept": "application/vnd.github.v3+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
  return headers;
};

/**
 * Query params:
 * - repo : owner/repo (required)
 * - per_page: number, optional
 */
export const fetchIssues = async (req, res) => {
  const { repo, per_page = 100 } = req.query;
  if (!repo) return res.status(400).json({ error: "Missing repo query param. Example: repo=metabrainz/bookbrainz-site" });

  try {
    // Basic request - first page
    const url = `${GITHUB_API}/repos/${repo}/issues?state=all&per_page=${per_page}`;
    const response = await fetch(url, { headers: getHeaders() });
    const issues = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: issues.message || "GitHub API error" });
    }

    const analysis = analyzeIssues(issues);
    res.json({ count: issues.length, analysis, repo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};
