import { Router } from "express";
import { getUserList } from "../controllers/userController";
import { requireAuth } from "../controllers/authController";
const user = Router();

user.get("/anilist", requireAuth, getUserList);

export default user;
