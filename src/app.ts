import express from "express";
import { errorHandler } from "./middlewares/errorHandler";
import { sessionMiddleware } from "./middlewares/session.js";
const app = express();

app.use(express.json());
app.use(sessionMiddleware);

app.get("/", async (req, res) => {
  throw new Error(" global error handler");
});
// Global error handler (should be after routes)
app.use(errorHandler);

export default app;
