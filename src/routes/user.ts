import { Router } from "express";
import { getUserList } from "../controllers/userController";

const user = Router();

user.get("/anilist", getUserList);

export default user;
