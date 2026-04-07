import type { Request, Response } from "express";

import { eventsService } from "../services/events.service.js";

function parseListQuery(req: Request): { city?: string; category?: string } {
  const city = typeof req.query.city === "string" ? req.query.city : undefined;
  const category =
    typeof req.query.category === "string" ? req.query.category : undefined;
  return { city, category };
}

export const eventsController = {
  async list(req: Request, res: Response): Promise<void> {
    const filters = parseListQuery(req);
    const events = await eventsService.list(filters);
    res.json(events);
  },

  async getBySlug(req: Request, res: Response): Promise<void> {
    const slug = String(req.params.slug ?? "");
    if (!slug) {
      res.status(400).json({ error: "Missing slug" });
      return;
    }
    const event = await eventsService.getBySlug(slug);
    if (!event) {
      res.status(404).json({ error: "Event not found" });
      return;
    }
    res.json(event);
  },

  async moreInCity(req: Request, res: Response): Promise<void> {
    const slug = String(req.params.slug ?? "");
    if (!slug) {
      res.status(400).json({ error: "Missing slug" });
      return;
    }
    const event = await eventsService.getBySlug(slug);
    if (!event) {
      res.status(404).json({ error: "Event not found" });
      return;
    }
    const more = await eventsService.listMoreInCity(event.city, event.slug);
    res.json(more);
  },
};
