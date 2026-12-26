import express from "express";
import { errorHandler } from "./middlewares/errorHandler";
import { sessionMiddleware } from "./middlewares/session.js";
const app = express();

app.use(express.json());
app.use(sessionMiddleware);

import auth from "./routes/auth";
app.use("/auth", auth);
app.use(errorHandler);

export default app;
