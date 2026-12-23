# PRD · Qué vamos a construir

> Léelo antes de tocar el código. Lo que no esté aquí no se construye sin preguntar.

## En una frase
**KeraOrbit** (`keraorbit.com`) ayuda a negocios locales y pymes multi-rubro (en LATAM, Europa y EE. UU.) a captar más clientes mediante **Web/SEO, Automatizaciones e IA Marketing** sin perder oportunidades por webs lentas, poca visibilidad en Google o atención manual.

## El problema
- Qué pasa hoy: Muchas pymes dependen de sitios lentos u obsoletos, perfiles en redes sin estrategia o atención 100 % manual; además, cuando reciben un primer contacto en frío (Email/DM), necesitan una landing que les transmita confianza inmediata sin jerga técnica.
- Qué le cuesta al usuario: Pérdida de visibilidad local en Google, tiempo invertido respondiendo consultas a mano y clientes potenciales que terminan contratando a la competencia.

## Para quién
| Usuario | Qué quiere conseguir | Qué le frena hoy |
|---|---|---|
| Dueño de negocio / pyme multi-rubro (LATAM, Europa, EE. UU.) que llega por Email/DM o búsqueda | Conseguir más clientes y citas con una web rápida, automatizaciones o marketing con IA | Desconfianza ante agencias genéricas, falta de tiempo y propuestas llenas de tecnicismos |
| Responsable de marketing u operaciones de una pyme | Evaluar rápidamente servicios, trabajos previos y solicitar un diagnóstico sin compromiso | Falta de pruebas visuales claras y formularios largos o llamadas obligatorias |

## Qué hace (versión 1)
### 1. Presentación de servicios sin jerga técnica + Selector bilingüe (ES / EN)
- El usuario puede: Explorar la propuesta de valor y los 3 servicios principales (**Web/SEO**, **Automatizaciones** y **Redes Sociales · IA Marketing**) en español o inglés con rutas limpias.
- Está bien hecha si:
  - [ ] El visitante puede cambiar entre **ES** y **EN** en cualquier momento sin perder el contexto.
  - [ ] Cada servicio explica resultados de negocio claros (clientes, visibilidad, ahorro de tiempo) sin jerga técnica innecesaria.
  - [ ] El sitio es 100 % responsive (móvil y escritorio) sin desbordamiento horizontal.
- Ojo con: Detección de idioma inicial sin bloquear el cambio manual; textos en inglés/español que cambian de longitud y podrían romper botones o encabezados en móvil.

### 2. Prueba social: Trabajos realizados, Testimonios y Preguntas Frecuentes (FAQ)
- El usuario puede: Ver proyectos realizados (portafolio), leer testimonios de clientes y resolver objeciones en un bloque de preguntas frecuentes.
- Está bien hecha si:
  - [ ] La sección de **Trabajos realizados** muestra casos claros y legibles tanto en móvil como en escritorio.
  - [ ] La sección de **Testimonios** transmite confianza con contenido real (sin inventar testimonios falsos).
  - [ ] El bloque de **Preguntas frecuentes (FAQ)** es interactivo, accesible y cuenta con datos estructurados (`Schema.org / JSON-LD`) en ES y EN.
- Ojo con: Imágenes pesadas en portafolio que degraden el `LCP` móvil; estado limpio si algún proyecto no tiene enlace externo activo.

### 3. Captación de leads: Formulario de Diagnóstico Visual Gratuito + CTA secundario por mercado
- El usuario puede: Enviar una solicitud corta (Nombre, Email, Web o Red Social, y Servicio de interés) que llega a **`hola@keraorbit.com`**, o usar el CTA secundario adaptado al idioma (**WhatsApp** en ES; **Email / contacto rápido** en EN).
- Está bien hecha si:
  - [ ] El formulario valida campos requeridos, muestra errores claros junto a cada campo y confirma visualmente el envío.
  - [ ] El 100 % de los envíos válidos llegan a **`hola@keraorbit.com`** en menos de 30 segundos.
  - [ ] Incluye protección anti-spam y evita envíos duplicados por doble clic.
  - [ ] El CTA de WhatsApp solo se prioriza en la versión en español (LATAM/España), mientras en inglés se prioriza el contacto directo/formulario.
- Ojo con: Doble clic en el botón de enviar, pérdida temporal de conexión del usuario, intentos de spam/bots y validación de URLs escritas sin `https://`.

## Qué NO hace (todavía)
- Blog o CMS completo porque la v1 es una landing simple enfocada en conversión.
- Área privada de clientes con login porque no se requiere gestión de cuentas en v1.
- Pasarela de pagos en línea porque las ventas se cierran tras el diagnóstico.
- Chat en vivo con IA porque aumenta complejidad y costo frente al objetivo de la v1.
- Calculadora automática de precios porque los proyectos se cotizan según diagnóstico.

## Cómo sabremos que funciona
- **Conversión comercial:** al menos **3 % – 5 %** de los visitantes que llegan desde campañas de Email/DM envían el formulario de diagnóstico o inician contacto por WhatsApp.
- **Fiabilidad del formulario:** **100 %** de envíos válidos entregados al correo de `keraorbit.com` en **< 30 segundos**, con 0 % de duplicados por doble clic.
- **Rendimiento móvil (Core Web Vitals):** **Lighthouse Performance móvil ≥ 95**, **`LCP < 2.5 s`**, **`CLS < 0.1`** e **`INP < 200 ms`**.
- **SEO y legibilidad IA:** **Lighthouse SEO = 100**, `Schema.org / JSON-LD` válido en `ES` y `EN`, y rastreable por Google y motores de respuesta IA.

## Límites
- Plazo: **Jueves 24 de diciembre de 2026** (lanzamiento objetivo de la primera versión).
- Presupuesto: **$0 / mes** en servicios (capas gratuitas; dominio propio `keraorbit.com`).
- Plataforma: Web y móvil (**full responsive**, enfoque mobile-first).

## Dudas abiertas
- Número de WhatsApp para el CTA secundario en la versión en español: definido (`+584129117802`).
- Contenido definitivo (capturas, descripciones, enlaces y textos reales) para rellenar los espacios preparados de **Trabajos realizados** y **Testimonios** (de momento se deja la estructura lista).
