# Baila.fm Marketplace (local)

Monorepo con **API Express** (`backend/`) y **frontend Next.js** (`frontend/`). El brief original del ejercicio está en [SPEC.md](./SPEC.md).

## Requisitos

- Node.js 20+

## Arranque rápido

### 1. Backend (API)

```bash
cd backend
npm install
npm run dev
```

Por defecto escucha en **http://localhost:4000**.

- `GET /api/events` — listado; query opcionales: `city`, `category`
- `GET /health` — comprobación rápida
- `GET /api/events/:slug` — detalle por slug (necesario para la página de detalle)
- `GET /api/events/:slug/more-in-city` — más eventos en la misma ciudad (sidebar)

Los datos están en `backend/data/events.json` (copia del `events.json` de la raíz).

### 2. Frontend (Next.js)

En otra terminal:

```bash
cd frontend
npm install
# Windows PowerShell: Copy-Item .env.local.example .env.local
cp .env.local.example .env.local
npm run dev
```

Abre **http://localhost:3000**. Opcional: en `.env.local` define `NEXT_PUBLIC_API_URL` si el API no está en `http://localhost:4000`.

## Decisiones técnicas

| Tema | Decisión |
|------|----------|
| **Backend** | Capas: rutas → controladores → servicio → repositorio JSON. CORS limitado al origen del front en desarrollo. |
| **Filtros en `/events`** | Componente cliente: `useSearchParams` + `router.replace` para actualizar la URL sin recarga completa; peticiones al API con `city` y `category`. |
| **Detalle `/events/[slug]`** | **ISR** (`revalidate = 300`): contenido cacheable con revalidación periódica; `generateStaticParams` obtiene slugs desde el API en build (si el API no está disponible, las rutas se generan bajo demanda). |
| **SEO** | `generateMetadata`, JSON-LD `Event` en la ficha, HTML semántico (`nav` de migas, `article`, `time`). |
| **Tipos** | `Event` alineado entre `backend/src/types` y `frontend/types`. |

## Herramientas de IA (uso en este repo)

- **Cursor / agente**: lectura del [SPEC.md](./SPEC.md), generación de la estructura Express/Next, páginas `/events` y `/events/[slug]`, componentes y README.
- **Iteración**: ajuste de tipos de Express 5 (`req.params`), compilación `tsc`, y `fetch` compartido cliente/servidor sin opciones solo de servidor en el cliente.

Detalles opcionales en [AI_LOG.md](./AI_LOG.md).

## Con más tiempo

- Tests (API: supertest; frontend: Playwright o RTL).
- Paquete `@baila/shared-types` o OpenAPI para tipos y contrato únicos.
- Paginación y ordenación en `GET /api/events`.
- Manejo de errores y telemetría en el API.

## Licencia

Proyecto de ejemplo para el ejercicio técnico Baila.fm.
