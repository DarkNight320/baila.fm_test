import type { Metadata } from "next";
import { Suspense } from "react";

import { EventsExplorer } from "./EventsExplorer";

export const metadata: Metadata = {
  title: "Eventos | Baila.fm Marketplace",
  description:
    "Listado de eventos con filtros por ciudad y categoría. Marketplace Baila.fm.",
};

function EventsFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm text-zinc-500 dark:text-zinc-400" role="status">
        Cargando…
      </p>
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={<EventsFallback />}>
      <EventsExplorer />
    </Suspense>
  );
}
