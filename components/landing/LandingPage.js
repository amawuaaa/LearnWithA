import { Caveat, League_Spartan } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { enlaceWhatsApp } from "@/lib/contacto";

/*
 * Landing pública de Out Loud (ruta "/"). La protagonista es la academia y su
 * programa propio; Andrea aparece como fundadora y directora académica.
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
  horario: "12:00 p. m. a 8:00 p. m.",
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

const DATOS_ACADEMIA = [
  { valor: "2019", texto: "Formando alumnos desde" },
  { valor: "+60", texto: "Alumnos formados, presencial y online" },
  { valor: "Método", texto: "Programa propio, práctico y progresivo" },
];

const CREDENCIALES = [
  "Licenciada en Mercadeo",
  "Especialización en Enseñanza del Inglés como Lengua Extranjera · Universidad de Carabobo (en curso)",
  "TEFL Certified (certificación internacional en enseñanza del inglés)",
];

// Duración estimada del programa regular según la edad (datos de la academia).
const DURACION = [
  {
    edad: "Adultos",
    horas: "700–820 h",
    b2: { desde: 21, hasta: 25, texto: "~2 años" },
    c1: { desde: 30, hasta: 35, texto: "~2,5 a 3 años" },
  },
  {
    edad: "Adolescentes",
    horas: "750–870 h",
    b2: { desde: 29, hasta: 33, texto: "~2,5 años" },
    c1: { desde: 40, hasta: 45, texto: "~3,5 años" },
  },
  {
    edad: "Niños",
    horas: "800–940 h",
    b2: { desde: 36, hasta: 44, texto: "~3 a 3,5 años" },
    c1: { desde: 50, hasta: 60, texto: "~4 a 5 años" },
  },
];

const PROGRAMAS = [
  {
    nombre: "Business English",
    para: "Para profesionales · Desde A2 / B1",
    lema: "Comunícate con seguridad y soltura en el mundo profesional.",
    fondo: "bg-ol-noche",
    formato: [
      ["3 meses", "ampliable a 6 (fase avanzada)"],
      ["2 días por semana", "sesiones de 1 h 30 min"],
    ],
    incluye: [
      "Diagnóstico inicial según tus metas laborales",
      "Vocabulario corporativo, atención al cliente y proyectos",
      "Correos, reportes, resúmenes y propuestas",
      "Reuniones, presentaciones, elevator pitch, entrevistas y llamadas",
      "Negociación y trato con clientes y equipos internacionales",
      "Distintos acentos y casos prácticos reales",
    ],
    extra: {
      titulo: "Fase avanzada (hasta 6 meses):",
      texto:
        "liderazgo, presentaciones de alto impacto, discusiones estratégicas y fluidez ejecutiva.",
    },
    precios: [
      ["Grupal (máx. 8)", "$70"],
      ["Personalizado (1 a 1)", "$90"],
    ],
    periodo: "/ mes",
    cta: "Quiero Business English",
  },
  {
    nombre: "Preparación TOEFL iBT",
    para: "Para estudiar o trabajar fuera · Desde B1+ / B2",
    lema: "Alcanza el puntaje que necesitas para estudiar o trabajar en el exterior.",
    fondo: "bg-ol-vino",
    formato: [
      ["6 semanas", "12 sesiones intensivas"],
      ["2 días por semana", "sesiones de 1 h 30 min"],
    ],
    incluye: [
      "Diagnóstico detallado por habilidad",
      "Estrategias y manejo del tiempo: Reading, Listening, Speaking y Writing",
      "Simulacros cronometrados tipo examen real",
      "Feedback personalizado de tus ensayos y respuestas orales",
      "Material especializado y acceso completo a la plataforma Out Loud",
    ],
    precios: [
      ["Grupal (máx. 8)", "$120"],
      ["Personalizado (1 a 1)", "$180"],
    ],
    periodo: "programa",
    cta: "Quiero preparar el TOEFL",
  },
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
    texto: "Hablas desde el primer día sobre temas que te importan, y te corregimos en el momento.",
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
      "Con la plataforma Out Loud sigues practicando a tu ritmo, y ajustamos cada clase según tu progreso.",
    puntos: [
      "Tests, vocabulario y juegos de memoria en la plataforma",
      "Evaluación continua para reforzar lo que más te cuesta",
      "Feedback constante, también a los padres en las clases de niños",
    ],
  },
];

const EDADES = [
  { titulo: "Niños", texto: "Juegos, canciones e historias.", borde: "border-ol-navy" },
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
    texto:
      "Grupos reducidos de máximo 8 alumnos: practicas conversación real sin perder la atención personalizada.",
  },
];

const PASOS = [
  { titulo: "Escríbenos", texto: "Cuéntanos qué idioma quieres aprender y qué te gustaría lograr." },
  { titulo: "Diagnóstico inicial", texto: "Conversamos y vemos tu punto de partida, sin presión." },
  {
    titulo: "Elegimos tu programa",
    texto: "Regular o especializado, grupal o 1 a 1, online o en la sede.",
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
    texto: "Chat directo con tu profesor para resolver dudas.",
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
    pregunta: "¿Qué idiomas y niveles ofrecen?",
    respuesta:
      "Hoy ofrecemos inglés de A1 a C1 y francés de A1 a B2, además de los programas especializados de Business English y preparación TOEFL iBT.",
  },
  {
    pregunta: "¿Desde qué edad se puede empezar?",
    respuesta: "Desde los 5 años. Hay grupos para niños, adolescentes y adultos.",
  },
  {
    pregunta: "¿Cuánto tiempo se tarda en aprender?",
    respuesta:
      "Depende de cada persona. Como referencia, llegar de A1 a B2 lleva de 21 a 25 meses a un adulto, de 29 a 33 a un adolescente y de 36 a 44 a un niño. Los programas especializados tienen una duración fija.",
  },
  {
    pregunta: "¿Qué diferencia hay entre el programa regular y los especializados?",
    respuesta:
      "El regular te lleva a dominar el idioma nivel a nivel. Los especializados son intensivos y apuntan a una meta concreta: comunicarte en el trabajo (Business English) o aprobar el TOEFL iBT.",
  },
  {
    pregunta: "¿Dónde son las clases presenciales?",
    respuesta: `En nuestra sede del ${SEDE.nombre}, en ${SEDE.localidad}, ${SEDE.region}. Los programas especializados también pueden hacerse online.`,
  },
  {
    pregunta: "¿En qué horario son las clases?",
    respuesta: `Los horarios de las clases se acuerdan con tu profesor según tu disponibilidad. Nuestro horario de atención es de ${SEDE.horario}.`,
  },
  {
    pregunta: "¿Los materiales tienen un costo adicional?",
    respuesta: "No. Los materiales del curso están cubiertos por la academia.",
  },
];

const PLAN_REGULAR = {
  nombre: "Clases grupales",
  resumen: "Presenciales, grupos reducidos de máximo 8 alumnos.",
  precios: [
    ["1 día por semana", "$35"],
    ["2 días por semana", "$50"],
  ],
  cta: "Quiero empezar",
};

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

function IconoReloj({ size = 18 }) {
  return (
    <Icono size={size}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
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
              ["#academia", "Out Loud"],
              ["#metodo", "Método"],
              ["#programas", "Programas"],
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
              Escríbenos por WhatsApp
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
              Academia de idiomas · Presencial y online
            </p>
            <h1 className="font-titulo mb-5 text-4xl font-extrabold leading-[1.02] text-white sm:text-[62px]">
              El programa de idiomas que te hace{" "}
              <span className="text-ol-crema">hablar con seguridad</span> desde el primer día
            </h1>
            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-ol-suave sm:text-[19px]">
              En Out Loud no compras clases sueltas: sigues un programa propio, práctico y
              progresivo que te lleva paso a paso a comunicarte de verdad. Da igual tu edad o tu
              nivel, en nuestra sede de San Diego u online, y con la plataforma Out Loud para
              seguir avanzando.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP}
                className="btn-anim rounded-xl bg-ol-crema px-6 py-4 font-bold text-ol-navy"
              >
                Reserva tu primera clase
              </a>
              <a
                href="#programas"
                className="btn-anim rounded-xl border-[1.5px] border-white/60 px-6 py-4 font-semibold text-white"
              >
                Conoce los programas
              </a>
            </div>
            <a
              href="#sede"
              className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-ol-crema underline underline-offset-4"
            >
              <IconoPin />
              Sede presencial en San Diego, Carabobo
            </a>
            <p className="mb-4 mt-8 font-bold text-ol-crema">Más de 60 alumnos formados desde 2019</p>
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

        {/* OUT LOUD (LA ACADEMIA) */}
        <section id="academia">
          <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-12 px-6 py-24">
            <div className="min-w-0 flex-[1.3_1_480px]">
              <Etiqueta>Out Loud</Etiqueta>
              <h2 className="font-titulo mb-5 text-4xl font-extrabold leading-[1.08] text-ol-navy sm:text-[44px]">
                Una academia diseñada para que hables con seguridad desde el primer día
              </h2>
              <div className="flex flex-col gap-3.5 text-lg leading-relaxed text-ol-texto-2">
                <p>
                  Out Loud nació en septiembre de 2019 en la sala de una casa, con una misión
                  clara: transformar la forma en que aprendemos idiomas. Hoy, desde nuestra sede
                  en el {SEDE.nombre} ({SEDE.localidad}, {SEDE.region}) y nuestra plataforma
                  digital, acompañamos a niños, adolescentes y adultos a dominar idiomas con un
                  método propio y práctico.
                </p>
                <p>
                  Creemos que aprender un idioma no se trata de memorizar reglas para un examen,
                  sino de ganar herramientas reales para comunicarte.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {DATOS_ACADEMIA.map((d) => (
                  <div key={d.valor} className="rounded-2xl bg-ol-crema px-5 py-4">
                    <dt className="font-titulo text-[34px] font-extrabold leading-none text-ol-navy">
                      {d.valor}
                    </dt>
                    <dd className="mt-1.5 text-sm text-ol-texto-2">{d.texto}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside className="min-w-0 flex-[1_1_340px] rounded-3xl bg-ol-gris p-7 shadow-[0_10px_30px_rgba(36,38,63,0.07)]">
              <div className="mb-4 flex items-center gap-4">
                <Image
                  src="/andrea-molina.jpg"
                  alt="Andrea Molina, fundadora y directora académica de Out Loud"
                  width={192}
                  height={192}
                  className="h-24 w-24 shrink-0 rounded-full border-4 border-white object-cover object-[center_18%] shadow-[0_6px_18px_rgba(36,38,63,0.15)]"
                />
                <div>
                  <div className="font-titulo text-2xl font-extrabold leading-tight text-ol-navy">
                    Andrea Molina
                  </div>
                  <div className="mt-1 text-sm font-bold text-ol-vino">
                    Fundadora y directora académica
                  </div>
                </div>
              </div>
              <p className="mb-4 text-[15px] leading-relaxed text-ol-texto-2">
                Lidera la metodología de Out Loud y la selección del equipo docente, para que cada
                clase mantenga la calidad, la calidez y el dinamismo que nos caracterizan.
              </p>
              <ul className="flex flex-col gap-2.5 text-sm leading-normal text-ol-texto">
                {CREDENCIALES.map((c) => (
                  <li key={c} className="flex gap-2.5">
                    <span aria-hidden="true" className="font-extrabold text-ol-vino">
                      ✓
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </aside>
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


              <div className="mt-9 rounded-2xl border-2 border-ol-navy bg-white p-6 sm:p-7">
                <Etiqueta>Duración estimada del programa</Etiqueta>
                <h4 className="font-titulo mb-1.5 text-2xl font-extrabold text-ol-navy">
                  Cada edad aprende a su propio ritmo
                </h4>
                <p className="mb-4 text-[15px] leading-relaxed text-ol-texto-2">
                  Por eso el programa tiene una duración distinta para niños, adolescentes y
                  adultos.
                </p>
                <div className="mb-1.5 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-5 rounded-full bg-ol-navy" />
                    <b>Fluidez funcional</b> (A1 → B2)
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-5 rounded-full bg-ol-vino" />
                    <b>Dominio profesional</b> (A1 → C1)
                  </span>
                </div>
                {DURACION.map((d) => (
                  <div
                    key={d.edad}
                    className="grid gap-3 border-t border-ol-borde py-4 md:grid-cols-[150px_minmax(0,1fr)] md:items-center md:gap-5"
                  >
                    <div>
                      <div className="font-titulo text-[22px] font-extrabold text-ol-vino">{d.edad}</div>
                      <div className="text-[13px] text-ol-texto-2">{d.horas} en total</div>
                    </div>
                    <div className="flex flex-col gap-2.5">
                      {[
                        { tramo: d.b2, color: "bg-ol-navy", tenue: "bg-ol-navy/20" },
                        { tramo: d.c1, color: "bg-ol-vino", tenue: "bg-ol-vino/20" },
                      ].map(({ tramo, color, tenue }) => (
                        <div
                          key={tramo.texto}
                          className="grid gap-1.5 sm:grid-cols-[minmax(0,1fr)_190px] sm:items-center sm:gap-3.5"
                        >
                          <div className="relative h-3.5 rounded-full bg-ol-gris">
                            <div
                              className={`absolute inset-y-0 left-0 rounded-l-full ${tenue}`}
                              style={{ width: `${(tramo.desde / 60) * 100}%` }}
                            />
                            <div
                              className={`absolute inset-y-0 rounded-full ${color}`}
                              style={{
                                left: `${(tramo.desde / 60) * 100}%`,
                                width: `${((tramo.hasta - tramo.desde) / 60) * 100}%`,
                              }}
                            />
                          </div>
                          <div className="text-sm">
                            <b>
                              {tramo.desde}–{tramo.hasta} meses
                            </b>{" "}
                            <span className="text-ol-texto-2">({tramo.texto})</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <p className="mt-3 text-[13px] leading-normal text-ol-texto-2">
                  Escala de 0 a 5 años. La duración final depende del avance de cada persona. El
                  nivel C1 aplica a inglés; en francés el programa llega hasta B2.
                </p>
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
            <Etiqueta centrada>Programa regular</Etiqueta>
            <Titulo centrado className="mb-3.5">
              Aprende un idioma de principio a fin
            </Titulo>
            <p className="mb-10 text-center text-[17px] text-ol-texto-2">
              Hoy: inglés de A1 a C1 y francés de A1 a B2 · Para niños, adolescentes y adultos
            </p>
            <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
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

        {/* PROGRAMAS ESPECIALIZADOS */}
        <section id="programas" className="bg-ol-gris">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Etiqueta centrada>Programas especializados</Etiqueta>
            <Titulo centrado className="mb-3.5">
              Para metas concretas: tu trabajo o tu examen
            </Titulo>
            <p className="mx-auto mb-11 max-w-2xl text-center text-[17px] text-ol-texto-2">
              Programas intensivos, con objetivos, duración y resultados claros. Presenciales en
              San Diego u online.
            </p>
            <div className="grid items-stretch gap-6 lg:grid-cols-2">
              {PROGRAMAS.map((p) => (
                <article
                  key={p.nombre}
                  className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_14px_40px_rgba(36,38,63,0.09)]"
                >
                  <div className={`px-8 py-7 text-white ${p.fondo}`}>
                    <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-ol-crema">
                      {p.para}
                    </div>
                    <h3 className="font-titulo mb-2 mt-2 text-[32px] font-extrabold leading-none">
                      {p.nombre}
                    </h3>
                    <p className="leading-relaxed text-white/80">{p.lema}</p>
                  </div>
                  <div className="flex flex-grow flex-col gap-4 px-8 py-6">
                    <div className="grid grid-cols-2 gap-2.5 text-sm">
                      {p.formato.map(([dato, detalle]) => (
                        <div key={dato} className="rounded-xl bg-ol-crema px-3.5 py-3">
                          <b className="text-ol-navy">{dato}</b>
                          <br />
                          <span className="text-ol-texto-2">{detalle}</span>
                        </div>
                      ))}
                    </div>
                    <ul className="flex flex-col gap-2 text-[15px] leading-normal">
                      {p.incluye.map((x) => (
                        <li key={x} className="flex gap-2.5">
                          <span aria-hidden="true" className="font-extrabold text-ol-vino">
                            ✓
                          </span>
                          {x}
                        </li>
                      ))}
                    </ul>
                    {p.extra && (
                      <p className="text-sm leading-normal text-ol-texto-2">
                        <b className="text-ol-navy">{p.extra.titulo}</b> {p.extra.texto}
                      </p>
                    )}
                    <div className="mt-auto grid grid-cols-2 gap-3 border-t border-ol-borde pt-4">
                      {p.precios.map(([modalidad, precio]) => (
                        <div key={modalidad}>
                          <div className="text-[13px] text-ol-texto-2">{modalidad}</div>
                          <b className="text-[28px] text-ol-navy">{precio}</b>{" "}
                          <span className="text-ol-texto-2">{p.periodo}</span>
                        </div>
                      ))}
                    </div>
                    <a
                      href={WHATSAPP}
                      className="btn-anim rounded-xl bg-ol-navy px-4 py-3.5 text-center font-semibold text-white"
                    >
                      {p.cta}
                    </a>
                  </div>
                </article>
              ))}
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
                  presenciales de la academia.
                </p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-ol-crema/10 px-3.5 py-2 text-[15px] font-semibold text-ol-crema">
                  <IconoReloj />
                  Horario de atención: {SEDE.horario}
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
              Testimonios que nos recuerdan por qué lo hacemos
            </Titulo>
            <p className="mb-9 text-center text-ol-crema">
              Palabras de nuestros alumnos, en el idioma que aprenden.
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
            <Etiqueta centrada>Precios del programa regular · Nuevos ingresos</Etiqueta>
            <Titulo centrado className="mb-3">
              Un plan para cada ritmo
            </Titulo>
            <p className="mb-10 text-center text-ol-texto-2">
              El mismo precio para niños, adolescentes y adultos. Mensualidad en USD.{" "}
              <b className="text-ol-navy">Materiales incluidos.</b>
            </p>
            <div className="mx-auto flex max-w-lg flex-col gap-3.5 rounded-3xl border-t-[6px] border-ol-navy bg-white p-8 shadow-[0_10px_30px_rgba(36,38,63,0.08)]">
              <h3 className="font-titulo text-[26px] font-extrabold text-ol-navy">{PLAN_REGULAR.nombre}</h3>
              <p className="text-[15px] text-ol-texto-2">{PLAN_REGULAR.resumen}</p>
              {PLAN_REGULAR.precios.map(([frecuencia, precio]) => (
                <div
                  key={frecuencia}
                  className="flex items-baseline justify-between border-t border-ol-borde pt-3.5"
                >
                  <span>{frecuencia}</span>
                  <span>
                    <b className="text-[34px] text-ol-navy">{precio}</b>{" "}
                    <span className="text-ol-texto-2">/ mes</span>
                  </span>
                </div>
              ))}
              <a
                href={WHATSAPP}
                className="btn-anim mt-2 rounded-xl bg-ol-navy px-4 py-3.5 text-center font-semibold text-white"
              >
                {PLAN_REGULAR.cta}
              </a>
            </div>
            <p className="mt-6 text-center text-[15px] text-ol-texto-2">
              ¿Buscas Business English o TOEFL?{" "}
              <a href="#programas" className="font-semibold text-ol-navy underline underline-offset-4">
                Mira los programas especializados
              </a>
            </p>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="bg-ol-vino text-white">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 py-24 text-center">
            <h2 className="font-titulo text-4xl font-extrabold leading-[1.05] sm:text-5xl">
              Tu nuevo idioma empieza con un solo mensaje
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-[#f3e6d8]">
              Escríbenos, cuéntanos tu objetivo y te recomendamos el programa que mejor se adapte a
              ti.
            </p>
            <a
              href={WHATSAPP}
              className="btn-anim inline-flex items-center gap-2.5 rounded-2xl bg-ol-crema px-7 py-4 text-[17px] font-bold text-ol-navy"
            >
              <IconoWhatsApp />
              Escríbenos por WhatsApp
            </a>
            <p className="inline-flex items-center gap-2 text-[15px] text-[#f3e6d8]">
              <IconoReloj />
              Te atendemos de {SEDE.horario}
            </p>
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
              Redes: <b className="text-white">Learn with A</b>
            </span>
            <Link href="/panel" className="text-white hover:underline">
              Acceso alumnos
            </Link>
          </span>
        </div>
      </footer>

      <a
        href={WHATSAPP}
        aria-label="Escríbenos por WhatsApp"
        className="btn-anim fixed bottom-6 right-6 z-40 flex h-15 w-15 items-center justify-center rounded-full bg-ol-navy text-white shadow-[0_10px_25px_rgba(15,23,42,0.3)]"
      >
        <IconoWhatsApp size={28} />
      </a>
    </div>
  );
}
