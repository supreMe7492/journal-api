import { Router } from "express";
import {
  getJournals,
  postJournal,
  getJournal,
} from "../controllers/journalController";
import { requireAuth } from "../controllers/authController";
const journal = Router();
journal.get("/", requireAuth, getJournals);
journal.post("/", requireAuth, postJournal);
journal.get("/:animeId", requireAuth, getJournal);
export default journal;
