import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import type { Event } from "../types/event.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, "../../data/events.json");

let cache: Event[] | null = null;

async function loadEvents(): Promise<Event[]> {
  if (cache) return cache;
  const raw = await readFile(DATA_PATH, "utf-8");
  const parsed = JSON.parse(raw) as Event[];
  cache = parsed;
  return parsed;
}

export interface ListFilters {
  city?: string;
  category?: string;
}

export const jsonEventsRepository = {
  async listAll(): Promise<Event[]> {
    return loadEvents();
  },

  async listFiltered(filters: ListFilters): Promise<Event[]> {
    const all = await loadEvents();
    return all.filter((e) => {
      if (filters.city && e.city !== filters.city) return false;
      if (filters.category && e.category !== filters.category) return false;
      return true;
    });
  },

  async findBySlug(slug: string): Promise<Event | undefined> {
    const all = await loadEvents();
    return all.find((e) => e.slug === slug);
  },
};
