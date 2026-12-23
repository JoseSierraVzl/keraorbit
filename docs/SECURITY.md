# Seguridad · Qué se protege (KeraOrbit)

> Va desde el primer día. Ante la duda, la IA elige la opción más segura y lo dice.
> Referencia operativa: skill oficial `security-audit` (Cloudflare) en modo guía durante el diseño y modo *Diff Review* antes de cada despliegue.

---

## Fronteras de confianza

KeraOrbit tiene únicamente **dos puntos de entrada dinámicos** en Cloudflare Workers; todo lo demás son páginas estáticas prerenderizadas:

1. **Frontera pública (no confiable): `POST /api/contact`**
   - Recibe datos de cualquier visitante en Internet.
   - Todo payload se trata como hostil hasta pasar Turnstile, límite de peticiones y validación estricta en servidor.
2. **Frontera máquina-a-máquina (privada): `GET /api/inbound-leads`**
   - Solo accesible desde el servidor privado de automatización (Windmill / LeadEngine).
   - Requiere token secreto en cabecera HTTP; nunca se expone en el frontend ni en rutas públicas.

---

## Quién entra
- **Visitantes de la landing (`/`, `/es`, `/privacy`, `/terms`, `/es/privacidad`, `/es/terminos`):** acceso público de solo lectura. **No existe login de usuarios ni sesiones en la landing v1.**
- **Integración privada (`GET /api/inbound-leads`):** autenticación máquina-a-máquina mediante `Authorization: Bearer <INBOUND_SYNC_TOKEN>`.
  - El token tiene al menos 256 bits de entropía (generado con `openssl rand -hex 32`).
  - Se compara en servidor en **tiempo constante** (`crypto.subtle.timingSafeEqual`) para evitar *timing attacks*.
  - Rotación: manual cuando se sospeche exposición o cada 6 meses.
- **Administración de infraestructura:** Cloudflare Dashboard y Resend Dashboard protegidos con 2FA en la cuenta del dueño.

---

## Quién puede qué

| Rol | Ve | Cambia | Borra |
|---|---|---|---|
| **Visitante público** | Páginas estáticas (`/`, `/es`, `/privacy`, `/terms`, `/es/privacidad`, `/es/terminos`) | Solo puede enviar `POST /api/contact` (con Turnstile válido) | Nada |
| **Windmill / LeadEngine** *(Bearer Token válido)* | `GET /api/inbound-leads` (leads no borrados, filtrables por `synced_at IS NULL`) | Marca `synced_at` tras importar | Nada |
| **Dueño (Cloudflare D1 / Dashboard)** | Todo | Todo | Soft delete (`deleted_at`) y purga definitiva |

Los permisos se comprueban siempre en el servidor (Cloudflare Worker). Ocultar un botón o una ruta en el frontend no protege nada.

---

## Secretos
- Todas las claves viven en **Cloudflare Workers Secrets** (`wrangler secret put` / panel de Cloudflare) en producción y en `.dev.vars` localmente; **nunca** en el código fuente ni en `wrangler.jsonc`.
- Secretos del proyecto:
  - `RESEND_API_KEY` (envío de notificaciones a `hola@keraorbit.com`)
  - `TURNSTILE_SECRET_KEY` (verificación server-side en Cloudflare Turnstile)
  - `INBOUND_SYNC_TOKEN` (autenticación Bearer para `GET /api/inbound-leads`)
- Clave pública permitida en cliente: únicamente `PUBLIC_TURNSTILE_SITE_KEY`.
- `.env` y `.dev.vars` van en `.gitignore`; al repositorio solo sube `.env.example` sin valores reales.
- Nada privado llega al bundle del navegador ni a respuestas de error.
- Si una clave se filtra, se revoca y rota **ese mismo día**.

---

## Lo que entra (validación, anti-abuso e inyección)
- **Validación en servidor:** `POST /api/contact` valida estrictamente el cuerpo (JSON) con esquema (Zod): tipos, formatos (`email`), enumeración cerrada de `service_interest` (`web_seo`, `automatizaciones`, `redes_ia`, `otro`), longitudes máximas (`name <= 120`, `email <= 254`, `website_or_social <= 300`, `message <= 1000`) y rechazo de campos inesperados o payloads mayores a `16 KB`.
- **Verificación anti-bot obligatoria:** antes de escribir en D1 o llamar a Resend, el Worker verifica el token de Cloudflare Turnstile contra `https://challenges.cloudflare.com/turnstile/v0/siteverify` comprobando `success === true` y que el `hostname` coincida con `keraorbit.com` (excepto en desarrollo local).
- **Límite de peticiones (*Rate Limiting*):**
  - Regla WAF gratuita en Cloudflare sobre `POST /api/contact` (ej. máx. 5 peticiones por minuto por IP) y sobre `GET /api/inbound-leads` (ej. máx. 30 por minuto por IP).
- **Prevención de inyecciones:**
  - **SQL (D1):** 100 % consultas parametrizadas (`db.prepare(...).bind(...)`). Prohibida la concatenación de strings en SQL.
  - **HTML / Correo (Resend):** todo texto ingresado por el usuario se escapa antes de incrustarse en la plantilla HTML del correo (o se envía en texto plano + HTML escapado) y se eliminan saltos de línea (`\r`, `\n`) en asunto/cabeceras para impedir *header injection*.
- **Archivos:** v1 **no acepta subida de archivos** (`Content-Type` distinto de `application/json` se rechaza con `415 Unsupported Media Type`).
- **Cabeceras de seguridad HTTP** en todas las respuestas:
  - `Content-Security-Policy` estricta (`default-src 'self'`, permitiendo únicamente scripts/iframes de `https://challenges.cloudflare.com` para Turnstile y estilos propios).
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - HTTPS forzado por Cloudflare (`Always Use HTTPS` + HSTS).

---

## Datos personales y cumplimiento legal (UE / EE. UU. / LATAM)
- **Qué guardamos y para qué:** nombre, correo electrónico, URL de web o red social, servicio de interés, mensaje opcional, idioma (`en`/`es`) y parámetros UTM — exclusivamente para realizar el diagnóstico gratuito solicitado y responder al prospecto.
- **Sin cookies de rastreo ni banners invasivos:** la landing no usa cookies publicitarias ni píxeles de terceros en v1; Cloudflare Turnstile opera sin cookies de seguimiento personal.
- **Páginas legales obligatorias (estáticas, bilingües):**
  - Política de Privacidad: `/privacy` (EN) y `/es/privacidad` (ES), enlazada en el footer y debajo del botón del formulario. Detalla datos recogidos, finalidad, subprocesadores (Cloudflare y Resend), plazo de retención y derecho de borrado.
  - Términos de Uso: `/terms` (EN) y `/es/terminos` (ES), enlazada en el footer.
- **Retención y borrado:**
  - Los leads en D1 se conservan un máximo de **12 meses** desde `created_at`.
  - Borrado inmediato a solicitud del interesado escribiendo a `contact@keraorbit.com` (primero *soft delete* en `deleted_at` y purga definitiva).
- **Titular y jurisdicción legal (v1):** marca comercial **KeraOrbit**, operando desde **Venezuela**, correo legal y de privacidad `contact@keraorbit.com` *(los leads comerciales del formulario llegan a `hola@keraorbit.com`)*.
- **Registros (logs):** en los logs del Worker **nunca** se imprimen claves, tokens Bearer, payloads completos ni correos/mensajes de usuarios (solo códigos de estado, IDs internos y tipo de error).

---

## Antes de publicar (checklist obligatorio)
- [ ] `GET /api/inbound-leads` devuelve `401` sin `Authorization: Bearer` válido y compara el token en tiempo constante
- [ ] `POST /api/contact` rechaza peticiones sin token Turnstile válido (`siteverify` en servidor)
- [ ] Ninguna consulta a D1 concatena variables; todas usan `.bind()`
- [ ] Los campos del usuario se escapan antes de construir el correo en Resend
- [ ] No hay claves ni `.dev.vars` en el código ni en el historial de git
- [ ] Los errores de API devuelven mensajes genéricos sin stack traces ni detalles de D1/Resend
- [ ] Cabeceras de seguridad (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) activas y verificadas
- [ ] Páginas `/privacy`, `/terms`, `/es/privacidad` y `/es/terminos` publicadas y enlazadas
- [ ] Dependencias revisadas (`npm audit`) y revisión de seguridad con la skill `security-audit` (*Diff Review*) sin hallazgos críticos ni altos

---

## Dudas abiertas
- **Revisión legal formal futura:** los textos legales de v1 cubrirán buenas prácticas internacionales (UE/EE. UU./LATAM) bajo marca comercial KeraOrbit desde Venezuela (`contact@keraorbit.com`); conviene revisión legal formal cuando opere bajo empresa constituida.
