# Pruebas · Cómo sabemos que funciona (KeraOrbit)

> Que compile y que la página cargue no significa que funcione. Una tarea está hecha cuando cumple este documento.

---

## Lo que no puede fallar nunca
1. **Captación completa de lead (EN y ES):** un visitante entra a `/` o `/es`, completa el formulario de diagnóstico de 4 campos (nombre, email, web/red social, servicio), supera Turnstile y recibe confirmación visual inmediata; el lead se guarda en **Cloudflare D1** y el correo llega a `hola@keraorbit.com` vía **Resend** en menos de 30 s.
2. **Resiliencia ante fallo de correo:** si Resend falla o tarda, el lead **igual queda respaldado en D1** con `email_status = 'failed'` (nunca se pierde un prospecto) y el usuario recibe un mensaje claro.
3. **Protección anti-bot y acceso privado:** `POST /api/contact` rechaza peticiones sin token Turnstile válido o con datos malformados sin tocar D1; `GET /api/inbound-leads` devuelve `401` sin `Authorization: Bearer` válido y entrega solo leads no borrados cuando el token coincide.
4. **Experiencia mobile-first, bilingüe y legal:** `/`, `/es`, `/privacy`, `/terms`, `/es/privacidad` y `/es/terminos` renderizan sin overflow horizontal en `390 px`, con selector de idioma funcional, controles `h-[52px]` y métricas **Lighthouse mobile ≥ 95 / SEO = 100**.

---

## Qué se prueba y con qué

| Tipo | Qué | Herramienta |
|---|---|---|
| **Unitarias** | Validación Zod del formulario, escape HTML/cabeceras para Resend, comparación en tiempo constante del Bearer Token y paridad de claves entre `src/i18n/en.ts` y `src/i18n/es.ts` | **Vitest** |
| **Integración** | Endpoints `POST /api/contact` (éxito, Turnstile inválido, payload inválido, fallo de Resend) y `GET /api/inbound-leads` (`401`, listado filtrado por `synced_at IS NULL`, marcado de sincronización) contra D1 local | **Vitest** + mocks de Turnstile/Resend y D1 local (`wrangler`) |
| **De punta a punta (E2E)** | Carga de `/` y `/es` en mobile (`390×844`) y desktop (`1440×900`), cambio de idioma, apertura de FAQ, envío de formulario con clave test oficial de Turnstile (`1x00000000000000000000AA`) y rutas legales | **Playwright** |
| **Rendimiento, A11y y SEO** | Core Web Vitals (`LCP < 2.5 s`, `CLS < 0.1`, `INP < 200 ms`), Performance mobile ≥ 95, Accessibility ≥ 95 y SEO = 100 | **Lighthouse** (CLI / Chrome DevTools) |

---

## Órdenes
- **Pruebas unitarias e integración:** `npm test` (`vitest run`)
- **Pruebas E2E:** `npm run test:e2e` (`playwright test`)
- **Linter:** `npm run lint` (`eslint .`)
- **Tipos:** `npm run typecheck` (`astro check`)
- **Compilar:** `npm run build` (`astro build`)

---

## Prueba a mano de cada recorrido crítico

### 1. Envío de formulario desde móvil (EN y ES)
- **Recorrido:** Diagnóstico gratuito en `/` y `/es`
- **Pasos:**
  1. Abrir `/` en viewport móvil (`390 px`), verificar que no haya scroll horizontal y que el CTA principal sea visible *above the fold*.
  2. Cambiar a `/es`, llenar los 4 campos obligatorios del formulario, completar Turnstile y pulsar enviar.
  3. Verificar respuesta en pantalla, registro nuevo en D1 (`wrangler d1 execute ...`) y llegada del correo a `hola@keraorbit.com`.
- **Tiene que pasar:** estado de carga claro en el botón, mensaje de confirmación sin recargar la página, fila creada en `inbound_leads` con `locale = 'es'` y `email_status = 'sent'`, y correo recibido en `< 30 s` con datos correctamente escapados.

### 2. Sincronización privada para Windmill / LeadEngine
- **Recorrido:** Consulta de leads desde automatización
- **Pasos:**
  1. Llamar a `GET /api/inbound-leads` sin cabecera `Authorization` y luego con un token incorrecto.
  2. Llamar a `GET /api/inbound-leads?unsynced=true` con el `INBOUND_SYNC_TOKEN` válido.
- **Tiene que pasar:** `401 Unauthorized` en los dos primeros intentos; `200 OK` con JSON de leads no sincronizados y no borrados (`deleted_at IS NULL`) en el tercero.

### 3. Rutas legales, cabeceras de seguridad y SEO
- **Recorrido:** Confianza y cumplimiento pre-publicación
- **Pasos:**
  1. Navegar desde el footer a `/privacy`, `/terms`, `/es/privacidad` y `/es/terminos` y comprobar que muestran marca **KeraOrbit**, operación desde **Venezuela** y correo `contact@keraorbit.com`.
  2. Inspeccionar cabeceras HTTP de respuesta y ejecutar Lighthouse mobile sobre `/` y `/es`.
- **Tiene que pasar:** `CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` y `Referrer-Policy` presentes; Lighthouse mobile **Performance ≥ 95**, **SEO = 100**, sin errores en consola.

---

## Una tarea está hecha cuando
- [ ] `npm test`, `npm run lint`, `npm run typecheck` y `npm run build` pasan sin errores
- [ ] Lo nuevo tiene su prueba correspondiente (unitaria, integración o E2E)
- [ ] Los recorridos críticos siguen funcionando en mobile y desktop
- [ ] En cambios de API o seguridad se ejecutó *Diff Review* con la skill `security-audit`
- [ ] La IA ha enseñado qué archivos cambiaron y el resultado real de las pruebas

---

## Dudas abiertas
- Ninguna por ahora.
