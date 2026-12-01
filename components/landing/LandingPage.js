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
    titulo: "Clases a tu medida",
    texto:
      "Contenido según tu nivel y tu objetivo: trabajo, viaje, estudios o emigrar. Hablas desde la primera clase y te corrijo en el momento.",
  },
  {
    titulo: "Práctica entre clases",
    texto:
      "Tests, vocabulario y juegos en tu propia plataforma, con el material que vimos juntas. Diez minutos al día bastan para no olvidar.",
  },
  {
    titulo: "Progreso que se ve",
    texto:
      "Tu nivel, tus resultados y tus próximas clases siempre a la vista, y un chat directo conmigo para cualquier duda.",
  },
];

const PASOS = [
  {
    titulo: "Escríbeme por WhatsApp",
    texto: "Cuéntame qué idioma quieres aprender y para qué lo necesitas.",
  },
  {
    titulo: "Clase de prueba",
    texto: "Nos conocemos, evaluamos tu nivel y ves cómo son mis clases.",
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

const PUBLICOS = [
  {
    titulo: "Profesionales",
    texto:
      "Que quieren acceder a trabajos remotos, entrevistas en inglés o clientes internacionales.",
  },
  {
    titulo: "Quienes van a emigrar o viajar",
    texto:
      "Inglés para EE. UU. o Reino Unido, francés para Francia o Canadá. Llega preparado.",
  },
  {
    titulo: "Estudiantes",
    texto:
      "Que necesitan un idioma para la universidad, una beca o un examen oficial.",
  },
  {
    titulo: "Quien empieza de cero",
    texto:
      "Sin vergüenza y sin prisa: avanzamos a tu ritmo, en español cuando haga falta.",
  },
];

const MODALIDADES = [
  {
    titulo: "Online",
    texto:
      "Por videollamada, desde cualquier ciudad o país. La modalidad que eligen la mayoría de mis alumnos.",
    icono: (
      <>
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
  },
  {
    titulo: "Presencial",
    texto:
      "En nuestra sede en [CIUDAD], estado Carabobo. Ideal si prefieres el contacto cara a cara.",
    icono: (
      <>
        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
  {
    titulo: "Inglés y francés",
    texto:
      "Todos los niveles, de principiante a avanzado. También preparación para exámenes y para el trabajo.",
    icono: (
      <>
        <path d="M4 5h16M4 12h10M4 19h7" />
        <path d="M17 15l2 2 4-4" />
      </>
    ),
  },
];

const FUNCIONES_PLATAFORMA = [
  ["Tests", "de evaluación por nivel"],
  ["Vocabulario", "con lecciones"],
  ["Juegos", "de memoria para repasar"],
  ["Calendario", "de tus clases"],
  ["Chat", "directo con tu profesora"],
  ["Progreso", "visible en todo momento"],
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
      "Depende de tu punto de partida y de cuánto practiques. En la clase de prueba definimos un objetivo concreto y en la plataforma ves tu progreso semana a semana.",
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
            <a href="#metodo" className="hidden text-slate-600 hover:text-slate-900 lg:inline">
              Método
            </a>
            <a href="#sobre-mi" className="hidden text-slate-600 hover:text-slate-900 lg:inline">
              Sobre mí
            </a>
            <a href="#clases" className="hidden text-slate-600 hover:text-slate-900 lg:inline">
              Clases
            </a>
            <a href="#precios" className="hidden text-slate-600 hover:text-slate-900 md:inline">
              Precios
            </a>
            <a href="#faq" className="hidden text-slate-600 hover:text-slate-900 lg:inline">
              Preguntas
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

          <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pb-28 pt-24 text-center sm:pt-32">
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
                Reserva tu clase de prueba
              </a>
              <a href="#precios" className={BOTON_SECUNDARIO}>
                Ver planes y precios
              </a>
            </div>
            <p className="mt-7 text-[15px] text-slate-600">
              <b className="text-slate-900">[X] alumnos</b> ya aprenden con Andrea ·
              Inglés y francés · Todos los niveles
            </p>
          </div>
        </section>

        {/* PROBLEMA */}
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta centrada>¿Te suena familiar?</Etiqueta>
            <Titulo centrado className="mb-12">
              Llevas tiempo queriendo aprender un idioma, pero algo siempre se interpone
            </Titulo>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROBLEMAS.map((p) => (
                <div key={p.titulo} className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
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
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta centrada clara>
              El método LearnWithA
            </Etiqueta>
            <Titulo centrado className="mb-4">
              Clases en vivo + práctica diaria + seguimiento real
            </Titulo>
            <p className="mx-auto mb-12 max-w-2xl text-center text-lg leading-relaxed text-teal-100">
              Lo mejor de una profesora particular y lo mejor de una app, en un solo lugar.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {PILARES.map((p, i) => (
                <div key={p.titulo} className="rounded-2xl border border-white/20 bg-white/10 p-8">
                  <div className="text-5xl font-extrabold leading-none text-amber-300">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mb-2 mt-4 text-xl font-bold">{p.titulo}</h3>
                  <p className="leading-relaxed text-teal-100">{p.texto}</p>
                </div>
              ))}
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

        {/* PARA QUIÉN */}
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta>¿Para quién es?</Etiqueta>
            <Titulo className="mb-10 max-w-3xl">
              Para quien necesita el idioma de verdad, no solo para pasar un examen
            </Titulo>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PUBLICOS.map((p) => (
                <div key={p.titulo} className="rounded-2xl border border-amber-200 bg-amber-50 p-7">
                  <h3 className="mb-2 text-lg font-bold">{p.titulo}</h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">{p.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLASES */}
        <section id="clases">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta>Clases</Etiqueta>
            <Titulo className="mb-10">Elige cómo quieres aprender</Titulo>
            <div className="grid gap-6 md:grid-cols-3">
              {MODALIDADES.map((m) => (
                <div key={m.titulo} className="rounded-2xl border border-slate-200 bg-white p-8">
                  <Icono color="#0d9488" size={32}>
                    {m.icono}
                  </Icono>
                  <h3 className="mb-2 mt-4 text-xl font-bold">{m.titulo}</h3>
                  <p className="leading-relaxed text-slate-600">{m.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PLATAFORMA */}
        <section id="plataforma" className="bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-6 py-24">
            <div className="min-w-0 flex-[1_1_420px]">
              <Etiqueta>Plataforma propia</Etiqueta>
              <Titulo className="mb-4">Tus clases no terminan cuando se corta la llamada</Titulo>
              <p className="mb-7 text-lg leading-relaxed text-slate-600">
                Cada alumno tiene acceso a LearnWithA, una plataforma hecha a medida para
                practicar y seguir su progreso.
              </p>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {FUNCIONES_PLATAFORMA.map(([nombre, detalle]) => (
                  <li key={nombre} className="flex gap-2.5">
                    <span aria-hidden="true" className="font-extrabold text-amber-600">
                      ✓
                    </span>
                    <span>
                      <b>{nombre}</b> {detalle}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 flex-[1_1_440px]" aria-hidden="true">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.10)]">
                <div className="flex gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                </div>
                <div className="flex">
                  <div className="flex w-28 flex-col gap-2.5 bg-teal-700 px-3 py-4 text-xs text-teal-100">
                    <b className="text-white">Inicio</b>
                    <span>Tests</span>
                    <span>Vocabulario</span>
                    <span>Memoria</span>
                    <span>Calendario</span>
                    <span>Mensajes</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="text-[15px] font-bold">Hola, María</div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl bg-teal-100 p-3">
                        <div className="text-[11px] text-teal-800">Próxima clase</div>
                        <div className="text-sm font-bold">Martes · 6:00 pm</div>
                      </div>
                      <div className="rounded-xl bg-slate-100 p-3">
                        <div className="text-[11px] text-slate-600">Nivel</div>
                        <div className="text-sm font-bold">B1</div>
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-100 p-3">
                      <div className="mb-2 text-[11px] text-slate-600">Tests completados</div>
                      <div className="h-2 rounded-full bg-slate-200">
                        <div className="h-2 w-[68%] rounded-full bg-accent" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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

        {/* SOBRE MÍ */}
        <section id="sobre-mi">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-6 py-24">
            <div className="min-w-0 flex-[1_1_320px]">
              <div className="flex aspect-[4/5] items-center justify-center rounded-3xl bg-slate-200 font-medium text-slate-500">
                [FOTO DE ANDREA]
              </div>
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
                Agenda tu clase de prueba conmigo
              </a>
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
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 px-7 py-6">
                <Icono color="#b45309" className="shrink-0">
                  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                  <path d="M9 12l2 2 4-4" />
                </Icono>
                <div>
                  <b className="mb-1 block">Empieza sin riesgo</b>
                  <span className="text-[15px] leading-relaxed text-slate-600">
                    Tu primera clase es de prueba: si no te convence, no te comprometes a
                    nada. [CONFIRMAR CONDICIONES]
                  </span>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-7 py-6">
                <b className="mb-2 block">Formas de pago</b>
                <span className="text-[15px] leading-loose text-slate-600">
                  Pago Móvil · Zelle · Transferencia · C2P · Débito Inmediato
                  <br />
                  Precios en USD, pagas en bolívares a tasa BCV si lo prefieres.
                </span>
              </div>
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

        {/* CONTACTO */}
        <section id="contacto" className="bg-teal-700 text-white">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-6 py-24 text-center">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              Deja de posponerlo. Tu próximo idioma empieza con un mensaje.
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-teal-100">
              Escríbeme, cuéntame tu objetivo y agendamos tu clase de prueba. Sin
              compromiso.
            </p>
            <a
              href={WHATSAPP}
              className="btn-anim inline-flex items-center gap-2.5 rounded-2xl bg-white px-7 py-4 text-[17px] font-bold text-teal-700"
            >
              <IconoWhatsApp color="#0f766e" />
              Escríbeme por WhatsApp
            </a>
            <p className="text-sm text-teal-200">
              Cupos limitados para dar atención personalizada · [INSTAGRAM] · [DIRECCIÓN
              DE LA SEDE]
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm">
          <span>
            © {new Date().getFullYear()} LearnWithA · Clases de inglés y francés online y
            en Carabobo, Venezuela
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
