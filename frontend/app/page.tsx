import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-2xl flex-1 flex-col justify-center px-4 py-24">
      <p className="text-sm font-medium uppercase tracking-wide text-amber-700 dark:text-amber-400">
        Baila.fm Marketplace
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Descubre y compra entradas para eventos
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
        Explora conciertos, teatro, deportes y humor. Datos servidos por el API
        Express del marketplace.
      </p>
      <p className="mt-8">
        <Link
          href="/events"
          className="inline-flex rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
        >
          Ver eventos
        </Link>
      </p>
    </main>
  );
}
