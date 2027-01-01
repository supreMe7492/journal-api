import { Router } from "express";
import { getSearchResults } from "../controllers/searchController";
const search = Router();

search.get("/anilist", getSearchResults);

export default search;
