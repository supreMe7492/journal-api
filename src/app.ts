import express from "express";
import { errorHandler } from "./middlewares/errorHandler";
import { sessionMiddleware } from "./middlewares/session.js";
const app = express();

app.use(express.json());
app.use(sessionMiddleware);

import auth from "./routes/auth";
import user from "./routes/user";
import search from "./routes/search";
import journal from "./routes/journal";
app.use("/auth", auth);
app.use("/user", user);
app.use("/search", search);
app.use("/journal", journal);
app.use(errorHandler);

export default app;
