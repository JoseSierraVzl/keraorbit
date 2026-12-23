# Base de datos · Qué datos hay

> La IA no crea tablas ni columnas que no estén aquí. Si hacen falta, propone el cambio y espera.

## Motor
- **SQLite** en **Cloudflare D1** (capa gratuita `$0/mes`, conectado directamente al Worker de `keraorbit.com`).

## Cómo se llaman las cosas
- Tablas: en plural y `snake_case` (ejemplo: `inbound_leads`).
- Columnas: `snake_case`.
- Clave de cada tabla: `id` de tipo `text` (UUID v4 generado en servidor).
- Relaciones: tabla en singular + `_id` (cuando se añadan futuras tablas).
- Fechas: `created_at` y `updated_at` en formato ISO-8601 UTC (`text`) en todas las tablas.

## Tablas
### `inbound_leads`
Para qué: Guardar cada solicitud enviada desde el formulario de diagnóstico de `keraorbit.com` como respaldo seguro ante fallos de correo y como fuente consultable por Windmill / LeadEngine.

| Columna | Tipo | Obligatoria | Notas |
|---|---|---|---|
| `id` | `text` | sí | clave primaria (`uuid` v4) |
| `name` | `text` | sí | nombre del contacto o negocio (máx. 120 caracteres) |
| `email` | `text` | sí | correo electrónico validado y en minúsculas |
| `website_or_social` | `text` | sí | URL de web o perfil de red social |
| `service_interest` | `text` | sí | valor permitido: `web_seo`, `automatizaciones`, `redes_ia`, `otro` |
| `message` | `text` | no | comentario opcional del visitante (máx. 1000 caracteres) |
| `locale` | `text` | sí | idioma desde el que envió: `en` o `es` |
| `utm_source` | `text` | no | origen capturado de la URL (ej. `email`, `dm`, `google`) |
| `utm_campaign` | `text` | no | campaña capturada de la URL (ej. `dental-austin`) |
| `email_status` | `text` | sí | estado de envío vía Resend: `pending`, `sent` o `failed` (por defecto `pending`) |
| `synced_at` | `text` | no | fecha UTC en que Windmill / LeadEngine sincronizó este lead (`NULL` si aún no sincronizado) |
| `created_at` | `text` | sí | fecha UTC de creación |
| `updated_at` | `text` | sí | fecha UTC de última actualización |
| `deleted_at` | `text` | no | borrado lógico (`NULL` si activo) |

## Relaciones
- En la versión 1 solo existe `inbound_leads` (sin tablas relacionales adicionales ni usuarios/login, coherente con `PRD.md`).

## Índices
- `idx_inbound_leads_email` (`inbound_leads.email`): para detectar envíos repetidos o historial de un mismo prospecto.
- `idx_inbound_leads_synced_at` (`inbound_leads.synced_at`): para que `GET /api/inbound-leads` consulte rápidamente los leads pendientes de sincronizar con Windmill.
- `idx_inbound_leads_created_at` (`inbound_leads.created_at`): para ordenar solicitudes por fecha reciente.

## Datos delicados
- `inbound_leads.name`, `inbound_leads.email`, `inbound_leads.website_or_social` y `inbound_leads.message` contienen datos personales/comerciales del prospecto.
- Protección: acceso únicamente desde Cloudflare Workers vía binding privado de D1; la lectura externa (`/api/inbound-leads`) exige `Authorization: Bearer <INBOUND_SYNC_TOKEN>` y nunca expone datos al público; no se imprimen correos ni mensajes en logs de consola.

## Borrar
- Se marca con **`deleted_at`** (borrado lógico) para evitar pérdida accidental de leads; el borrado físico definitivo solo se ejecuta manualmente si un titular solicita eliminación de sus datos.

## Cambios
1. Primero se apuntan aquí en `docs/DATABASE.md`.
2. Cada cambio lleva su archivo de migración SQL en `migrations/` ejecutado con `wrangler d1 migrations apply`.
3. Nunca se pierden datos de producción (no se ejecutan `DROP TABLE` ni borrados destructivos sin respaldo).

## Dudas abiertas
- Ninguna por ahora.
