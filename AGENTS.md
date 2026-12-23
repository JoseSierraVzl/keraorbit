# AGENTS.md · Cómo trabaja la IA en KeraOrbit

> Va en la raíz del proyecto (`/home/jasm/Documents/Keraorbit/AGENTS.md`). `CLAUDE.md` incluye `@AGENTS.md` para que cualquier agente lea exactamente las mismas reglas.

---

## El proyecto
**KeraOrbit (`keraorbit.com`)**: landing page bilingüe (`EN` por defecto en `/`, `ES` en `/es`) orientada a máxima conversión y confianza para captar leads de **Web/SEO**, **Automatizaciones** y **Redes Sociales · IA Marketing** en EE. UU., Europa y LATAM, con formulario protegido por Turnstile, respaldo en Cloudflare D1, aviso vía Resend a `hola@keraorbit.com` y sincronización privada para Windmill / LeadEngine. Presupuesto operativo: **`$0/mes`**.

---

## Antes de tocar nada
Lee los documentos relevantes en `/docs`:
- `docs/PRD.md` — alcance v1, metas (lanzamiento 24 de diciembre de 2026, Lighthouse mobile ≥ 95, SEO = 100) y qué NO entra en v1.
- `docs/DESIGN_SYSTEM.md` — paleta obsidiana (`#06060A`), acento orbital (`#E2B778`), tipografía (`Plus Jakarta Sans` 500/600 + `Inter` 400/500), controles `h-[52px]` y reglas anti-slop. Logotipo oficial `Eclipse Kera` exportado en `brand/exports/`.
- `docs/ARCHITECTURE.md` — Astro + Tailwind CSS v4 (TypeScript) en Cloudflare Workers + D1 + Turnstile + Resend, y estructura de carpetas.
- `docs/DATABASE.md` — tabla única `inbound_leads` en SQLite/D1 con *soft delete* (`deleted_at`) y 3 índices.
- `docs/SECURITY.md` — fronteras de confianza (`POST /api/contact`, `GET /api/inbound-leads`), cabeceras HTTP, retención 12 meses y páginas legales (`contact@keraorbit.com`, Venezuela).
- `docs/CODE_STYLE.md` — TypeScript estricto, Prettier + ESLint + `astro check`, código en inglés y copy en `src/i18n/{en,es}.ts`.
- `docs/TESTING.md` — Vitest, Playwright y Lighthouse.

Si una petición choca con cualquiera de estos documentos, avisa antes de continuar.

---

## Skills de referencia del proyecto
- **UI, animaciones y pulido visual:** `unslop`, `frontend-design`, `ui-ux-pro-max`, `modern-web-guidance`, `gsap-skills` (`gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-performance`).
- **Cloudflare y anti-spam:** `frameworks-on-cloudflare`, `workers-best-practices`, `turnstile-spin`, `web-perf`.
- **Seguridad:** `security-audit` (modo *Diff Review* obligatorio antes de cada despliegue con cambios en API, cabeceras o dependencias).

---

## Cómo trabajas
1. **Plan primero:** si la tarea no es trivial, presenta un plan corto (archivos a tocar, cambios en D1/API y pruebas a añadir) y espera confirmación.
2. **Cambios pequeños, de uno en uno:** sin refactorizar cosas fuera de alcance.
3. **Reutiliza antes de crear:** comprueba `src/components/`, `src/lib/` y `src/services/` antes de duplicar lógica o UI.
4. **Verifica antes de cerrar:** ejecuta pruebas, linter, tipos y build; si algo falla, corrígelo antes de dar la tarea por terminada.
5. **Reporta con transparencia:** explica qué cambió, qué se probó (con resultados reales) y qué queda pendiente.
6. **Documentación viva:** si un cambio aprobado altera algo definido en `/docs`, actualiza el documento correspondiente en el mismo paso.

---

## Nunca
- Inventar requisitos, testimonios, casos de éxito o datos legales: si falta algo, preguntar o dejar el bloque listo sin datos falsos.
- Añadir dependencias en `package.json` sin preguntar primero.
- Tocar archivos ajenos a la tarea actual.
- Escribir secretos (`.dev.vars`, API keys, tokens) en el código o en logs.
- Concatenar variables en consultas SQL de D1 o inyectar texto sin escapar en correos de Resend.
- Borrar datos de producción o migraciones ya aplicadas sin permiso explícito.

---

## Órdenes del proyecto
- **Arrancar en local:** `npm run dev`
- **Pruebas unitarias e integración:** `npm test`
- **Pruebas E2E:** `npm run test:e2e`
- **Linter:** `npm run lint`
- **Tipos:** `npm run typecheck`
- **Compilar:** `npm run build`
