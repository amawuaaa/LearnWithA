# Costes de hosting y mantenimiento — LearnWithA

Estimación orientativa (julio 2026) para una app de clases particulares.
Precios en EUR; pueden variar según región y promociones.

## Qué consume dinero hoy

| Servicio | Rol en la app | Plan típico |
|----------|---------------|-------------|
| **Vercel** | Hosting Next.js + dominio | Hobby (gratis) o Pro |
| **Supabase** | Auth, Postgres, Storage, Realtime | Free o Pro |
| **Google Gemini** | Generar tests / vocabulario / memoria | Pago por uso |
| **Dominio** | URL propia (opcional) | ~10–15 €/año |

No hay Stripe ni pasarela de pago: las mensualidades se registran a mano, así
que **no hay comisiones de cobro online**.

## Capacidad de alumnos (aproximada)

En LearnWithA el límite **no** suele ser el Auth de Supabase (hasta ~50 000
usuarios activos/mes en Free). Lo que marca el techo es:

1. **Uso real** (chat, anuncios, tests, vocabulario, fotos de perfil).
2. **Cuota Free** (pausa tras 1 semana sin actividad, 500 MB de BD, 5 GB de
   tráfico, sin backups).
3. **Tu tiempo** como profesora (mensualidades, asignaciones, mensajes).

| Escenario | Coste/mes | Alumnos cómodos | Tope orientativo | Cuándo cambiar |
|-----------|-----------|-----------------|------------------|----------------|
| **A — Arranque** | ~1–6 € | **5–15** | ~20–25 | Pausa Free, BD cerca de 500 MB, o quieres backups |
| **B — Cómoda** | ~50–60 € | **15–40** | ~50–70 | Mucho chat/Realtime o varias clases a la vez |
| **C — Crecimiento** | ~60–100 € | **40–100** | ~120–150 | Varias profesoras, mucho tráfico o IA intensiva |

**Lectura rápida:** con una sola profesora, lo habitual es quedarse en
**A** (menos de ~15 alumnos) o pasar a **B** cuando la clase crece o quieres
tranquilidad (sin pausas ni miedo a quedarte sin backup).

### Por qué esos números

| Factor | Escenario A (Free) | Escenarios B/C (Pro) |
|--------|--------------------|----------------------|
| Auth (MAU) | Hasta decenas de miles (no es el cuello) | Igual / más margen |
| Base de datos | 500 MB → suele bastar para **decenas** de alumnos con progreso/chat moderado | 8 GB incluidos → holgado |
| Tráfico (egress) | 5 GB/mes → vigilar si hay muchos adjuntos/chat | 250 GB incluidos |
| Realtime (chat) | ~200 conexiones punta | ~500 incluidas |
| Pausa por inactividad | Sí (1 semana sin uso) | No |
| Backups | No | Sí (Pro) |
| Gemini | Lo usa **la profesora**, no escala 1:1 con alumnos | Sube si generas mucho contenido |

Para una academia con **una sola cuenta admin**, el tope práctico suele ser
antes de gestión (mensualidades, mensajes, asignaciones) que de infraestructura.

## Escenarios mensuales (detalle)

### A — Arranque / pocos alumnos (recomendado al empezar)

| Concepto | Coste/mes |
|----------|-----------|
| Vercel Hobby | 0 € |
| Supabase Free | 0 € |
| Gemini (uso ligero, &lt;50 generaciones) | ~0–5 € |
| Dominio (anualizado) | ~1 € |
| **Total** | **~1–6 €** |

- **Alumnos cómodos:** 5–15  
- **Tope orientativo:** ~20–25 si el uso es ligero (poco chat/adjuntos)  
- Límites a vigilar: pausa Free, tamaño de BD y tráfico.  
- La app limita la IA a **10 generaciones/hora** por admin.

### B — Producción cómoda (clase activa, backup y margen)

| Concepto | Coste/mes |
|----------|-----------|
| Vercel Pro | ~20 € |
| Supabase Pro | ~25 € |
| Gemini (uso moderado) | ~5–15 € |
| Dominio | ~1 € |
| **Total** | **~50–60 €** |

- **Alumnos cómodos:** 15–40  
- **Tope orientativo:** ~50–70 con una profesora  
- Útil si quieres backups, sin pausas y margen de tráfico/chat.

### C — Crecimiento (más alumnos + más IA)

| Concepto | Coste/mes |
|----------|-----------|
| Vercel Pro | ~20 € |
| Supabase Pro (+ uso extra si aplica) | ~25–40 € |
| Gemini intensivo | ~15–40 € |
| Dominio | ~1 € |
| **Total** | **~60–100 €** |

- **Alumnos cómodos:** 40–100  
- **Tope orientativo:** ~120–150 antes de plantear más infraestructura o
  otra cuenta/organización  
- Si añades **cobro online (Stripe)**, suma ~1,5 % + 0,25 € por cobro en
  Europa (orientativo), aparte de tu cuota de clase.

## Ejemplo rápido

| Situación | Escenario sugerido |
|-----------|--------------------|
| Empiezas con 8 alumnos particulares | **A** |
| Llegas a ~20 y usáis chat a diario | **B** |
| Varias franjas / ~60 alumnos activos | **C** |
| Solo verano y la app se queda quieta | En **A** el proyecto Free puede **pausarse**; en **B/C** no |

## Mantenimiento (tiempo, no solo €)

| Tarea | Frecuencia | Esfuerzo |
|-------|------------|----------|
| Revisar mensualidades / marcar pagadas | Mensual | 15–30 min |
| Aplicar migraciones SQL tras desplegar | Cuando haya cambios | 10–20 min |
| Revisar emails Auth (recuperar contraseña) | Tras cambiar dominio | 15 min |
| Actualizar dependencias (`pnpm`) | Trimestral | 30–60 min |
| Supervisar uso Gemini / cuotas Supabase | Mensual | 10 min |

Si externalizas mantenimiento técnico puntual: suele cotizarse por horas
(orientativo 40–80 €/h según país). Con el stack actual, el día a día lo
puede llevar la profesora sin desarrollador, salvo cambios de producto.

## Cómo reducir coste

1. Quédate en **Free** mientras quepan alumnos y almacenamiento.
2. Usa la IA con moderación (el límite de 10/hora ya ayuda).
3. Define `NEXT_PUBLIC_SITE_URL` y la plantilla de email en Supabase para
   evitar soporte por “olvidé la contraseña”.
4. No actives Stripe hasta que el registro manual te quite demasiado tiempo.

## Revisión

Revisa este presupuesto cuando:

- Pases de ~15 alumnos en Free o ~40 en Pro, o
- El free tier de Supabase/Vercel avise de límites, o
- La factura de Gemini suba de forma sostenida.
