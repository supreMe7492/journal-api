import { Router } from "express";
import { getJournals, postJournal } from "../controllers/journalController";
import { requireAuth } from "../controllers/authController";
const journal = Router();
journal.get("/", requireAuth, getJournals);
journal.post("/", requireAuth, postJournal);

export default journal;
