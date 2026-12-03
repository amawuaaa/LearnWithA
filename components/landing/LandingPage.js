import Image from "next/image";
import Link from "next/link";
import { enlaceWhatsApp } from "@/lib/contacto";

/*
 * Landing pública de LearnWithA (ruta "/").
 * Paleta: verde azulado (accent) solo para acciones (botones y enlaces);
 * ámbar para destacar sin ser clicable; grises para el texto.
 * Lo que va entre [CORCHETES] está pendiente de que Andrea lo confirme.
 */

const WHATSAPP = enlaceWhatsApp();

const PALABRAS_FONDO = [
  { t: "Hello", x: 6, y: 10, s: 64, o: 0.28, r: -6, f: "flota" },
  { t: "Bonjour", x: 72, y: 8, s: 72, o: 0.26, r: 4, f: "flota-2" },
  { t: "Thank you", x: 38, y: 4, s: 30, o: 0.35, r: 0 },
  { t: "Merci", x: 86, y: 30, s: 46, o: 0.3, r: -4, f: "flota" },
  { t: "Let's talk", x: 2, y: 42, s: 40, o: 0.24, r: 3, f: "flota-2" },
  { t: "Enchantée", x: 78, y: 62, s: 44, o: 0.3, r: -3 },
  { t: "How are you?", x: 4, y: 78, s: 34, o: 0.28, r: 2, f: "flota" },
  { t: "Ça va ?", x: 60, y: 86, s: 52, o: 0.24, r: -5, f: "flota-2" },
  { t: "Good morning", x: 30, y: 90, s: 26, o: 0.34, r: 0 },
  { t: "Salut", x: 3, y: 28, s: 28, o: 0.3, r: 6 },
  { t: "Welcome", x: 80, y: 21, s: 24, o: 0.34, r: -2 },
  { t: "À bientôt", x: 88, y: 82, s: 26, o: 0.32, r: 4, f: "flota" },
  { t: "Nice to meet you", x: 8, y: 62, s: 22, o: 0.34, r: -2 },
  { t: "Je m'appelle", x: 80, y: 46, s: 22, o: 0.32, r: 2 },
];

const PROBLEMAS = [
  {
    titulo: "Entiendes, pero no te atreves a hablar",
    texto:
      "Estudiaste años en el colegio, sabes gramática… y aun así te bloqueas cuando toca conversar.",
    icono: (
      <>
        <path d="M21 12a9 9 0 0 1-13.4 7.9L3 21l1.2-4.4A9 9 0 1 1 21 12z" />
        <path d="M9 10h.01M15 10h.01M9 15c1.5-1 4.5-1 6 0" />
      </>
    ),
  },
  {
    titulo: "Las apps no te corrigen",
    texto:
      "Sumas rachas y puntos, pero nadie te dice qué estás pronunciando mal ni por qué.",
    icono: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M10 18h4" />
      </>
    ),
  },
  {
    titulo: "Grupos grandes, cero atención",
    texto:
      "En las academias tradicionales hablas cinco minutos por clase y el ritmo lo marca el grupo, no tú.",
    icono: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 20c0-2.2 1.3-4 4-4" />
      </>
    ),
  },
  {
    titulo: "Olvidas todo entre clase y clase",
    texto:
      "Sin práctica durante la semana, cada clase empieza repasando lo de la anterior.",
    icono: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
];

const PILARES = [
  {
    titulo: "Aprende en vivo",
    texto:
      "Clases individuales por videollamada o en la sede. La mayor parte del tiempo hablas tú, y te corrijo en el momento, no al final.",
    puntos: [
      "Temas según tu objetivo: trabajo, viaje, estudios o emigrar",
      "Corrección de pronunciación y gramática mientras conversas",
      "Explicaciones en español cuando de verdad hacen falta",
    ],
  },
  {
    titulo: "Practica entre clases",
    texto:
      "Después de cada clase, lo que vimos aparece en tu plataforma. Con diez minutos al día lo repasas y llegas a la siguiente clase sin haber olvidado nada.",
    puntos: [
      "Vocabulario de tu clase en lecciones cortas",
      "Juegos de memoria para fijar palabras y expresiones",
      "Mini-tests para comprobar que lo entendiste",
    ],
  },
  {
    titulo: "Mide y ajusta",
    texto:
      "Cada test queda registrado. Veo en qué fallas y preparo la siguiente clase justo sobre eso. Tú ves tu progreso; yo ajusto el plan.",
    puntos: [
      "Tu nivel y tus resultados siempre a la vista",
      "Clases que refuerzan tus puntos débiles, no un libro genérico",
      "Chat directo conmigo para dudas entre clase y clase",
    ],
  },
];

const SEMANA = [
  {
    cuando: "Día de clase",
    titulo: "Clase en vivo",
    texto: "Conversas, aprendes algo nuevo y te corrijo.",
  },
  {
    cuando: "Cada día",
    titulo: "10 minutos de práctica",
    texto: "Vocabulario y juegos con el material de la clase.",
  },
  {
    cuando: "Antes de la siguiente",
    titulo: "Mini-test de repaso",
    texto: "Compruebas lo aprendido en pocos minutos.",
  },
  {
    cuando: "Y vuelta a empezar",
    titulo: "Clase ajustada a ti",
    texto: "Reviso tus resultados y preparo la clase sobre lo que más te cuesta.",
  },
];

const PASOS = [
  {
    titulo: "Escríbeme por WhatsApp",
    texto: "Cuéntame qué idioma quieres aprender y para qué lo necesitas.",
  },
  {
    titulo: "Clase gratuita",
    texto: "Nos conocemos, evaluamos tu nivel y pruebas el método sin pagar nada.",
  },
  {
    titulo: "Tu plan personalizado",
    texto: "Elegimos plan, horario y modalidad, online o presencial.",
  },
  {
    titulo: "Aprende y practica",
    texto:
      "Recibes tu acceso a la plataforma y empiezas a avanzar desde el primer día.",
  },
];

const FUNCIONES_PLATAFORMA = [
  {
    titulo: "Tests por nivel",
    texto: "Mini-tests de evaluación que te dicen al instante qué dominas y qué no.",
    icono: (
      <>
        <path d="M9 11l3 3 8-8" />
        <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" />
      </>
    ),
  },
  {
    titulo: "Vocabulario",
    texto: "Lecciones cortas con las palabras y expresiones de tus clases.",
    icono: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z" />
        <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
      </>
    ),
  },
  {
    titulo: "Juegos de memoria",
    texto: "Repasar se siente como jugar, y lo aprendido se queda.",
    icono: (
      <>
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="8" rx="2" />
        <rect x="3" y="13" width="8" height="8" rx="2" />
        <rect x="13" y="13" width="8" height="8" rx="2" />
      </>
    ),
  },
  {
    titulo: "Calendario",
    texto: "Tus próximas clases siempre a mano, sin perderte ninguna.",
    icono: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
  },
  {
    titulo: "Mensajes",
    texto: "Chat directo con tu profesora para dudas entre clase y clase.",
    icono: <path d="M21 12a9 9 0 0 1-13.4 7.9L3 21l1.2-4.4A9 9 0 1 1 21 12z" />,
  },
  {
    titulo: "Tu progreso",
    texto: "Ves cómo avanzas semana a semana, con datos y no con sensaciones.",
    icono: (
      <>
        <path d="M3 3v18h18" />
        <path d="M7 15l4-4 3 3 5-6" />
      </>
    ),
  },
];

// Reseñas de la portada: sustituir por reseñas reales de alumnos.
const RESENAS = [
  { texto: "[Reseña corta de un alumno real]", nombre: "[Nombre]", idioma: "inglés" },
  { texto: "[Reseña corta de un alumno real]", nombre: "[Nombre]", idioma: "francés" },
  { texto: "[Reseña corta de un alumno real]", nombre: "[Nombre]", idioma: "inglés" },
];

// Valores: "si" | "no" | texto libre (resultado parcial).
const COMPARATIVA = [
  ["Profesora que te corrige en vivo", "si", "no", "A veces"],
  ["Clases adaptadas a tu objetivo", "si", "no", "no"],
  ["Horario flexible", "si", "Sí", "no"],
  ["Práctica entre clases con tu material", "si", "Genérica", "Libro"],
  ["Chat directo con tu profesora", "si", "no", "no"],
  ["Inglés y francés con la misma profesora", "si", "Sí", "Rara vez"],
];

const TESTIMONIOS = [
  "[TESTIMONIO REAL: qué problema tenía el alumno y qué consiguió gracias a las clases.]",
  "[TESTIMONIO REAL: idealmente de alguien que consiguió un trabajo, aprobó un examen o se mudó.]",
  "[TESTIMONIO REAL: un alumno de francés, o alguien que empezó desde cero.]",
];

// Precios de ejemplo, pendientes de confirmar con Andrea.
const PLANES = [
  {
    nombre: "Clase suelta",
    precio: "$12",
    periodo: "/ clase",
    resumen: "Para probar o reforzar un tema puntual.",
    incluye: ["1 clase de 60 min", "Online o presencial", "Material de la clase"],
    cta: "Reservar clase",
  },
  {
    nombre: "Mensual · 8 clases",
    precio: "$80",
    periodo: "/ mes",
    resumen: "El ritmo ideal para avanzar de forma constante.",
    incluye: [
      "2 clases por semana",
      "Plataforma completa: tests, vocabulario y juegos",
      "Chat directo conmigo",
      "Seguimiento de tu progreso",
    ],
    cta: "Quiero este plan",
    destacado: true,
  },
  {
    nombre: "Intensivo · 12 clases",
    precio: "$110",
    periodo: "/ mes",
    resumen: "Para una entrevista, un viaje o un examen cercano.",
    incluye: [
      "3 clases por semana",
      "Todo lo del plan mensual",
      "Plan de estudio con fecha objetivo",
    ],
    cta: "Quiero avanzar rápido",
  },
];

export const PREGUNTAS_FRECUENTES = [
  {
    pregunta: "¿La primera clase es gratis?",
    respuesta:
      "Sí. Sirve para conocernos, evaluar tu nivel y que pruebes el método. Si después quieres seguir, eliges el plan que mejor te encaje; si no, no pasa nada.",
  },
  {
    pregunta: "Nunca he estudiado el idioma, ¿puedo empezar?",
    respuesta:
      "Claro. Empezamos desde cero, con explicaciones en español cuando haga falta, y vamos subiendo el nivel a tu ritmo.",
  },
  {
    pregunta: "Me da vergüenza hablar, ¿es normal?",
    respuesta:
      "Muy normal. Por eso las clases son individuales: practicas sin público, te equivocas sin presión y ganas confianza clase a clase.",
  },
  {
    pregunta: "¿En cuánto tiempo voy a notar avances?",
    respuesta:
      "Depende de tu punto de partida y de cuánto practiques. En la clase gratuita definimos un objetivo concreto y en la plataforma ves tu progreso semana a semana.",
  },
  {
    pregunta: "¿Cómo son las clases online?",
    respuesta:
      "En vivo por videollamada, y todo el material queda en la plataforma para repasar.",
  },
  {
    pregunta: "¿Puedo pagar en bolívares?",
    respuesta:
      "Sí. Los precios están en dólares y puedes pagar en bolívares a la tasa del día por Pago Móvil, transferencia o C2P.",
  },
  {
    pregunta: "¿Qué pasa si no puedo asistir a una clase?",
    respuesta: "[TU POLÍTICA DE CANCELACIÓN Y REPROGRAMACIÓN]",
  },
];

/* ---------- Piezas reutilizables ---------- */

const BOTON_PRIMARIO =
  "btn-anim inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-base font-semibold text-white hover:bg-accent-hover";
const BOTON_SECUNDARIO =
  "btn-anim inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-4 text-base font-semibold text-slate-900";
const BOTON_CONTORNO =
  "btn-anim inline-flex items-center justify-center rounded-xl border border-accent px-4 py-3.5 font-semibold text-teal-700";

function Etiqueta({ children, centrada = false, clara = false }) {
  return (
    <p
      className={`mb-3 text-sm font-bold uppercase tracking-[0.08em] ${
        clara ? "text-amber-300" : "text-amber-700"
      } ${centrada ? "text-center" : ""}`}
    >
      {children}
    </p>
  );
}

function Titulo({ children, centrado = false, className = "" }) {
  return (
    <h2
      className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
        centrado ? "mx-auto max-w-3xl text-center" : ""
      } ${className}`}
    >
      {children}
    </h2>
  );
}

function Icono({ children, className = "", color = "currentColor", size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

function IconoWhatsApp({ color = "currentColor", size = 22 }) {
  return (
    <Icono color={color} size={size}>
      <path d="M21 12a9 9 0 0 1-13.4 7.9L3 21l1.2-4.4A9 9 0 1 1 21 12z" />
    </Icono>
  );
}

function Logo() {
  return (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0d9488" />
      <path d="M8 9h16v2.5H13.5v11H8V9z" fill="white" />
      <path d="M18 14.5h6v2H18v-2zm0 4.5h6v2H18v-2z" fill="#99f6e4" />
    </svg>
  );
}

function CeldaComparativa({ valor, destacada = false }) {
  if (valor === "si") {
    return (
      <td className="bg-teal-50 px-4 py-4 text-center font-extrabold text-teal-700">
        Sí
      </td>
    );
  }
  if (valor === "no") {
    return <td className="px-4 py-4 text-center text-slate-400">No</td>;
  }
  return (
    <td
      className={`px-4 py-4 text-center ${destacada ? "bg-teal-50" : ""} text-slate-500`}
    >
      {valor}
    </td>
  );
}

/* ---------- Página ---------- */

export default function LandingPage() {
  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* NAV */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a href="#inicio" className="flex items-center gap-2.5 text-slate-800">
            <Logo />
            <span className="text-xl font-extrabold">LearnWithA</span>
          </a>
          <nav
            aria-label="Principal"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] font-medium"
          >
            <a href="#sobre-mi" className="hidden text-slate-600 hover:text-slate-900 lg:inline">
              Sobre mí
            </a>
            <a href="#metodo" className="hidden text-slate-600 hover:text-slate-900 lg:inline">
              Método
            </a>
            <a href="#plataforma" className="hidden text-slate-600 hover:text-slate-900 lg:inline">
              Plataforma
            </a>
            <a href="#faq" className="hidden text-slate-600 hover:text-slate-900 lg:inline">
              Preguntas
            </a>
            <a href="#precios" className="hidden text-slate-600 hover:text-slate-900 md:inline">
              Precios
            </a>
            <Link href="/panel" className="font-semibold text-teal-700 hover:underline">
              Ya soy alumno →
            </Link>
            <a
              href={WHATSAPP}
              className="btn-anim hidden rounded-xl bg-accent px-4 py-3 font-semibold text-white hover:bg-accent-hover sm:inline-block"
            >
              Escríbeme por WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="inicio" className="relative overflow-hidden bg-teal-50">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden opacity-40 sm:opacity-100"
          >
            {PALABRAS_FONDO.map((p) => (
              <span
                key={p.t}
                className={`absolute whitespace-nowrap font-extrabold tracking-tight ${
                  p.f ?? ""
                } ${p.s >= 40 ? "text-teal-700" : "text-teal-500"}`}
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  fontSize: `clamp(${Math.round(p.s * 0.55)}px, ${p.s / 14.4}vw, ${p.s}px)`,
                  opacity: p.o,
                }}
              >
                <span className="inline-block" style={{ transform: `rotate(${p.r}deg)` }}>
                  {p.t}
                </span>
              </span>
            ))}
          </div>

          <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pb-24 pt-24 text-center sm:pt-28">
            <h1 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
              Domina el inglés y el francés con clases a tu medida y tu propia{" "}
              <span className="bg-[linear-gradient(transparent_58%,#fcd34d_58%,#fcd34d_92%,transparent_92%)] px-1">
                plataforma de práctica
              </span>
            </h1>
            <p className="mb-9 max-w-2xl text-lg leading-relaxed text-slate-700 sm:text-xl">
              Clases particulares online o presenciales en Carabobo, diseñadas para que
              hables desde la primera clase. Y entre clase y clase, practicas en tu
              propia plataforma.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={WHATSAPP} className={BOTON_PRIMARIO}>
                Agenda tu clase gratuita
              </a>
              <a href="#precios" className={BOTON_SECUNDARIO}>
                Ver planes y precios
              </a>
            </div>
            <div className="mt-10 w-full max-w-4xl">
              <p className="mb-4 text-[15px] text-slate-600">
                <b className="text-slate-900">[X] alumnos</b> ya aprenden con Andrea. Esto
                opinan algunos:
              </p>
              <div className="grid gap-3.5 text-left sm:grid-cols-3">
                {RESENAS.map((r, i) => (
                  <figure
                    key={i}
                    className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
                  >
                    <div className="tracking-[2px] text-amber-500" aria-label="5 de 5 estrellas">
                      ★★★★★
                    </div>
                    <blockquote className="mb-3 mt-2 text-sm leading-relaxed text-slate-700">
                      “{r.texto}”
                    </blockquote>
                    <figcaption className="flex items-center gap-2.5 text-[13px]">
                      <span className="h-8 w-8 rounded-full bg-slate-200" />
                      <span>
                        <b className="block text-slate-900">{r.nombre}</b>
                        <span className="text-slate-500">Alumno de {r.idioma}</span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SOBRE MÍ */}
        <section id="sobre-mi" className="bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-6 py-24">
            <div className="min-w-0 flex-[1_1_320px]">
              <Image
                src="/andrea-molina.jpg"
                alt="Andrea Molina, profesora de inglés y francés de LearnWithA"
                width={900}
                height={1200}
                sizes="(min-width: 1024px) 420px, 100vw"
                className="aspect-[3/4] w-full rounded-3xl object-cover object-[center_20%] shadow-[0_24px_60px_rgba(15,23,42,0.14)]"
              />
            </div>
            <div className="min-w-0 flex-[1.4_1_480px]">
              <Etiqueta>Tu profesora</Etiqueta>
              <Titulo className="mb-5">Hola, soy Andrea Molina</Titulo>
              <div className="flex flex-col gap-4 text-lg leading-relaxed text-slate-600">
                <p>
                  Tengo certificación C2 en inglés y en francés, y actualmente curso el
                  diplomado en Enseñanza del Inglés de la Universidad de Carabobo. Mi
                  formación en mercadeo me ayuda a preparar a profesionales que necesitan el
                  idioma para su trabajo.
                </p>
                <p>
                  [BIOGRAFÍA COMPLETA: por qué empezaste a enseñar, cómo son tus clases y
                  qué te hace distinta.]
                </p>
              </div>
              <a href={WHATSAPP} className={`${BOTON_PRIMARIO} mt-7`}>
                Agenda tu clase gratuita conmigo
              </a>
            </div>
          </div>
        </section>

        {/* PROBLEMA */}
        <section>
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta centrada>¿Te suena familiar?</Etiqueta>
            <Titulo centrado className="mb-12">
              Llevas tiempo queriendo aprender un idioma, pero algo siempre se interpone
            </Titulo>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROBLEMAS.map((p) => (
                <div key={p.titulo} className="rounded-2xl border border-slate-200 bg-white p-7">
                  <Icono color="#b45309">{p.icono}</Icono>
                  <h3 className="mb-2 mt-3.5 text-lg font-bold">{p.titulo}</h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">{p.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MÉTODO */}
        <section id="metodo" className="bg-teal-700 text-white">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <Etiqueta centrada clara>
              El método LearnWithA
            </Etiqueta>
            <Titulo centrado className="mb-5 max-w-4xl">
              Aprendes en clase, lo fijas practicando y avanzas porque cada clase se ajusta a
              ti
            </Titulo>
            <p className="mx-auto mb-14 max-w-3xl text-center text-lg leading-relaxed text-teal-100">
              Un idioma no se aprende en una hora a la semana. Se aprende con tres cosas a la
              vez: alguien que te corrija, práctica frecuente y un plan que cambie según tus
              errores. El método LearnWithA une las tres en un ciclo que se repite cada semana.
            </p>
            <div className="flex flex-col gap-5">
              {PILARES.map((p, i) => (
                <div
                  key={p.titulo}
                  className="flex flex-wrap gap-x-12 gap-y-7 rounded-3xl border border-white/20 bg-white/10 p-8 sm:p-9"
                >
                  <div className="min-w-0 flex-[1_1_320px]">
                    <div className="text-6xl font-extrabold leading-none text-amber-300">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="mb-2.5 mt-3.5 text-2xl font-extrabold">{p.titulo}</h3>
                    <p className="text-[17px] leading-relaxed text-teal-100">{p.texto}</p>
                  </div>
                  <ul className="flex min-w-0 flex-[1_1_360px] flex-col gap-3.5 leading-relaxed">
                    {p.puntos.map((punto) => (
                      <li key={punto} className="flex gap-3">
                        <span aria-hidden="true" className="font-extrabold text-amber-300">
                          ✓
                        </span>
                        <span>{punto}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-14 rounded-3xl bg-white p-8 text-slate-800 sm:p-9">
              <h3 className="mb-7 text-center text-2xl font-extrabold">
                Así es una semana con LearnWithA
              </h3>
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {SEMANA.map((paso) => (
                  <li key={paso.titulo} className="rounded-2xl bg-teal-50 p-5">
                    <div className="text-[13px] font-bold uppercase tracking-[0.06em] text-amber-700">
                      {paso.cuando}
                    </div>
                    <div className="mt-1.5 text-[17px] font-bold">{paso.titulo}</div>
                    <div className="mt-1 text-sm leading-normal text-slate-600">{paso.texto}</div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* CÓMO EMPEZAR */}
        <section>
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta centrada>Cómo empezar</Etiqueta>
            <Titulo centrado className="mb-12">
              De tu primer mensaje a tu primera conversación, en 4 pasos
            </Titulo>
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PASOS.map((p, i) => (
                <li key={p.titulo} className="flex flex-col gap-2.5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-300 text-xl font-extrabold text-amber-900">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-bold">{p.titulo}</h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PLATAFORMA */}
        <section id="plataforma" className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <Titulo centrado className="mb-4">
              Acerca de la plataforma
            </Titulo>
            <p className="mx-auto mb-12 max-w-2xl text-center text-lg leading-relaxed text-slate-600">
              Cada alumno entra con su propio usuario a LearnWithA. Ahí encuentra todo lo que
              necesita para practicar entre clases, desde el móvil o el ordenador.
            </p>

            <div
              aria-hidden="true"
              className="mx-auto mb-14 max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
            >
              <div className="flex gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              </div>
              <div className="flex">
                <div className="hidden w-40 flex-col gap-3 bg-teal-700 px-4 py-5 text-sm text-teal-100 sm:flex">
                  <b className="text-white">Inicio</b>
                  <span>Calendario</span>
                  <span>Mensajes</span>
                  <span>Tests</span>
                  <span>Memoria</span>
                  <span>Vocabulario</span>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-4 p-5 sm:p-7">
                  <div className="text-xl font-extrabold">Hola, María</div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-teal-100 p-3.5">
                      <div className="text-xs text-teal-800">Próxima clase</div>
                      <div className="font-bold">Martes · 6:00 pm</div>
                    </div>
                    <div className="rounded-2xl bg-slate-100 p-3.5">
                      <div className="text-xs text-slate-600">Nivel</div>
                      <div className="font-bold">B1</div>
                    </div>
                    <div className="rounded-2xl bg-slate-100 p-3.5">
                      <div className="text-xs text-slate-600">Mensajes nuevos</div>
                      <div className="font-bold">2</div>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-3.5">
                    <div className="mb-2 text-xs text-slate-600">Tests completados esta semana</div>
                    <div className="h-2.5 rounded-full bg-slate-200">
                      <div className="h-2.5 w-[68%] rounded-full bg-accent" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FUNCIONES_PLATAFORMA.map((f) => (
                <div key={f.titulo} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <Icono color="#b45309">{f.icono}</Icono>
                  <h3 className="mb-1.5 mt-3 text-lg font-bold">{f.titulo}</h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">{f.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPARATIVA */}
        <section>
          <div className="mx-auto max-w-5xl px-6 py-24">
            <Etiqueta centrada>¿Por qué LearnWithA?</Etiqueta>
            <Titulo centrado className="mb-10">
              Lo que no te dan ni las apps ni las academias tradicionales
            </Titulo>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full min-w-[640px] border-collapse text-[15px]">
                <thead>
                  <tr className="bg-slate-50">
                    <th scope="col" className="px-5 py-4 text-left">
                      <span className="sr-only">Característica</span>
                    </th>
                    <th scope="col" className="bg-teal-50 px-5 py-4 font-extrabold text-teal-700">
                      LearnWithA
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold text-slate-600">
                      Apps
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold text-slate-600">
                      Academia tradicional
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARATIVA.map(([fila, nosotros, apps, academia]) => (
                    <tr key={fila} className="border-t border-slate-200">
                      <th scope="row" className="px-5 py-4 text-left font-medium">
                        {fila}
                      </th>
                      <CeldaComparativa valor={nosotros} destacada />
                      <CeldaComparativa valor={apps} />
                      <CeldaComparativa valor={academia} />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* TESTIMONIOS */}
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta centrada>Lo que dicen mis alumnos</Etiqueta>
            <Titulo centrado className="mb-10">
              Historias reales de quienes ya se atrevieron
            </Titulo>
            <div className="grid gap-6 md:grid-cols-3">
              {TESTIMONIOS.map((texto) => (
                <figure
                  key={texto}
                  className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-7"
                >
                  <blockquote className="leading-relaxed text-slate-700">“{texto}”</blockquote>
                  <figcaption className="flex items-center gap-3">
                    <span className="h-11 w-11 rounded-full bg-slate-200" />
                    <span>
                      <b className="block">[Nombre]</b>
                      <span className="text-sm text-slate-500">[Ocupación · Ciudad]</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq">
          <div className="mx-auto max-w-3xl px-6 py-24">
            <Etiqueta centrada>Preguntas frecuentes</Etiqueta>
            <Titulo centrado className="mb-10">
              Resolvemos tus dudas
            </Titulo>
            <div className="flex flex-col gap-3">
              {PREGUNTAS_FRECUENTES.map((p) => (
                <details
                  key={p.pregunta}
                  className="faq group rounded-2xl border border-slate-200 bg-white px-6 py-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold">
                    {p.pregunta}
                    <span
                      aria-hidden="true"
                      className="text-xl text-teal-700 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{p.respuesta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* PRECIOS */}
        <section id="precios" className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta centrada>Precios</Etiqueta>
            <Titulo centrado className="mb-2">
              Invierte en un idioma que te abre puertas
            </Titulo>
            <p className="mb-12 text-center text-slate-500">
              Precios de ejemplo en USD, pendientes de confirmar. Todos los planes incluyen
              acceso a la plataforma.
            </p>
            <div className="grid items-stretch gap-6 md:grid-cols-3">
              {PLANES.map((plan) => (
                <div
                  key={plan.nombre}
                  className={`relative flex flex-col gap-4 rounded-2xl bg-white p-8 ${
                    plan.destacado
                      ? "border-2 border-accent shadow-[0_20px_50px_rgba(13,148,136,0.15)]"
                      : "border border-slate-200"
                  }`}
                >
                  {plan.destacado && (
                    <span className="absolute -top-3.5 left-8 rounded-full bg-amber-300 px-3 py-1 text-[13px] font-bold text-amber-900">
                      Más elegido
                    </span>
                  )}
                  <h3 className="text-xl font-bold">{plan.nombre}</h3>
                  <div>
                    <span className="text-5xl font-extrabold">{plan.precio}</span>
                    <span className="text-slate-500"> {plan.periodo}</span>
                  </div>
                  <p className="text-[15px] leading-relaxed text-slate-600">{plan.resumen}</p>
                  <ul className="flex flex-grow flex-col gap-2.5 text-[15px]">
                    {plan.incluye.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>
                  <a
                    href={WHATSAPP}
                    className={
                      plan.destacado
                        ? "btn-anim rounded-xl bg-accent px-4 py-3.5 text-center font-semibold text-white hover:bg-accent-hover"
                        : BOTON_CONTORNO
                    }
                  >
                    {plan.cta}
                  </a>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-3xl border-2 border-amber-300 bg-amber-50 px-8 py-9 sm:px-10">
              <div className="min-w-0 flex-[1_1_420px]">
                <p className="mb-1.5 text-sm font-bold uppercase tracking-[0.08em] text-amber-700">
                  ¿Todavía no te decides?
                </p>
                <h3 className="mb-2 text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl">
                  Tu primera clase es gratuita: conoce el método antes de decidir
                </h3>
                <p className="leading-relaxed text-slate-600">
                  Evaluamos tu nivel, te explico cómo trabajaríamos según tu objetivo y decides
                  después. Sin pagar nada y sin compromiso.
                </p>
              </div>
              <a href={WHATSAPP} className={`${BOTON_PRIMARIO} whitespace-nowrap`}>
                Quiero mi clase gratis
              </a>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="bg-teal-700 text-white">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-6 py-24 text-center">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              Deja de posponerlo. Tu próximo idioma empieza con un mensaje.
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-teal-100">
              Escríbeme, cuéntame tu objetivo y agendamos tu primera clase gratuita. Sin
              compromiso.
            </p>
            <a
              href={WHATSAPP}
              className="btn-anim inline-flex items-center gap-2.5 rounded-2xl bg-white px-7 py-4 text-[17px] font-bold text-teal-700"
            >
              <IconoWhatsApp color="#0f766e" />
              Escríbeme por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm">
          <span>
            © {new Date().getFullYear()} LearnWithA · Academia de idiomas en Carabobo,
            Venezuela
          </span>
          <span className="flex gap-5">
            <Link href="/panel" className="text-slate-300 hover:text-white">
              Acceso alumnos
            </Link>
            <a href="#faq" className="text-slate-300 hover:text-white">
              Preguntas
            </a>
          </span>
        </div>
      </footer>

      <a
        href={WHATSAPP}
        aria-label="Escríbeme por WhatsApp"
        className="btn-anim fixed bottom-6 right-6 z-40 flex h-15 w-15 items-center justify-center rounded-full bg-accent shadow-[0_10px_25px_rgba(15,23,42,0.25)] hover:bg-accent-hover"
      >
        <IconoWhatsApp color="#ffffff" size={28} />
      </a>
    </div>
  );
}
