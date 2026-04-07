# Notas de generación con IA

## Herramientas

- **Cursor** (agente con acceso al repo): implementación principal del backend Express, frontend Next.js, y documentación.

## Prompt / instrucciones efectivas

- Pedir explícitamente seguir [SPEC.md](./SPEC.md): dos carpetas, endpoint con filtros, páginas `/events` y `/events/[slug]`, Tailwind, sin recarga de página en filtros.
- Pedir estructura de backend “real” (repositorio, servicio, controladores).

## Qué se revisó a mano

- **TypeScript**: tipos de `req.params` en Express 5.
- **Build**: `npm run build` en backend y frontend hasta pasar.
- **Rutas Express**: orden de `/:slug/more-in-city` antes de `/:slug`.

## Dónde ayudó / dónde costó

- **Ayudó**: esqueleto de carpetas, componentes de UI, texto del README y coherencia de tipos `Event`.
- **Costó**: ajustes menores de compilación y rutas; el warning de Turbopack por lockfiles en un directorio padre es del entorno local.
