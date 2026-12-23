# Sistema de diseño · Cómo se ve

> Cada pantalla nueva sale de aquí. Si hace falta algo que no está, primero se añade aquí.
> Pulido aplicando **`ui-ux-pro-max`**, **`frontend-design`** y **`unslop`** (cero estética genérica de IA).

## Personalidad y dirección (`unslop`)
- **En tres palabras:** exacta, veloz, sobria.
- **Mundo:** Observatorio nocturno / instrumentos de precisión orbital + descarga controlada (**Kera** = *Keraunós*, rayo/velocidad en griego; **Orbit** = órbita espacial/alcance).
- **Se parece a:** Estilo **Aurevia / Crypture** (`Referencias/`): modo oscuro profundo, cromo silencioso, un único haz/arco cálido en el Hero y tipografía de alto contraste.
- **No se parece a:** Agencias genéricas con neones morados/fucsia, glows en cada borde, badges `New ✨`, ni texto con degradado.
- **Momentos (1–2 elementos ricos):** El arco de luz orbital del Hero y las vistas reales de trabajos/diagnóstico visual; todo el cromo (navegación, botones, bordes) queda silencioso.
- **Firma visual:** El isotipo geométrico aprobado **Eclipse Kera** (`brand/keraorbit-symbol.svg`): esfera orbital partida por un rayo en espacio negativo (100/100 en `svg_audit`, legible desde 16 px; `#F8FAFC` sobre `#06060A`, variante mono `#E2B778`).

## Colores
Una sola rampa neutra oscura (sin manchas de color ni glows en superficies):

| Nombre | Hex | Para qué |
|---|---|---|
| Principal (CTA) | `#F8FAFC` (texto `#06060A`) | botón principal de acción (píldora, alto contraste) |
| Fondo | `#06060A` | fondo principal de la página |
| Superficie | `#0E0F14` (borde hairline `rgba(248,250,252,0.08)` / `#1F222D`) | tarjetas, bloques de servicios, portafolio y modales |
| Texto | `#F8FAFC` | titulares y texto principal |
| Texto suave | `#94A3B8` | subtítulos y texto secundario |
| Texto apagado | `#64748B` | metadatos y contadores discretos (solo donde cumpla contraste) |
| Acento orbital | `#E2B778` | un solo punto destacado por pantalla (foco, nodo orbital, señal activa) |
| Éxito / aviso / error | `#10B981` / `#F59E0B` / `#EF4444` | mensajes de estado semánticos (nunca decorativos) |

## Letras
- **Titulares:** `Plus Jakarta Sans` (pesos **500** y máximo **600**; sin titulares 700–900 pesados ni texto degradado; la jerarquía viene por tamaño y color).
- **Texto:** `Inter` (pesos **400** y **500**, interlineado `1.6`, longitud máxima ~75 caracteres).
- **Reglas tipográficas (`unslop`):**
  - **Sentence case** en todo (nunca etiquetas `ALL CAPS` con tracking ancho).
  - Tracking ajustado (`-0.02em`) solo en titulares grandes, nunca negativo en texto pequeño.
  - `tabular-nums` para todas las cifras. Sin cursivas para énfasis.
- **Tamaños:** `H1` `36px` móvil / `56px` escritorio · `H2` `28px` / `40px` · `H3` `20px` / `22px` · texto `16px` · pequeño `14px` (nunca `< 12px`).

## Espacios y formas
- **Espacios:** rejilla estricta de múltiplos de **4px / 8px** (`8, 16, 24, 32, 48, 64, 96px`).
- **Radios anidados (`unslop`):** radio interno = radio externo menos relleno (mínimo `4px`). Controles `10px–12px` · tarjetas `16px` · paneles `20px` · píldora `999px` reservada solo para botones principales (no todo es píldora).
- **Sombras:** en modo oscuro la profundidad viene por pasos de superficie (`#06060A` → `#0E0F14`) y bordes hairline, **sin glows ni sombras coloreadas**.

## Piezas
- **Botón principal:** fondo `#F8FAFC`, texto `#06060A`, altura `52px` móvil (`48px` escritorio), radio `999px`. **Uno solo por pantalla/sección.**
- **Botón secundario:** transparente o `#0E0F14`, borde hairline `1px solid #2D3242`, texto `#F8FAFC`, altura `52px` móvil (`48px` escritorio), radio `999px`.
- **Campo de texto y selector (`<input>` / `<select>`):** altura fija **`52px`** (`appearance-none` + chevron propio en `<select>` para igualar al píxel), texto `16px`, fondo `#0B0C11`, borde `#1F222D`, radio `12px`. Foco visible `2px solid #E2B778`. Error: borde `#EF4444` y mensaje debajo del campo. `<label>` siempre visible arriba.
- **Tarjeta:** relleno `20px–24px`, fondo `#0E0F14`, borde hairline `1px solid #1F222D`, radio `16px`. Ritmo variado de rejilla según jerarquía (evitar bloques idénticos repetidos sin propósito).
- **Iconos:** `Lucide`, tamaño uniforme `18px–20px`, `stroke-width: 1.5`, color heredado del rol de texto (nunca colores inventados por icono; sin iconos decorativos innecesarios en cada título).

## Copy y tono (`unslop`)
- Titulares claros y específicos del negocio (que no sirvan para cualquier agencia genérica).
- **Sin signos de exclamación (`!`)** en la interfaz, sin punto final en titulares, botones ni etiquetas.
- **Sin palabras humo:** prohibido *supercharge, seamless, unlock, magic, revolutionize, game-changing* ni pegar `AI-powered` en cada tarjeta.
- **Prueba social honesta:** nunca rellenar huecos vacíos de trabajos, cifras o testimonios con datos inventados.

## Estados (en todas las pantallas)
- **Cargando:** botón deshabilitado con spinner discreto y texto `"Enviando..."` / `"Sending..."` (evita doble clic).
- **Vacío:** estructura limpia preparada para Trabajos realizados y Testimonios sin contenido falso ni bloques rotos.
- **Error:** alerta `role="alert"` junto al campo o botón con reintento directo sin borrar los datos escritos.
- **Hecho:** confirmación clara (`#10B981` + icono `CheckCircle2`) indicando entrega a `hola@keraorbit.com` y respuesta en < 24 h.

## Móvil
- Se diseña primero para: **móvil (mobile-first, uso cómodo con una sola mano / pulgar)**.
- Cortes: móvil hasta **640px** · tablet hasta **1024px** · escritorio a partir de **1024px** (verificar en `375px`, `768px`, `1024px` y `1440px`).
- Altura táctil mínima `48px–52px`, `cursor-pointer`, transiciones suaves de `150–300ms` y separación mínima de `8px–12px`.
- Orden de conversión: Hero → Problema → 3 Servicios → Trabajos y Testimonios (navegables sin depender de arrastrar) → FAQ → Formulario CTA.

## Accesibilidad
- Contraste mínimo de **4,5:1** en todo el texto.
- Navegación completa por teclado con `:focus-visible` claro.
- El color nunca va solo: siempre acompañado de texto o icono.
- Respetar `prefers-reduced-motion: reduce`.

## Nunca
- Neones morados/fucsia/cian, glows en botones/bordes, blobs brillantes ni degradados entre dos tonos.
- Texto con degradado, titulares ultra-gruesos (`700–900`) o etiquetas `ALL CAPS` con tracking ancho.
- Emojis como iconos, badges `New ✨` / `PRO` o signos de exclamación (`!`).
- Más de dos familias tipográficas (`Plus Jakarta Sans` + `Inter`).
- Animaciones pesadas que comprometan el objetivo del `PRD.md` (**Lighthouse móvil ≥ 95**, **`LCP < 2.5 s`**).
- Testimonios o métricas inventadas.

## Dudas abiertas
- Ninguna por ahora (logotipo **Eclipse Kera** aprobado y exportado en `brand/exports/`).
