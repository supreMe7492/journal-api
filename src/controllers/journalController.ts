import { Request, Response } from "express";
import {
  createJournal,
  selectJournal,
  selectJournals,
  updateJournal,
  deleteJournal,
} from "../db/query";

async function getJournals(req: Request, res: Response) {
  const userId = req.session.userId;
  if (!userId) {
    return res.status(404).json({ message: "user not found" });
  }
  const data = await selectJournals(userId);
  res.json({ sucess: true, data });
}

async function postJournal(req: Request, res: Response) {
  const userId = req.session.userId;
  const animeId = req.body.animeId;
  const contentData = req.body.contentData;
  if (!userId) {
    return res.status(404).json({ message: "user not found" });
  }
  if (!animeId) {
    return res.status(404).json({ message: "anime not found" });
  }
  const data = await createJournal(userId, animeId, contentData);
  res.json({ success: true, data });
}

async function getJournal(req: Request, res: Response) {
  const userId = req.session.userId;
  if (!userId) {
    return res.status(404).json({ message: "user not found" });
  }
  const animeId = Number(req.params.animeId);
  const data = await selectJournal(userId, animeId);
  res.json({ success: true, data });
}

export { getJournals, postJournal, getJournal };
