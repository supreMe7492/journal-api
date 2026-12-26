import { checkAuth, getCode, getToken } from "../controllers/authController";
import { Router } from "express";
const auth = Router();

auth.get("/anilist", checkAuth, getCode);
auth.get("/anilist/token", getToken);
export default auth;
