# Estilo de código · Cómo se escribe (KeraOrbit)

> Que todo parezca escrito por la misma persona, aunque lo escriba la IA.

---

## Lenguaje y herramientas
- **Lenguaje:** TypeScript en modo estricto (`strict: true`, `noUncheckedIndexedAccess: true`). Prohibido `any` (usar `unknown` + narrowing o esquemas Zod).
- **Verificación de tipos:** `astro check` obligatorio antes de cualquier despliegue.
- **Formato:** Prettier con `prettier-plugin-astro` y `prettier-plugin-tailwindcss` (ordena clases Tailwind automáticamente).
- **Linter:** ESLint con `eslint-plugin-astro` y reglas recomendadas de TypeScript.
- **Idioma:** código, nombres de archivos, commits y comentarios técnicos en **inglés**. Todo texto visible al usuario vive en diccionarios bilingües (`src/i18n/en.ts` y `src/i18n/es.ts`); nunca se hardcodea copy en componentes `.astro`.

---

## Nombres

| Qué | Convención | Ejemplo |
|---|---|---|
| Componentes Astro | `PascalCase.astro` | `ServiceCard.astro`, `ContactForm.astro` |
| Layouts Astro | `PascalCase.astro` | `BaseLayout.astro` |
| Utilidades, librerías y validadores | `kebab-case.ts` | `verify-turnstile.ts`, `contact-schema.ts` |
| Diccionarios i18n | `kebab-case.ts` (código ISO) | `src/i18n/en.ts`, `src/i18n/es.ts` |
| Funciones y variables | `camelCase` | `escapeHtml`, `parseContactPayload` |
| Tipos e interfaces | `PascalCase` | `InboundLead`, `ContactResponse` |
| Constantes globales | `UPPER_SNAKE_CASE` | `MAX_PAYLOAD_BYTES`, `TURNSTILE_VERIFY_URL` |
| Base de datos (tablas y columnas) | `snake_case` | `inbound_leads`, `service_interest`, `created_at` |
| Rutas web y de la API | `kebab-case` | `/api/contact`, `/api/inbound-leads`, `/es/privacidad` |

---

## Reglas
- **Reutilizar primero:** antes de crear un componente o helper, comprobar si ya existe en `src/components/` o `src/lib/`.
- **Funciones cortas y enfocadas:** una función hace una sola cosa; si un endpoint o helper supera ~40–50 líneas, separar la validación, el acceso a D1 y el envío a Resend en módulos claros (`src/lib/`).
- **Sin abstracciones especulativas:** nada de fábricas, patrones genéricos ni capas "por si acaso"; construir exactamente lo que pide `PRD.md` y `ARCHITECTURE.md`.
- **Cero JS innecesario en cliente (Astro):** renderizar todo en HTML estático por defecto; solo añadir `<script>` mínimo e indispensable en el formulario de contacto (estado de envío, Turnstile y mensajes de error/éxito) y selector de idioma/FAQ nativo (`<details>`).
- **Fidelidad al Design System:** usar siempre los tokens semánticos definidos en `DESIGN_SYSTEM.md` (sin colores hex sueltos repetidos por el código, sin pesos tipográficos 700–900, controles de formulario `h-[52px]`, y sin efectos "AI slop" prohibidos).
- **Manejo de errores:**
  - En los endpoints (`src/pages/api/**`): bloque `try/catch` explícito que devuelve JSON consistente `{ ok: false, error: string }` con código HTTP correcto (`400`, `401`, `415`, `429`, `500`) y mensaje claro para el usuario, **sin** exponer detalles internos ni stack traces.
  - En logs de servidor: solo código de error y contexto no sensible (nunca PII, tokens ni payloads completos).
- **Comentarios:** explicar el *porqué* (decisiones no obvias o restricciones de Cloudflare/Turnstile), nunca el *qué*.
- **Commits:** formato corto estilo Conventional Commits en inglés (`feat:`, `fix:`, `docs:`, `chore:`, `style:`).

---

## Nunca
- Añadir dependencias nuevas en `package.json` sin aprobación previa.
- Copiar y pegar lógica de validación, sanitización o consultas D1: extraerla a `src/lib/`.
- Modificar archivos ajenos a la tarea actual.
- Usar `any`, `@ts-ignore` o desactivar reglas de ESLint sin justificación explícita.
- Dejar código muerto, comentarios obsoletos o `console.log` olvidados en producción.
- Concatenar variables en consultas SQL (D1) o inyectar texto del usuario sin escapar en plantillas HTML de correo (Resend).

---

## Dudas abiertas
- Ninguna por ahora.
