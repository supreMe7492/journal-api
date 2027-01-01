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
  const content = req.body.content;
  if (!userId) {
    return res.status(404).json({ message: "user not found" });
  }
  if (!animeId) {
    return res.status(404).json({ message: "anime not found" });
  }
  const data = await createJournal(userId, animeId, content);
  res.json({ success: true, data });
}

async function getJournal(req: Request, res: Response) {
  const userId = req.session.userId;
  if (!userId) {
    return res.status(404).json({ message: "user not found" });
  }
  const animeId = Number(req.params.animeId);
  const data = await selectJournal(userId, animeId);
  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Journal not found",
    });
  }
  res.json({ success: true, data });
}

async function patchJournal(req: Request, res: Response) {
  const userId = req.session.userId;
  const animeId = Number(req.params.animeId);
  const content = req.body.content;
  if (!userId) {
    return res.status(404).json({ message: "user not found" });
  }

  const data = await updateJournal(userId, animeId, content);
  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Journal not found",
    });
  }
  res.json({ success: true, message: "updated successfully", data });
}

async function removeJournal(req: Request, res: Response) {
  const userId = req.session.userId;
  const animeId = Number(req.params.animeId);
  if (!userId) {
    return res.status(404).json({ message: "user not found" });
  }

  await deleteJournal(userId, animeId);
  res.json({ success: true, message: "deleted successfully" });
}
export { getJournals, postJournal, getJournal, patchJournal, removeJournal };
