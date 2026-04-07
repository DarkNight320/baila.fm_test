import { Router } from "express";

import { eventsController } from "../controllers/events.controller.js";

export const eventsRouter = Router();

eventsRouter.get("/", (req, res, next) => {
  void eventsController.list(req, res).catch(next);
});

eventsRouter.get("/:slug/more-in-city", (req, res, next) => {
  void eventsController.moreInCity(req, res).catch(next);
});

eventsRouter.get("/:slug", (req, res, next) => {
  void eventsController.getBySlug(req, res).catch(next);
});
