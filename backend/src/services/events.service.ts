import { jsonEventsRepository, type ListFilters } from "../repositories/json-events.repository.js";
import type { Event } from "../types/event.js";

export const eventsService = {
  async list(filters: ListFilters): Promise<Event[]> {
    const hasFilter = Boolean(filters.city || filters.category);
    if (!hasFilter) {
      return jsonEventsRepository.listAll();
    }
    return jsonEventsRepository.listFiltered(filters);
  },

  async getBySlug(slug: string): Promise<Event | null> {
    const event = await jsonEventsRepository.findBySlug(slug);
    return event ?? null;
  },

  async listMoreInCity(city: string, excludeSlug: string, limit = 6): Promise<Event[]> {
    const all = await jsonEventsRepository.listAll();
    return all
      .filter((e) => e.city === city && e.slug !== excludeSlug)
      .slice(0, limit);
  },
};
