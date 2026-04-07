import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EventCard } from "@/components/EventCard";
import {
  fetchEventBySlug,
  fetchEvents,
  fetchMoreInCity,
} from "@/lib/api";

type Props = { params: Promise<{ slug: string }> };

/** ISR: datos de evento pueden actualizarse; revalidamos cada 5 minutos. */
export const revalidate = 300;

export async function generateStaticParams() {
  try {
    const events = await fetchEvents(undefined, {
      next: { revalidate: 3600 },
    });
    return events.map((e) => ({ slug: e.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await fetchEventBySlug(slug, { next: { revalidate: 300 } });
  if (!event) {
    return { title: "Evento no encontrado | Baila.fm" };
  }
  return {
    title: `${event.title} | Baila.fm`,
    description: `${event.title} en ${event.venue}, ${event.city}. ${event.category}.`,
    openGraph: {
      title: event.title,
      description: `${event.venue} · ${event.city}`,
      images: [{ url: event.imageUrl }],
    },
  };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await fetchEventBySlug(slug, { next: { revalidate: 300 } });
  if (!event) notFound();

  const more = await fetchMoreInCity(slug, { next: { revalidate: 300 } });

  const cityHref = `/events?city=${encodeURIComponent(event.city)}`;
  const categoryHref = `/events?category=${encodeURIComponent(event.category)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.date,
    location: {
      "@type": "Place",
      name: event.venue,
      address: { "@type": "PostalAddress", addressLocality: event.city },
    },
    image: event.imageUrl,
    offers: {
      "@type": "Offer",
      price: event.price,
      priceCurrency: "EUR",
    },
  };

  return (
    <article className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Migas de pan" className="mb-8 text-sm text-zinc-600 dark:text-zinc-400">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/events" className="hover:underline">
              Eventos
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={cityHref} className="hover:underline">
              {event.city}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={categoryHref} className="hover:underline">
              {event.category}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-zinc-900 dark:text-zinc-200">
            {event.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <div
            className={`relative aspect-[2/1] w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800 ${
              event.isFeatured
                ? "ring-2 ring-amber-400/60 dark:ring-amber-500/50"
                : ""
            }`}
          >
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            {event.isFeatured && (
              <span className="absolute left-4 top-4 rounded-full bg-amber-500 px-3 py-1 text-sm font-semibold text-amber-950">
                Destacado
              </span>
            )}
          </div>

          <header className="mt-8">
            <p className="text-sm font-medium uppercase tracking-wide text-amber-700 dark:text-amber-400">
              {event.category}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {event.title}
            </h1>
            <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
              <time dateTime={event.date}>
                {new Date(event.date).toLocaleString("es-ES", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </time>
            </p>
          </header>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Lugar
              </dt>
              <dd className="text-zinc-900 dark:text-zinc-100">{event.venue}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Ciudad
              </dt>
              <dd>
                <Link
                  href={cityHref}
                  className="font-medium text-amber-800 underline hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300"
                >
                  {event.city}
                </Link>
              </dd>
            </div>
            {event.artistName ? (
              <div>
                <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Artista
                </dt>
                <dd className="text-zinc-900 dark:text-zinc-100">
                  {event.artistName}
                </dd>
              </div>
            ) : null}
            <div>
              <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Precio desde
              </dt>
              <dd className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                {event.price.toFixed(2)} €
              </dd>
            </div>
          </dl>
        </div>

        <aside className="lg:pt-0">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Más eventos en {event.city}
          </h2>
          {more.length === 0 ? (
            <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
              No hay más eventos en esta ciudad en el catálogo.
            </p>
          ) : (
            <ul className="mt-4 flex flex-col gap-4">
              {more.map((e) => (
                <li key={e.id}>
                  <EventCard event={e} />
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </article>
  );
}
