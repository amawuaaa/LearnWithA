import { Caveat, League_Spartan } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { enlaceWhatsApp } from "@/lib/contacto";

/*
 * Landing pública de Out Loud (ruta "/").
 * Paleta de marca: azul marino (acciones en zonas claras), azul noche
 * (fondos oscuros), vino (acentos), crema (acciones en zonas oscuras y
 * fondos suaves) y grises cálidos. Tokens en app/globals.css (`ol-*`).
 */

const spartan = League_Spartan({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-spartan",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const WHATSAPP = enlaceWhatsApp();

export const SEDE = {
  nombre: "C.C. Plaza Esmeralda",
  localidad: "San Diego",
  region: "Carabobo",
  pais: "Venezuela",
  mapa: "https://www.google.com/maps/search/?api=1&query=C.C.+Plaza+Esmeralda%2C+San+Diego%2C+Carabobo",
};

const PALABRAS_FONDO = [
  { t: "Hello", x: 5, y: 10, s: 62, c: "#fcf8d4", o: 0.1, f: "flota" },
  { t: "Bonjour", x: 74, y: 7, s: 68, c: "#fcf8d4", o: 0.1, f: "flota-2" },
  { t: "Thank you", x: 40, y: 3, s: 28, c: "#ffffff", o: 0.1 },
  { t: "Merci", x: 86, y: 30, s: 44, c: "#ffffff", o: 0.08, f: "flota" },
  { t: "Let's talk", x: 2, y: 40, s: 38, c: "#fcf8d4", o: 0.08, f: "flota-2" },
  { t: "Enchantée", x: 80, y: 58, s: 40, c: "#ffffff", o: 0.08 },
  { t: "How are you?", x: 4, y: 76, s: 32, c: "#fcf8d4", o: 0.1, f: "flota" },
  { t: "À bientôt", x: 84, y: 84, s: 30, c: "#ffffff", o: 0.1, f: "flota-2" },
];

const RESENAS_PORTADA = [
  {
    texto:
      "Tiene una manera de explicar muy paciente y sus clases son prácticas e interactivas. Cada día entiendo más.",
    nombre: "José Antonio",
    detalle: "19 años · inglés",
    borde: "border-ol-navy",
  },
  {
    texto:
      "I like the dynamic educational way the classes are, they are really good and I have learned.",
    nombre: "Simon",
    detalle: "18 años · inglés",
    borde: "border-ol-vino",
  },
  {
    texto:
      "Mon expérience dans le cours de français a été incroyable. J’ai beaucoup appris.",
    nombre: "Claudia",
    detalle: "17 años · francés",
    borde: "border-ol-navy",
  },
];

const PROBLEMAS = [
  {
    titulo: "Entiendes, pero no te atreves a hablar",
    texto: "Sabes gramática y aun así te bloqueas cuando toca conversar.",
  },
  {
    titulo: "Las apps no te corrigen",
    texto: "Sumas puntos, pero nadie te dice qué pronuncias mal ni por qué.",
  },
  {
    titulo: "Grupos grandes, cero atención",
    texto:
      "En las academias tradicionales hablas cinco minutos por clase y el ritmo lo marca el grupo.",
  },
  {
    titulo: "Clases aburridas y de memoria",
    texto: "Un libro, un examen y a olvidarlo todo. Así nadie aprende a comunicarse.",
  },
];

const PILARES = [
  {
    titulo: "Comunicación real",
    texto: "Hablas desde el primer día sobre temas que te importan, y te corrijo en el momento.",
    puntos: [
      "Conversaciones sobre hobbies, noticias y tu día a día",
      "Role-plays de situaciones reales: comprar, pedir indicaciones, entrevistas",
      "Distintos acentos para entrenar el oído",
    ],
  },
  {
    titulo: "Aprendizaje activo",
    texto:
      "Dinámicas, juegos y actividades prácticas. Sin depender de un libro: usamos recursos auténticos y material propio.",
    puntos: [
      "Las 4 destrezas: hablar, escuchar, leer y escribir",
      "Juegos, canciones, trabalenguas y proyectos en grupo",
      "Videos, podcasts, películas y artículos reales",
    ],
  },
  {
    titulo: "Práctica y seguimiento",
    texto:
      "Con la plataforma Out Loud sigues practicando a tu ritmo, y yo ajusto cada clase según tu progreso.",
    puntos: [
      "Tests, vocabulario y juegos de memoria en la plataforma",
      "Evaluación continua para reforzar lo que más te cuesta",
      "Feedback constante, también a los padres en las clases de niños",
    ],
  },
];

const EDADES = [
  { titulo: "Niños", texto: "Juegos, canciones, historias y manualidades.", borde: "border-ol-navy" },
  {
    titulo: "Adolescentes",
    texto: "Temas de su interés, tecnología y proyectos en grupo.",
    borde: "border-ol-vino",
  },
  { titulo: "Adultos", texto: "Temas profesionales, viajes y cultura general.", borde: "border-ol-navy" },
];

const LOGROS = [
  {
    titulo: "A corto plazo",
    texto:
      "Más vocabulario, mejor pronunciación y confianza para responder preguntas básicas y escribir textos sencillos.",
  },
  {
    titulo: "A mediano plazo",
    texto:
      "Mantienes conversaciones, comprendes textos más complejos y expresas opiniones y sentimientos.",
  },
  {
    titulo: "A largo plazo",
    texto: "Usas el idioma con fluidez y naturalidad, y sigues aprendiendo por tu cuenta.",
  },
];

const OPCIONES_CLASES = [
  {
    titulo: "Grupales presenciales",
    texto: "Grupos de máximo 6 alumnos: aprendes con otros sin perder la atención personal.",
  },
  {
    titulo: "Personalizadas presenciales",
    texto: "Tú y tu profesora, a tu ritmo y con tus objetivos, en nuestra sede de San Diego.",
  },
  {
    titulo: "Personalizadas online",
    texto: "Lo mismo que las presenciales, por videollamada y desde cualquier lugar.",
  },
];

const PASOS = [
  {
    titulo: "Escríbeme",
    texto: "Cuéntame qué idioma quieres aprender y qué te gustaría lograr. Te respondo yo.",
  },
  { titulo: "Nos conocemos", texto: "Conversamos un rato y vemos tu nivel, sin presión ni exámenes." },
  {
    titulo: "Elegimos tu plan juntos",
    texto: "Grupal o personalizado, online o en la sede: lo que mejor se adapte a ti.",
  },
  {
    titulo: "¡Empiezas a hablar!",
    texto: "Tu primera clase y tu acceso a la plataforma Out Loud. Bienvenido(a).",
  },
];

const FUNCIONES_PLATAFORMA = [
  {
    titulo: "Tests por nivel",
    texto: "Te dicen al instante qué dominas y qué no.",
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
    texto: "Chat directo con tu profesora para resolver dudas.",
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

// Testimonios reales de alumnos (con permiso), en el idioma que estudian.
const TESTIMONIOS = [
  {
    nombre: "Camila",
    edad: 15,
    idioma: "English",
    texto:
      "The dynamics that Andrea does makes English funnier and really easy to learn. I have improved my pronunciation and especially my grammar.",
  },
  {
    nombre: "Ambar",
    edad: 17,
    idioma: "French",
    texto:
      "J’aime que le cours est personnel, parce que j’apprends rapide. Les classes sont dynamiques et différentes.",
  },
  {
    nombre: "Veruska",
    edad: 17,
    idioma: "English",
    texto:
      "I arrived without any knowledge about English. Now I can read and write easily. I recommend this amazing teacher.",
  },
  {
    nombre: "Fiorella",
    edad: 16,
    idioma: "French",
    texto:
      "Vous avez beaucoup de créativité et cela rend l’apprentissage pas ennuyeux. J’ai amélioré vachement cette année.",
  },
  {
    nombre: "Valeria",
    edad: 16,
    idioma: "English",
    texto:
      "I understand much more when people speak in English or when I read long paragraphs, something that was impossible for me before.",
  },
  {
    nombre: "Oliver",
    edad: 17,
    idioma: "English",
    texto:
      "The teacher explains very well and we speak fluent English in class. The classes are not boring and we do dynamics in English.",
  },
  {
    nombre: "Alejandro",
    edad: 15,
    idioma: "English",
    texto:
      "My motivation in every English class is to learn a lot, because I want to go to USA and know the language very well.",
  },
  {
    nombre: "Zacarías",
    edad: 14,
    idioma: "English",
    texto:
      "I like that we do different things, like talking, reading and listening. I know these classes will help me with my future.",
  },
  {
    nombre: "Sebastián",
    edad: 13,
    idioma: "English",
    texto:
      "I feel very comfortable when learning English. Sometimes it is difficult but my teacher Andrea makes everything easier.",
  },
];

export const PREGUNTAS_FRECUENTES = [
  {
    pregunta: "¿Desde qué edad pueden empezar?",
    respuesta:
      "Hay clases para niños (menores de 14 años), adolescentes y adultos, en grupo o personalizadas.",
  },
  {
    pregunta: "¿Qué niveles enseñas?",
    respuesta:
      "Inglés de A1 a C1 y francés de A1 a B2. Si ya tienes B2 o más, las clases de conversación te ayudan a ganar fluidez.",
  },
  {
    pregunta: "¿Cuánto tiempo se tarda en aprender?",
    respuesta:
      "Depende de cada persona. Como referencia, llegar de A1 a B2 lleva unos 2 años a un adulto, unos 2 años y medio a un adolescente y unos 3 años a un niño.",
  },
  {
    pregunta: "¿Dónde son las clases presenciales?",
    respuesta: `En nuestra sede del ${SEDE.nombre}, en ${SEDE.localidad}, ${SEDE.region}. Las clases personalizadas también pueden ser online.`,
  },
];

const PLANES = [
  {
    nombre: "Clases grupales",
    resumen: "Presenciales, grupos de máximo 6 alumnos.",
    precios: [
      ["1 día por semana", "$35"],
      ["2 días por semana", "$50"],
    ],
    cta: "Quiero clases grupales",
  },
  {
    nombre: "Clases personalizadas",
    resumen: "Solo tú y tu profesora, presencial u online.",
    precios: [
      ["1 día por semana", "$50"],
      ["2 días por semana", "$70"],
    ],
    cta: "Quiero clases personalizadas",
    destacado: true,
  },
];

/* ---------- Piezas reutilizables ---------- */

function Etiqueta({ children, centrada = false, clara = false }) {
  return (
    <p
      className={`mb-2.5 text-sm font-bold uppercase tracking-[0.08em] ${
        clara ? "text-ol-crema" : "text-ol-vino"
      } ${centrada ? "text-center" : ""}`}
    >
      {children}
    </p>
  );
}

function Titulo({ children, centrado = false, claro = false, className = "" }) {
  return (
    <h2
      className={`font-titulo text-3xl font-extrabold leading-[1.1] sm:text-[40px] ${
        claro ? "text-white" : "text-ol-navy"
      } ${centrado ? "mx-auto max-w-3xl text-center" : ""} ${className}`}
    >
      {children}
    </h2>
  );
}

function Icono({ children, size = 28, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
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

function IconoPin({ size = 18 }) {
  return (
    <Icono size={size}>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </Icono>
  );
}

function IconoWhatsApp({ size = 22 }) {
  return (
    <Icono size={size}>
      <path d="M21 12a9 9 0 0 1-13.4 7.9L3 21l1.2-4.4A9 9 0 1 1 21 12z" />
    </Icono>
  );
}

function TarjetaTestimonio({ t, i, oculta = false }) {
  return (
    <figure
      aria-hidden={oculta || undefined}
      className={`m-0 w-[270px] shrink-0 rounded-md p-4 ${i % 2 === 0 ? "bg-ol-navy" : "bg-ol-crema"}`}
    >
      <div className="flex h-full flex-col bg-white px-5 py-6 text-center">
        <div className="font-titulo text-[22px] font-bold text-ol-texto">Testimonials</div>
        <div className="font-manuscrita mb-3.5 text-[19px] text-ol-texto">
          from my {t.idioma} students
        </div>
        <blockquote className="flex-grow text-[15px] leading-relaxed text-ol-texto-2">
          “{t.texto}”
        </blockquote>
        <figcaption className="font-manuscrita mt-4 text-[22px] text-ol-texto">
          {t.nombre}, {t.edad} years old
        </figcaption>
      </div>
    </figure>
  );
}

/* ---------- Página ---------- */

export default function LandingPage() {
  return (
    <div
      className={`${spartan.variable} ${caveat.variable} w-full bg-white text-ol-texto`}
    >
      {/* NAV */}
      <header className="sticky top-0 z-30 border-b border-ol-borde bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <a href="#inicio" className="flex flex-col leading-none">
            <span className="font-titulo text-[28px] font-extrabold tracking-[0.01em] text-ol-navy">
              OUT LOUD
            </span>
            <span className="font-titulo text-sm font-bold text-ol-vino">
              Tu voz en otro idioma
            </span>
          </a>
          <nav
            aria-label="Principal"
            className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[15px] font-medium"
          >
            {[
              ["#sobre-mi", "Sobre mí"],
              ["#metodo", "Método"],
              ["#clases", "Clases"],
              ["#sede", "Sede"],
              ["#precios", "Precios"],
              ["#faq", "Preguntas"],
            ].map(([href, texto]) => (
              <a
                key={href}
                href={href}
                className="hidden text-ol-texto-2 hover:text-ol-navy lg:inline"
              >
                {texto}
              </a>
            ))}
            <Link href="/panel" className="font-semibold text-ol-vino hover:underline">
              Ya soy alumno →
            </Link>
            <a
              href={WHATSAPP}
              className="btn-anim hidden rounded-xl bg-ol-navy px-4 py-3 font-semibold text-white sm:inline-block"
            >
              Escríbeme por WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-[linear-gradient(160deg,#15173d_0%,#2c3070_70%,#3a3f8a_100%)]"
        >
          <div
            aria-hidden="true"
            className="font-titulo pointer-events-none absolute inset-0 overflow-hidden font-extrabold"
          >
            {PALABRAS_FONDO.map((p) => (
              <span
                key={p.t}
                className={`absolute whitespace-nowrap ${p.f ?? ""}`}
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  fontSize: `clamp(${Math.round(p.s * 0.5)}px, ${p.s / 14.4}vw, ${p.s}px)`,
                  color: p.c,
                  opacity: p.o,
                }}
              >
                {p.t}
              </span>
            ))}
          </div>

          <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pb-20 pt-20 text-center sm:pb-24 sm:pt-24">
            <p className="font-titulo mb-5 rounded-full bg-ol-vino px-4 py-2 text-[17px] font-bold text-ol-crema">
              Tu voz en otro idioma
            </p>
            <h1 className="font-titulo mb-5 text-4xl font-extrabold leading-[1.02] text-white sm:text-[62px]">
              Domina el inglés y el francés con clases a tu medida y tu propia{" "}
              <span className="text-ol-crema">plataforma de práctica</span>
            </h1>
            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-ol-suave sm:text-[19px]">
              Da igual tu edad o tu nivel: aprende a comunicarte con seguridad, en clases
              personalizadas o en grupos de máximo 6, online o presenciales. Y con la
              plataforma Out Loud sigues avanzando a tu ritmo.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP}
                className="btn-anim rounded-xl bg-ol-crema px-6 py-4 font-bold text-ol-navy"
              >
                Reserva tu primera clase
              </a>
              <a
                href="#precios"
                className="btn-anim rounded-xl border-[1.5px] border-white/60 px-6 py-4 font-semibold text-white"
              >
                Ver planes y precios
              </a>
            </div>
            <a
              href="#sede"
              className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-ol-crema underline underline-offset-4"
            >
              <IconoPin />
              Sede presencial en San Diego, Carabobo
            </a>
            <p className="mb-4 mt-8 font-bold text-ol-crema">Más de 60 alumnos desde 2019</p>
            <div className="grid w-full gap-3.5 text-left sm:grid-cols-3">
              {RESENAS_PORTADA.map((r) => (
                <figure
                  key={r.nombre}
                  className={`m-0 rounded-2xl border-t-[5px] ${r.borde} bg-white px-5 py-4 shadow-[0_16px_40px_rgba(10,12,40,0.35)]`}
                >
                  <blockquote className="mb-2.5 text-sm leading-relaxed text-ol-texto-2">
                    “{r.texto}”
                  </blockquote>
                  <figcaption className="text-[13px]">
                    <b className="text-ol-navy">{r.nombre}</b>{" "}
                    <span className="text-ol-texto-2">· {r.detalle}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE MÍ */}
        <section id="sobre-mi">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-6 py-24">
            <div className="min-w-0 flex-[1_1_300px] pb-5 pr-5">
              <Image
                src="/andrea-molina.jpg"
                alt="Andrea Molina, profesora de inglés y francés de Out Loud"
                width={900}
                height={1350}
                sizes="(min-width: 1024px) 420px, 100vw"
                className="aspect-[3/4] w-full rounded-3xl object-cover object-[center_22%] shadow-[18px_18px_0_#fcf8d4]"
              />
            </div>
            <div className="min-w-0 flex-[1.4_1_460px]">
              <Etiqueta>Tu profesora</Etiqueta>
              <h2 className="font-titulo mb-5 text-4xl font-extrabold leading-[1.08] text-ol-navy sm:text-[44px]">
                Hey hey! Soy Andrea y seré tu profe de idiomas
              </h2>
              <div className="flex flex-col gap-3.5 text-lg leading-relaxed text-ol-texto-2">
                <p>
                  Desde pequeña aprendo inglés y francés, y en mis clases te comparto todo lo
                  que he aprendido. Empecé a enseñar en septiembre de 2019, en la sala de mi
                  casa, con un pequeño grupo de niñas. Desde entonces lo disfruto cada vez más.
                </p>
                <p>
                  Mi método es dinámico, creativo y estructurado. Creo que aprender un idioma
                  no debe ser sinónimo de estrés ni de memorizar para un examen, sino de
                  herramientas reales para desenvolverte con seguridad.
                </p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2.5 text-sm font-semibold text-ol-navy">
                {[
                  "C2 en inglés y francés",
                  "Diplomado en Enseñanza del Inglés · UC (en curso)",
                  "Más de 60 alumnos desde 2019",
                ].map((x) => (
                  <li key={x} className="rounded-full bg-ol-crema px-3.5 py-2">
                    {x}
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP}
                className="btn-anim mt-7 inline-block rounded-xl bg-ol-navy px-6 py-4 font-semibold text-white"
              >
                Escríbeme y empezamos
              </a>
            </div>
          </div>
        </section>

        {/* PROBLEMA */}
        <section className="bg-ol-gris">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta centrada>¿Te suena familiar?</Etiqueta>
            <Titulo centrado className="mb-11">
              Llevas tiempo queriendo aprender un idioma, pero algo siempre se interpone
            </Titulo>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROBLEMAS.map((p) => (
                <div
                  key={p.titulo}
                  className="rounded-2xl border-l-[5px] border-ol-vino bg-white p-6 shadow-[0_10px_30px_rgba(36,38,63,0.07)]"
                >
                  <h3 className="font-titulo mb-2 text-xl font-bold text-ol-navy">{p.titulo}</h3>
                  <p className="text-[15px] leading-relaxed text-ol-texto-2">{p.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MÉTODO */}
        <section
          id="metodo"
          className="bg-[linear-gradient(180deg,#2c3070_0%,#1a1c4a_100%)] text-white"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <Etiqueta centrada clara>
              El método Out Loud
            </Etiqueta>
            <h2 className="font-titulo mx-auto mb-4 max-w-4xl text-center text-4xl font-extrabold leading-[1.06] sm:text-[46px]">
              Aprendes hablando, lo fijas practicando y avanzas porque cada clase se ajusta a
              ti
            </h2>
            <p className="mx-auto mb-12 max-w-3xl text-center text-lg leading-relaxed text-ol-suave">
              Priorizamos la comunicación real desde la primera clase: situaciones cotidianas,
              buen uso de la gramática y cero miedo a equivocarte.
            </p>
            <div className="flex flex-col gap-4">
              {PILARES.map((p, i) => (
                <div
                  key={p.titulo}
                  className="flex flex-wrap gap-x-12 gap-y-6 rounded-3xl border border-white/15 bg-white/[0.07] p-8"
                >
                  <div className="min-w-0 flex-[1_1_320px]">
                    <div className="font-titulo text-[56px] font-extrabold leading-none text-ol-crema">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="font-titulo mb-2 mt-3 text-[28px] font-extrabold">{p.titulo}</h3>
                    <p className="text-[17px] leading-relaxed text-ol-suave">{p.texto}</p>
                  </div>
                  <ul className="flex min-w-0 flex-[1_1_360px] flex-col gap-3 leading-normal">
                    {p.puntos.map((punto) => (
                      <li key={punto} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-ol-crema">
                          ✓
                        </span>
                        {punto}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-3xl bg-white p-7 text-ol-texto sm:p-9">
              <h3 className="font-titulo mb-6 text-center text-[26px] font-extrabold text-ol-navy">
                Adaptado a cada edad
              </h3>
              <div className="grid gap-4 md:grid-cols-3">
                {EDADES.map((e) => (
                  <div
                    key={e.titulo}
                    className={`rounded-2xl border-t-[5px] ${e.borde} bg-ol-crema p-5`}
                  >
                    <div className="font-titulo text-[22px] font-extrabold text-ol-vino">
                      {e.titulo}
                    </div>
                    <div className="mt-1.5 text-[15px] leading-normal text-ol-texto-2">{e.texto}</div>
                  </div>
                ))}
              </div>

              <h3 className="font-titulo mb-2 mt-10 text-center text-[26px] font-extrabold text-ol-navy">
                Lo que vas logrando, según tu nivel
              </h3>
              <p className="mb-8 text-center text-[15px] text-ol-texto-2">
                Tu camino con Out Loud, paso a paso
              </p>
              <div className="relative">
                {/* Línea horizontal (escritorio) */}
                <div className="absolute left-[16.66%] right-[16.66%] top-[19px] hidden h-2 overflow-hidden rounded-full bg-ol-borde md:block">
                  <div className="linea-ancho h-2 rounded-full bg-[linear-gradient(90deg,#2c3070,#6c242c)]" />
                </div>
                {/* Línea vertical (móvil) */}
                <div className="absolute bottom-6 left-[19px] top-6 w-2 overflow-hidden rounded-full bg-ol-borde md:hidden">
                  <div className="linea-alto w-2 rounded-full bg-[linear-gradient(180deg,#2c3070,#6c242c)]" />
                </div>
                <ol className="relative grid gap-6 md:grid-cols-3 md:gap-4">
                  {LOGROS.map((l, i) => (
                    <li
                      key={l.titulo}
                      className="flex items-start gap-4 md:flex-col md:items-center md:gap-2.5 md:text-center"
                    >
                      <span
                        className={`flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border-[3px] font-extrabold ${
                          i === 0
                            ? "border-ol-vino bg-ol-vino text-white"
                            : `border-[#d6d2c4] bg-white text-[#9a99aa] ${i === 1 ? "hito-2" : "hito-3"}`
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className="flex flex-col gap-1 md:items-center">
                        <b className="font-titulo text-xl text-ol-navy">{l.titulo}</b>
                        <span className="max-w-[260px] text-sm leading-normal text-ol-texto-2">
                          {l.texto}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* CLASES */}
        <section id="clases">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta centrada>Opciones de clases</Etiqueta>
            <Titulo centrado className="mb-3.5">
              Elige cómo quieres aprender
            </Titulo>
            <p className="mb-10 text-center text-[17px] text-ol-texto-2">
              Inglés de A1 a C1 · Francés de A1 a B2 · Niños, adolescentes y adultos
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OPCIONES_CLASES.map((c) => (
                <div
                  key={c.titulo}
                  className="rounded-2xl border border-t-[5px] border-ol-borde border-t-ol-navy p-7 shadow-[0_10px_30px_rgba(36,38,63,0.06)]"
                >
                  <h3 className="font-titulo mb-2 text-[22px] font-extrabold text-ol-navy">{c.titulo}</h3>
                  <p className="text-[15px] leading-relaxed text-ol-texto-2">{c.texto}</p>
                </div>
              ))}
              <div className="rounded-2xl bg-ol-noche p-7">
                <h3 className="font-titulo mb-2 text-[22px] font-extrabold text-ol-crema">
                  Clases de conversación
                </h3>
                <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.06em] text-ol-crema/80">
                  Nivel B2 en adelante
                </p>
                <p className="text-[15px] leading-relaxed text-ol-suave">
                  Ya entiendes y te defiendes, pero quieres soltarte. Clases solo para hablar:
                  temas de actualidad, debates y situaciones reales.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEDE */}
        <section id="sede" className="bg-ol-noche text-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-7 px-6 py-16">
            <div className="flex min-w-0 flex-[1_1_460px] items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ol-vino text-ol-crema">
                <IconoPin size={32} />
              </div>
              <div>
                <Etiqueta clara>Sede presencial</Etiqueta>
                <h2 className="font-titulo mb-2 text-4xl font-extrabold leading-[1.1]">{SEDE.nombre}</h2>
                <p className="text-[17px] leading-relaxed text-ol-suave">
                  {SEDE.localidad}, {SEDE.region}, {SEDE.pais}. Aquí damos las clases
                  presenciales, grupales y personalizadas.
                </p>
              </div>
            </div>
            <a
              href={SEDE.mapa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-anim inline-flex items-center gap-2.5 rounded-xl bg-ol-crema px-6 py-4 font-bold text-ol-noche"
            >
              <IconoPin />
              Cómo llegar
            </a>
          </div>
        </section>

        {/* CÓMO EMPEZAR */}
        <section className="bg-ol-crema">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Titulo centrado className="mb-3">
              Empezar es más fácil de lo que crees
            </Titulo>
            <p className="mb-11 text-center text-[17px] text-ol-texto-2">
              Así damos juntos los primeros pasos:
            </p>
            <ol className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {PASOS.map((p, i) => (
                <li key={p.titulo}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ol-noche text-xl font-extrabold text-ol-crema">
                    {i + 1}
                  </span>
                  <h3 className="font-titulo mb-1.5 mt-3 text-xl font-bold text-ol-navy">{p.titulo}</h3>
                  <p className="text-[15px] leading-relaxed text-ol-texto-2">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PLATAFORMA */}
        <section id="plataforma" className="bg-ol-gris">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Titulo centrado className="mb-4">
              Acerca de la plataforma
            </Titulo>
            <p className="mx-auto mb-12 max-w-2xl text-center text-lg leading-relaxed text-ol-texto-2">
              Cada alumno tiene su propio usuario en la plataforma Out Loud: tests, vocabulario,
              juegos y su progreso, en un solo lugar y desde el móvil o el ordenador.
            </p>

            <div
              aria-hidden="true"
              className="mx-auto mb-14 max-w-4xl overflow-hidden rounded-2xl border border-ol-borde bg-white shadow-[0_24px_60px_rgba(44,48,112,0.12)]"
            >
              <div className="flex gap-1.5 border-b border-ol-borde bg-ol-gris px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#d6d2c4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#d6d2c4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#d6d2c4]" />
              </div>
              <div className="flex">
                <div className="hidden w-40 flex-col gap-3 bg-ol-navy px-4 py-5 text-sm text-ol-crema sm:flex">
                  <b className="font-titulo mb-1.5 text-base text-white">OUT LOUD</b>
                  <b className="text-white">Inicio</b>
                  <span>Calendario</span>
                  <span>Mensajes</span>
                  <span>Tests</span>
                  <span>Memoria</span>
                  <span>Vocabulario</span>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-4 p-5 sm:p-7">
                  <div className="font-titulo text-[22px] font-extrabold text-ol-navy">Hola, María</div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-ol-crema p-3.5">
                      <div className="text-xs text-ol-vino">Próxima clase</div>
                      <div className="font-bold">Martes · 6:00 pm</div>
                    </div>
                    <div className="rounded-2xl bg-[#f4f2ea] p-3.5">
                      <div className="text-xs text-ol-texto-2">Nivel</div>
                      <div className="font-bold">B1</div>
                    </div>
                    <div className="rounded-2xl bg-[#f4f2ea] p-3.5">
                      <div className="text-xs text-ol-texto-2">Mensajes nuevos</div>
                      <div className="font-bold">2</div>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#f4f2ea] p-3.5">
                    <div className="mb-2 text-xs text-ol-texto-2">Tests completados esta semana</div>
                    <div className="h-2.5 rounded-full bg-ol-borde">
                      <div className="h-2.5 w-[68%] rounded-full bg-ol-vino" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FUNCIONES_PLATAFORMA.map((f) => (
                <div
                  key={f.titulo}
                  className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(36,38,63,0.07)]"
                >
                  <Icono className="text-ol-vino">{f.icono}</Icono>
                  <h3 className="font-titulo mb-1.5 mt-3 text-xl font-bold text-ol-navy">{f.titulo}</h3>
                  <p className="text-[15px] leading-relaxed text-ol-texto-2">{f.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIOS */}
        <section className="bg-[linear-gradient(180deg,#6c242c_0%,#4a161c_100%)]">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Titulo centrado claro className="mb-2.5">
              Testimonios que me recuerdan por qué lo hago
            </Titulo>
            <p className="mb-9 text-center text-ol-crema">
              Palabras de mis alumnos, en el idioma que aprenden.
            </p>
            <div className="carrusel-marco -mx-6 overflow-hidden px-6">
              <div className="carrusel flex w-max gap-[18px] pb-4 pt-1">
                {TESTIMONIOS.map((t, i) => (
                  <TarjetaTestimonio key={t.nombre} t={t} i={i} />
                ))}
                {/* Copia para que el bucle sea continuo (oculta a lectores de pantalla). */}
                {TESTIMONIOS.map((t, i) => (
                  <TarjetaTestimonio key={`${t.nombre}-copia`} t={t} i={i} oculta />
                ))}
              </div>
            </div>
            <p className="font-titulo mt-9 text-center text-2xl font-bold text-ol-crema sm:text-[28px]">
              Un testimonio más podría ser el tuyo. ¿Listo(a) para escribirlo?
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq">
          <div className="mx-auto max-w-3xl px-6 py-24">
            <Titulo centrado className="mb-9">
              Preguntas frecuentes
            </Titulo>
            <div className="flex flex-col gap-3">
              {PREGUNTAS_FRECUENTES.map((p) => (
                <details key={p.pregunta} className="faq rounded-2xl border border-ol-borde px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-ol-navy">
                    {p.pregunta}
                    <svg
                      className="flecha shrink-0 text-ol-vino"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ol-texto-2">{p.respuesta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* PRECIOS */}
        <section id="precios" className="bg-ol-crema">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <Etiqueta centrada>Precios para nuevos ingresos</Etiqueta>
            <Titulo centrado className="mb-3">
              Un plan para cada ritmo
            </Titulo>
            <p className="mb-10 text-center text-ol-texto-2">
              El mismo precio para niños, adolescentes y adultos. Mensualidad en USD.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {PLANES.map((plan) => (
                <div
                  key={plan.nombre}
                  className={`flex flex-col gap-3.5 rounded-3xl p-8 ${
                    plan.destacado
                      ? "bg-ol-noche text-white shadow-[0_20px_50px_rgba(26,28,74,0.35)]"
                      : "bg-white shadow-[0_10px_30px_rgba(36,38,63,0.08)]"
                  }`}
                >
                  <h3
                    className={`font-titulo text-[26px] font-extrabold ${
                      plan.destacado ? "text-ol-crema" : "text-ol-navy"
                    }`}
                  >
                    {plan.nombre}
                  </h3>
                  <p className={`text-[15px] ${plan.destacado ? "text-ol-suave" : "text-ol-texto-2"}`}>
                    {plan.resumen}
                  </p>
                  {plan.precios.map(([frecuencia, precio]) => (
                    <div
                      key={frecuencia}
                      className={`flex items-baseline justify-between border-t pt-3.5 ${
                        plan.destacado ? "border-white/15" : "border-ol-borde"
                      }`}
                    >
                      <span>{frecuencia}</span>
                      <span>
                        <b className={`text-[34px] ${plan.destacado ? "text-white" : "text-ol-navy"}`}>
                          {precio}
                        </b>{" "}
                        <span className={plan.destacado ? "text-ol-suave" : "text-ol-texto-2"}>/ mes</span>
                      </span>
                    </div>
                  ))}
                  <a
                    href={WHATSAPP}
                    className={`btn-anim mt-2 rounded-xl px-4 py-3.5 text-center font-semibold ${
                      plan.destacado
                        ? "bg-ol-crema text-ol-noche"
                        : "border-[1.5px] border-ol-navy text-ol-navy"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="bg-ol-vino text-white">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 py-24 text-center">
            <h2 className="font-titulo text-4xl font-extrabold leading-[1.05] sm:text-5xl">
              Tu nuevo idioma empieza con un solo mensaje
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-[#f3e6d8]">
              Escríbeme, cuéntame tu objetivo y buscamos la clase que mejor se adapte a ti.
            </p>
            <a
              href={WHATSAPP}
              className="btn-anim inline-flex items-center gap-2.5 rounded-2xl bg-ol-crema px-7 py-4 text-[17px] font-bold text-ol-navy"
            >
              <IconoWhatsApp />
              Escríbeme por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-ol-carbon text-[#a9aabd]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm">
          <span>
            © {new Date().getFullYear()} Out Loud · Academia de idiomas en {SEDE.localidad},{" "}
            {SEDE.region}, {SEDE.pais}
          </span>
          <span className="flex flex-wrap gap-x-4 gap-y-2">
            <span>
              Sígueme como <b className="text-white">Learn with A</b>
            </span>
            <Link href="/panel" className="text-white hover:underline">
              Acceso alumnos
            </Link>
          </span>
        </div>
      </footer>

      <a
        href={WHATSAPP}
        aria-label="Escríbeme por WhatsApp"
        className="btn-anim fixed bottom-6 right-6 z-40 flex h-15 w-15 items-center justify-center rounded-full bg-ol-navy text-white shadow-[0_10px_25px_rgba(15,23,42,0.3)]"
      >
        <IconoWhatsApp size={28} />
      </a>
    </div>
  );
}
