import Link from "next/link";

export default function EventNotFound() {
  return (
    <main className="mx-auto max-w-lg flex-1 px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Evento no encontrado
      </h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        Ese evento no existe o el enlace no es válido.
      </p>
      <p className="mt-8">
        <Link
          href="/events"
          className="font-medium text-amber-800 underline hover:text-amber-900 dark:text-amber-400"
        >
          Volver al listado
        </Link>
      </p>
    </main>
  );
}
