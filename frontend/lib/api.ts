import { getApiBaseUrl } from "./config";
import type { Event } from "../types/event";

const base = () => getApiBaseUrl();

function buildEventsUrl(params?: { city?: string; category?: string }) {
  const q = new URLSearchParams();
  if (params?.city) q.set("city", params.city);
  if (params?.category) q.set("category", params.category);
  return `${base()}/api/events${q.toString() ? `?${q}` : ""}`;
}

export async function fetchEvents(
  params?: { city?: string; category?: string },
  init?: RequestInit,
): Promise<Event[]> {
  const res = await fetch(buildEventsUrl(params), init);
  if (!res.ok) throw new Error(`Failed to load events: ${res.status}`);
  return res.json() as Promise<Event[]>;
}

export async function fetchEventBySlug(
  slug: string,
  init?: RequestInit,
): Promise<Event | null> {
  const res = await fetch(
    `${base()}/api/events/${encodeURIComponent(slug)}`,
    init,
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Failed to load event: ${res.status}`);
  return res.json() as Promise<Event>;
}

export async function fetchMoreInCity(
  slug: string,
  init?: RequestInit,
): Promise<Event[]> {
  const res = await fetch(
    `${base()}/api/events/${encodeURIComponent(slug)}/more-in-city`,
    init,
  );
  if (!res.ok) return [];
  return res.json() as Promise<Event[]>;
}
