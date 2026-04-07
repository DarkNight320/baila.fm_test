import Image from "next/image";
import Link from "next/link";

import type { Event } from "@/types/event";

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const featured = event.isFeatured;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md dark:bg-zinc-900 ${
        featured
          ? "border-amber-400/80 ring-2 ring-amber-400/30 dark:border-amber-500/60 dark:ring-amber-500/25"
          : "border-zinc-200 dark:border-zinc-800"
      }`}
    >
      <Link href={`/events/${event.slug}`} className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <Image
          src={event.imageUrl}
          alt={event.title}
          fill
          className="object-cover transition duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {featured && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-semibold text-amber-950 shadow-sm">
            Destacado
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <time dateTime={event.date}>
            {new Date(event.date).toLocaleDateString("es-ES", {
              weekday: "short",
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </time>
          <span aria-hidden>·</span>
          <span>{event.city}</span>
        </div>
        <h2 className="text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
          <Link
            href={`/events/${event.slug}`}
            className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded-sm"
          >
            {event.title}
          </Link>
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {event.venue}
          {event.artistName ? ` · ${event.artistName}` : null}
        </p>
        <p className="mt-auto pt-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Desde {event.price.toFixed(2)} €
        </p>
      </div>
    </article>
  );
}
