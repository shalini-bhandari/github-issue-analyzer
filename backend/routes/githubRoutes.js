import express from "express";
import { fetchIssues } from "../controllers/githubController.js";

const router = express.Router();
router.get("/issues", fetchIssues);

export default router;
