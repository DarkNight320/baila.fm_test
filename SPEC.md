# 🎫 Mini-Proyecto Técnico — Baila.fm Marketplace

## Contexto

Baila.fm es un marketplace de descubrimiento y venta de entradas para eventos. Estamos construyendo una nueva plataforma con:

- **Next.js** (frontend) → consume datos vía API
- **Express** (backend marketplace) → independiente, sirve los datos
- **Cosmos DB** en producción, pero para este ejercicio usaremos **un JSON como fuente de datos**

El backend del marketplace es **independiente del ticketing core**. Aunque este ejercicio solo requiere un endpoint, queremos que lo trates como el punto de partida de un proyecto real: estructura de carpetas, convenciones, configuración.

⏱️ **Tiempo máximo: 30 minutos.** No esperamos que esté completo — queremos ver cómo priorizas y hasta dónde llegas en ese tiempo.

---

## Requisitos

### Backend (Express)

- Proyecto Express con TypeScript
- Te proporcionamos el archivo `events.json` (adjunto) con 20 eventos de prueba. Colócalo en una carpeta `/data` del proyecto Express
- **Un endpoint** `GET /api/events` que:
  - Devuelva el listado de eventos desde el JSON
  - Soporte filtros por query params: `city`, `category`
- El proyecto debe estar estructurado como si fuera el inicio de un backend real, con la arquitectura escogida, aunque sea un overengineering.

### Frontend (Next.js)

- Proyecto Next.js (ultima versión estable) con App Router y TypeScript
- **Página `/events`** con:
  - Listado de eventos consumidos desde la API de Express
  - Filtros dinámicos por `category` y `city` — sin recarga de página
  - Filtros activos visibles y deseleccionables
  - Eventos destacados (`isFeatured`) con tratamiento visual diferenciado
- **Página `/events/[slug]`** con:
  - Datos del evento consumidos desde Express
  - Decisión consciente de estrategia de renderizado (SSR/SSG/ISR)
  - Breadcrumb con enlace a la ciudad y la categoría
  - Bloque "Más eventos en [ciudad]"
- **Tailwind CSS** para estilos. Puedes usar `shadcn/ui` si quieres.

---

## 🤖 Importante: genera el proyecto con ayuda de IA

Queremos que uses herramientas de IA (Cursor, Copilot, Claude, ChatGPT, agentes, lo que uses habitualmente) para generar el proyecto. No es trampa — es un requisito.

Nos interesa entender:

- **Qué herramientas usaste** y para qué parte
- **Cómo prompteaste**: qué instrucciones diste, cómo iteraste
- **Qué revisaste y qué cambiaste** del output generado
- **Dónde la IA te ahorró tiempo** y dónde te hizo perderlo

En la reunión te pediremos que nos expliques tu proceso. Si quieres, incluye un archivo `AI_LOG.md` en el repo con notas de cómo lo generaste (opcional pero valorado).

---

## Lo que valoramos

| Aspecto | Qué miramos |
|---|---|
| **Arquitectura backend** | Estructura del proyecto Express como inicio de algo real, no como script rápido |
| **Separación frontend/backend** | Dos proyectos claros, comunicación limpia vía API |
| **TypeScript** | Tipado correcto, interfaces compartidas o coherentes entre front y back |
| **Workflow con IA** | Cómo usas herramientas de IA, qué delegas y qué controlas tú |
| **UX básica** | Filtros funcionales, loading states, estados vacíos |
| **SEO awareness** | Metadata, semantic HTML, decisión de renderizado justificada |

## Lo que NO valoramos

- Diseño visual perfecto (no es una prueba de diseño)
- Que esté 100% terminado (preferimos buen código parcial que código malo completo)
- Tests (si los añades genial, pero no esperamos que te dé tiempo)

---

## Cómo entregar

- Repositorio en GitHub (público o invitar a p-saucedo y marccoll)
- README con:
  - Instrucciones para arrancar **ambos proyectos** (backend + frontend)
  - Decisiones técnicas que tomaste y por qué
  - Qué herramientas de IA usaste y cómo
  - Qué harías diferente con más tiempo

## Durante la reunión (1h)

- **~15 min** → Revisamos tu código juntos
- **~45 min** → Conversación sobre decisiones de arquitectura, cómo escalaría el proyecto, y cómo afrontarías los retos del marketplace real

---

*No esperamos perfección. Esperamos ver cómo piensas, cómo priorizas y cómo trabajas con las herramientas que tienes.*
