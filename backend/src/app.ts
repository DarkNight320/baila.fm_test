import cors from "cors";
import express from "express";

import { errorHandler } from "./middleware/error-handler.js";
import { eventsRouter } from "./routes/events.routes.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN?.split(",") ?? ["http://localhost:3000"],
      credentials: true,
    }),
  );
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api/events", eventsRouter);

  app.use(errorHandler);

  return app;
}
