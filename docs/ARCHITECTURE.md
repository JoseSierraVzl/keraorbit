# Arquitectura · Cómo funciona por dentro

> Dónde va cada cosa y por qué. La IA no cambia de tecnología ni de estructura sin proponerlo antes.

## La foto
La landing de **KeraOrbit** (`keraorbit.com`) es una web bilingüe (`ES` / `EN`) construida con **Astro + Tailwind CSS** y desplegada en **Cloudflare Workers ($0/mes)**. Las páginas públicas se sirven prácticamente sin JavaScript innecesario (para cumplir Lighthouse ≥ 95 y SEO = 100), y un único flujo de API en el borde valida con **Cloudflare Turnstile**, guarda el respaldo en **Cloudflare D1** y envía el aviso por correo a `hola@keraorbit.com` vía **Resend**. Además, una ruta privada con token permite que tu automatización (Windmill / LeadEngine) lea los leads captados.

```text
Navegador (ES/EN) → Astro + Tailwind (Cloudflare Workers)
                      ├── POST /api/contact → Turnstile (anti-spam)
                      │                     → Cloudflare D1 (respaldo de leads)
                      │                     → Resend (aviso a hola@keraorbit.com)
                      └── GET /api/inbound-leads (Bearer Token) → Windmill / LeadEngine
```

## Tecnología elegida
| Pieza | Elegido | Por qué |
|---|---|---|
| Frontend | Astro + Tailwind CSS v4 (TypeScript) | HTML ultraligero, 0 JS innecesario, ideal para Lighthouse móvil ≥ 95 y SEO = 100 |
| API | Endpoints de servidor de Astro en Cloudflare Workers | Sin servidor separado, baja latencia global (LATAM, Europa, EE. UU.) y $0/mes |
| Base de datos | Cloudflare D1 (SQLite en el borde) | Respaldo gratuito ($0/mes) de los formularios y fuente consultable para Windmill |
| Login | Ninguno en v1 (solo Bearer Token en `/api/inbound-leads`) | Según `PRD.md`, la v1 no tiene área de clientes ni cuentas de usuario |
| Pagos | Ninguno en v1 | Según `PRD.md`, las ventas se cierran tras el diagnóstico |
| Correo | Resend (capa gratuita, 3.000/mes) | Entregabilidad rápida (< 30 s) hacia `hola@keraorbit.com` con dominio verificado |
| Anti-spam | Cloudflare Turnstile (gratis) | Bloquea bots en el formulario sin degradar la experiencia del visitante |
| Hosting | Cloudflare Workers + dominio `keraorbit.com` | Capa gratuita ($0/mes), SSL automático y CDN global |
| Animaciones | GSAP (`gsap` + `ScrollTrigger`) | Coreografía sutil de entrada y scroll con carga diferida, `gsap.context()` / `gsap.matchMedia()` y respeto a `prefers-reduced-motion` sin penalizar `LCP < 2.5 s` ni `Lighthouse ≥ 95` |

## Carpetas
```text
src/
├── pages/
│   ├── index.astro             landing en inglés (idioma por defecto)
│   ├── privacy.astro           política de privacidad (EN)
│   ├── terms.astro             términos de uso (EN)
│   ├── es/
│   │   ├── index.astro         landing en español
│   │   ├── privacidad.astro    política de privacidad (ES)
│   │   └── terminos.astro      términos de uso (ES)
│   └── api/
│       ├── contact.ts          POST: valida Turnstile, guarda en D1 y envía correo
│       └── inbound-leads.ts    GET: lectura privada con Bearer Token para Windmill
├── layouts/                    layout base (meta tags, fuentes, JSON-LD, favicons)
├── components/                 piezas de la interfaz (Hero, Servicios, Casos, Testimonios, FAQ, Form)
├── i18n/                       diccionarios EN y ES + utilidades de idioma
├── lib/                        validación de formularios, sanitización, lógica de negocio y `animations.ts` (GSAP)
├── services/                   wrappers externos (resend.ts, turnstile.ts, d1.ts)
└── types/                      tipos TypeScript compartidos
```

## Reglas de convivencia
- La interfaz (`.astro` / componentes) nunca habla directo con D1 ni con Resend: siempre pasa por `src/pages/api/*` y `src/services/*`.
- La lógica de validación y reglas de negocio vive en `src/lib/`, no dentro de los componentes visuales.
- Todo servicio externo (Resend, Turnstile, D1) se envuelve en su propio archivo dentro de `src/services/` antes de usarse.
- Las rutas públicas de la landing se mantienen prerenderizadas/estáticas; solo `/api/*` se ejecuta dinámicamente en Cloudflare Workers.
- Ningún secreto (API key de Resend, secreto de Turnstile, token de `/api/inbound-leads`) va en el código: siempre en variables/secretos de Cloudflare Workers.

## Así viaja un dato (ejemplo: enviar el formulario de diagnóstico)
1. El visitante rellena Nombre, Email, Web o Red Social y Servicio de interés (`Web/SEO`, `Automatizaciones`, `Redes · IA`) y completa la verificación silenciosa de Turnstile.
2. El navegador valida campos en cliente y deshabilita el botón (`"Enviando..."`) para evitar doble clic.
3. `POST /api/contact` valida de nuevo todos los campos en servidor (`src/lib/`) y verifica el token de Turnstile (`src/services/turnstile.ts`).
4. Se guarda el registro en **Cloudflare D1** (`src/services/d1.ts`) con idioma, origen y estado `email_status = 'pending'`.
5. Se envía el correo a **`hola@keraorbit.com`** vía **Resend** (`src/services/resend.ts`) y se actualiza `email_status = 'sent'` (o `'failed'` si falla).
6. El endpoint responde JSON y la pantalla muestra confirmación visual en verde (`#10B981`) sin recargar la página.

## Si algo se cae
- **Cloudflare D1:** si D1 no responde, el endpoint intenta igual enviar el correo por Resend y registra el error; si ambos fallan, el usuario ve un aviso claro en español/inglés con botón para reintentar y correo directo `hola@keraorbit.com` (sin borrar lo que escribió).
- **Resend (correo):** si Resend falla temporalmente, **el lead ya quedó guardado en D1** (`email_status = 'failed'`), el usuario recibe confirmación de recepción y Windmill/tú pueden recuperarlo desde D1 sin perder el contacto.
- **Turnstile:** si el reto anti-spam falla o caduca, se muestra un mensaje claro pidiendo reintentar sin perder los datos del formulario.

## Decisiones que no se tocan
- **Astro + Tailwind CSS v4 en Cloudflare Workers ($0/mes)**, 2026-12-23, porque garantiza presupuesto `$0/mes`, `Lighthouse ≥ 95` y `SEO = 100` exigidos en `PRD.md`.
- **Cloudflare D1 + Resend + Turnstile**, 2026-12-23, porque aseguran 100 % de fiabilidad en el formulario y permiten que Windmill / LeadEngine consulten los leads inbound.
- **Sin login de clientes ni pagos en v1**, 2026-12-23, coherente con «Qué NO hace (todavía)» de `PRD.md`.

## Dudas abiertas
- Ninguna por ahora: ruta raíz `/` en **inglés (`en`)** y `/es` en **español (`es`)**; dominio `keraorbit.com` verificado en Cloudflare (zona `f80fb78e8519650c54edc263e5500cb9`) con registros DNS de **Resend** ya configurados.
