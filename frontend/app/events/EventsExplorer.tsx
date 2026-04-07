"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { EventCard } from "@/components/EventCard";
import { fetchEvents } from "@/lib/api";
import type { Event } from "@/types/event";

function uniqueSorted(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b, "es"));
}

export function EventsExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const city = searchParams.get("city") ?? "";
  const category = searchParams.get("category") ?? "";

  const [events, setEvents] = useState<Event[]>([]);
  const [catalog, setCatalog] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchEvents()
      .then((data) => {
        if (!cancelled) setCatalog(data);
      })
      .catch(() => {
        if (!cancelled) setCatalog([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchEvents({
          city: city || undefined,
          category: category || undefined,
        });
        if (!cancelled) setEvents(data);
      } catch {
        if (!cancelled) {
          setError(
            "No se pudieron cargar los eventos. ¿Está el API en marcha?",
          );
          setEvents([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [city, category]);

  const cities = useMemo(
    () => uniqueSorted(catalog.map((e) => e.city)),
    [catalog],
  );
  const categories = useMemo(
    () => uniqueSorted(catalog.map((e) => e.category)),
    [catalog],
  );

  const setFilter = useCallback(
    (key: "city" | "category", value: string) => {
      const next = new URLSearchParams(searchParams.toString());
      if (value) next.set(key, value);
      else next.delete(key);
      const qs = next.toString();
      router.replace(qs ? `/events?${qs}` : "/events", { scroll: false });
    },
    [router, searchParams],
  );

  const clearFilter = useCallback(
    (key: "city" | "category") => {
      setFilter(key, "");
    },
    [setFilter],
  );

  const clearAll = useCallback(() => {
    router.replace("/events", { scroll: false });
  }, [router]);

  const hasActiveFilters = Boolean(city || category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Eventos
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Descubre conciertos, teatro, humor y más. Filtra por ciudad y categoría
          sin recargar la página.
        </p>
      </header>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
        <label className="flex min-w-[180px] flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Ciudad
          <select
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
            value={city}
            onChange={(e) => setFilter("city", e.target.value)}
            aria-label="Filtrar por ciudad"
          >
            <option value="">Todas</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-[180px] flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Categoría
          <select
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
            value={category}
            onChange={(e) => setFilter("category", e.target.value)}
            aria-label="Filtrar por categoría"
          >
            <option value="">Todas</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      {hasActiveFilters && (
        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          aria-label="Filtros activos"
        >
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            Filtros:
          </span>
          {city ? (
            <button
              type="button"
              onClick={() => clearFilter("city")}
              className="inline-flex items-center gap-1 rounded-full bg-zinc-200 px-3 py-1 text-sm font-medium text-zinc-800 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              Ciudad: {city}
              <span aria-hidden>×</span>
            </button>
          ) : null}
          {category ? (
            <button
              type="button"
              onClick={() => clearFilter("category")}
              className="inline-flex items-center gap-1 rounded-full bg-zinc-200 px-3 py-1 text-sm font-medium text-zinc-800 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              Categoría: {category}
              <span aria-hidden>×</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={clearAll}
            className="text-sm font-medium text-amber-700 underline hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300"
          >
            Quitar todos
          </button>
        </div>
      )}

      {loading && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400" role="status">
          Cargando eventos…
        </p>
      )}

      {error && !loading && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {error}
        </p>
      )}

      {!loading && !error && events.length === 0 && (
        <p className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-8 text-center text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400">
          No hay eventos con estos filtros. Prueba a quitar un filtro o elige
          otra combinación.
        </p>
      )}

      {!loading && !error && events.length > 0 && (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <li key={event.id}>
              <EventCard event={event} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
