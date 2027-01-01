import { Router } from "express";
import {
  getJournals,
  postJournal,
  getJournal,
  patchJournal,
  removeJournal,
} from "../controllers/journalController";
import { requireAuth } from "../controllers/authController";
const journal = Router();
journal.get("/", requireAuth, getJournals);
journal.post("/", requireAuth, postJournal);
journal.get("/:animeId", requireAuth, getJournal);
journal.patch("/:animeId", requireAuth, patchJournal);
journal.delete("/:animeId", requireAuth, removeJournal);
export default journal;
