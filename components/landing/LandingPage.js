import { Caveat, League_Spartan } from "next/font/google";
import Image from "next/image";
import { enlaceCorreo, enlaceWhatsApp } from "@/lib/contacto";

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
const CORREO = enlaceCorreo(); // null mientras no haya correo configurado

export const SEDE = {
  nombre: "C.C. Plaza Esmeralda",
  localidad: "San Diego",
  region: "Carabobo",
  pais: "Venezuela",
  mapa: "https://www.google.com/maps/search/?api=1&query=C.C.+Plaza+Esmeralda%2C+San+Diego%2C+Carabobo",
  direccion: "Av. Don Julio Centeno",
  referencias: "al lado del cerro “Kairoi”, diagonal al colegio Olga Bayone",
  horario: "12:00 p. m. a 8:00 p. m.",
};

const PALABRAS_FONDO = [
  { t: "Keep it real", x: 4, y: 10, s: 54, c: "#fcf8d4", o: 0.1, f: "flota" },
  { t: "C’est parti", x: 72, y: 7, s: 60, c: "#fcf8d4", o: 0.1, f: "flota-2" },
  { t: "Level up", x: 40, y: 3, s: 28, c: "#ffffff", o: 0.1 },
  { t: "Allez-y", x: 84, y: 30, s: 44, c: "#ffffff", o: 0.08, f: "flota" },
  { t: "Go for it", x: 2, y: 40, s: 38, c: "#fcf8d4", o: 0.08, f: "flota-2" },
  { t: "Trop cool", x: 80, y: 58, s: 40, c: "#ffffff", o: 0.08 },
  { t: "Own it", x: 4, y: 76, s: 34, c: "#fcf8d4", o: 0.1, f: "flota" },
  { t: "On y va", x: 84, y: 84, s: 30, c: "#ffffff", o: 0.1, f: "flota-2" },
];

const DATOS_ACADEMIA = [
  { valor: "Desde 2019" },
  { valor: "+60", texto: "Alumnos, presencial y online" },
  { valor: "Método", texto: "Dinámico, práctico y progresivo" },
];

const CREDENCIALES = [
  "7 años de experiencia como facilitadora de idiomas",
  "Certificación TEFL (enseñanza internacional del inglés)",
  "Especialización en Enseñanza del Inglés como Lengua Extranjera · Universidad de Carabobo (en curso)",
];

// Duración estimada del programa regular según la edad: horas de clase de A1 a C1
// (datos de la academia).
const DURACION = [
  { id: "adultos", edad: "Adultos", horas: "700 – 820" },
  { id: "adolescentes", edad: "Adolescentes", horas: "750 – 870" },
  { id: "ninos", edad: "Niños", horas: "800 – 940" },
];

const NIVELES = ["A1", "A2", "B1", "B2", "C1"];

const PROGRAMAS = [
  {
    nombre: "Business English",
    promesa:
      "Un programa adaptado a los retos de tu área profesional para que te comuniques con seguridad, precisión y fluidez en el trabajo.",
    para: "Para recién graduados, profesionales con experiencia, líderes de organizaciones y empresas, y quienes trabajan o quieren trabajar en remoto con clientes del exterior.",
    nivel: "Nivel mínimo: A2 o B1",
    fondo: "bg-ol-noche",
    acento: "text-ol-navy",
    tituloLogros: "Lo que vas a poder hacer",
    logros: [
      {
        titulo: "Hacer una entrevista de trabajo en inglés",
        icono: (
          <>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
          </>
        ),
      },
      {
        titulo: "Escribir correos y reportes sin traductor",
        icono: (
          <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </>
        ),
      },
      {
        titulo: "Presentar y defender tus ideas en una reunión",
        icono: (
          <>
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path d="M12 16v4M8 20h8M7 12l3-3 2 2 4-4" />
          </>
        ),
      },
      {
        titulo: "Atender y negociar con clientes de fuera",
        icono: (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
          </>
        ),
      },
    ],
    incluye:
      "diagnóstico según tus metas laborales, vocabulario corporativo, elevator pitch, llamadas y práctica con distintos acentos.",
    extra: {
      titulo: "Fase avanzada (hasta 6 meses):",
      texto: "liderazgo, presentaciones de alto impacto y fluidez ejecutiva.",
    },
    formato: ["3 meses", "2 días por semana", "Sesiones de 1 h 30 min", "Grupal o 1 a 1"],
    cta: "Quiero Business English",
  },
  {
    nombre: "Preparación TOEFL iBT",
    promesa: "Llega al examen sintiéndote seguro.",
    para: "Para quien necesita el TOEFL iBT para un máster, una beca o trabajar en el exterior.",
    fondo: "bg-ol-vino",
    acento: "text-ol-vino",
    tituloLogros: "Lo que entrenas, sección por sección",
    logros: [
      {
        titulo: "Reading",
        texto: "Leer textos académicos rápido y sin perderte.",
        icono: (
          <>
            <path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z" />
            <path d="M4 19a2 2 0 0 1 2-2h14" />
          </>
        ),
      },
      {
        titulo: "Listening",
        texto: "Entender clases y conversaciones y tomar buenas notas.",
        icono: (
          <>
            <path d="M6 9a6 6 0 1 1 12 0c0 3-2 4-3 5s-1 3-3 4-4 0-4-2" />
            <path d="M10 9a2 2 0 1 1 4 0" />
          </>
        ),
      },
      {
        titulo: "Speaking",
        texto: "Responder con estructura dentro del tiempo.",
        icono: (
          <>
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </>
        ),
      },
      {
        titulo: "Writing",
        texto: "Escribir ensayos claros, con feedback personalizado.",
        icono: (
          <>
            <path d="M4 20l4-1 11-11-3-3L5 16z" />
            <path d="M14 6l3 3" />
          </>
        ),
      },
    ],
    incluye:
      "diagnóstico por habilidad, estrategias de manejo del tiempo, simulacros cronometrados tipo examen real y material especializado.",
    formato: ["6 semanas", "12 sesiones intensivas", "2 días por semana", "Grupal o 1 a 1"],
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
    titulo: "Ya intenté antes y me frustré o me aburrí",
    texto:
      "Aquí no te ponemos a memorizar listas eternas ni a llenar páginas sin hablar: desde el inicio practicas con situaciones reales y dinámicas.",
  },
  {
    titulo: "Me da pena equivocarme delante de otros",
    texto:
      "En grupos de máximo 8 personas, el espacio es cercano y respetuoso; equivocarte forma parte del proceso para ganar soltura al hablar.",
  },
  {
    titulo: "Mi hijo no sabe leer ni escribir, no lo aceptan aún",
    texto:
      "Aceptamos niños a partir de 5 años, sin importar que aún no lean o escriban. Aprenden escuchando, jugando y hablando de forma natural.",
  },
  {
    titulo: "Ya pasé de los 40, se me va a hacer muy difícil",
    texto:
      "La edad no es un límite para aprender un idioma. Con constancia, práctica y un ambiente cercano, cualquiera puede avanzar a su ritmo.",
  },
  {
    titulo: "Queda muy lejos o es difícil llegar",
    texto:
      "Estamos en plena Av. Don Julio Centeno, en San Diego: zona céntrica, con acceso caminando, transporte público y estacionamiento. Y si prefieres, también tienes modalidad online.",
  },
];

const PILARES = [
  {
    titulo: "Comunicación real",
    texto:
      "Hablas desde el primer día sobre temas de interés y obtienes retroalimentación en el momento.",
    puntos: [
      "Conversaciones sobre hobbies, noticias y tu día a día",
      "Role-plays de situaciones reales: compras, solicitar indicaciones y seguir instrucciones",
      "Distintos acentos para entrenar el oído",
    ],
  },
  {
    titulo: "Aprendizaje activo",
    texto:
      "Dinámicas, juegos y actividades prácticas con recursos auténticos y material de apoyo.",
    puntos: [
      "Las 4 destrezas: hablar, escuchar, leer y escribir",
      "Juegos, canciones, trabalenguas y proyectos en grupo",
      "Videos, podcasts, películas y artículos reales",
    ],
  },
  {
    titulo: "Práctica y seguimiento",
    texto:
      "Evaluamos tu avance en cada clase y ajustamos el programa a tus necesidades.",
    puntos: [
      "Mini-tests y repasos al final de cada tema",
      "Evaluación continua para reforzar cada tema",
      "Feedback constante y personalizado, o a los padres en el caso de niños",
    ],
  },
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
    borde: "border-t-ol-navy",
  },
  {
    titulo: "Grupales online",
    texto:
      "Grupos reducidos, en clases en vivo con tu profesor: practicas conversación real sin perder la atención personalizada, desde donde estés.",
    borde: "border-t-ol-vino",
  },
];

const PASOS = [
  {
    titulo: "Contáctanos",
    texto: "Por WhatsApp o correo, cuéntanos sobre ti y qué idioma te interesa aprender.",
  },
  {
    titulo: "Diagnóstico de nivel",
    texto: "Analizamos tu nivel actual y definimos juntos tus metas.",
  },
  {
    titulo: "Te ubicamos en tu grupo",
    texto:
      "Según el análisis, te ubicamos en el grupo ideal para tu edad, tu nivel y tus metas, presencial en San Diego u online.",
  },
  {
    titulo: "¡Bienvenido(a) a Out Loud!",
    texto:
      "Desde tu primera clase empiezas a hablar. Cada palabra cuenta, y aquí te acompañamos hasta que el idioma sea tuyo.",
  },
];

// Testimonios reales de alumnos (con permiso), en el idioma que estudian.
// Cinco, con variedad de edades. Falta uno de un adulto.
const TESTIMONIOS = [
  {
    nombre: "Lucía",
    edad: 7,
    idioma: "English",
    texto:
      "Teacher, thank you for teaching me English. I really like learning with you. I want to speak English like you, I love you so much!",
  },
  {
    nombre: "Emmanuel",
    edad: 13,
    idioma: "English",
    texto:
      "These classes were so much fun and productive. I met new friends. We learned a lot. I didn’t like English at all, but after I met my teacher, I think it’s a very great language.",
  },
  {
    nombre: "Camila",
    edad: 15,
    idioma: "English",
    texto:
      "The dynamics that Andrea does makes English funnier and really easy to learn. I have improved my pronunciation and especially my grammar.",
  },
  {
    nombre: "Fiorella",
    edad: 16,
    idioma: "French",
    texto:
      "Vous avez beaucoup de créativité et cela rend l’apprentissage pas ennuyeux. J’ai amélioré vachement cette année.",
  },
  {
    nombre: "Ambar",
    edad: 17,
    idioma: "French",
    texto:
      "J’aime que le cours est personnel, parce que j’apprends rapide. Les classes sont dynamiques et différentes.",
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
      "Depende de cada persona. Como referencia, llegar de A1 a C1 en inglés son unas 700 a 820 horas de clase para un adulto, de 750 a 870 para un adolescente y de 800 a 940 para un niño. Los programas especializados tienen una duración fija.",
  },
  {
    pregunta: "¿Qué diferencia hay entre el programa regular y los especializados?",
    respuesta:
      "El regular te lleva a dominar el idioma nivel a nivel. Los especializados son intensivos y apuntan a una meta concreta: comunicarte en el trabajo (Business English) o aprobar el TOEFL iBT.",
  },
  {
    pregunta: "¿En qué idioma se explican las clases?",
    respuesta:
      "En español, inglés o francés, según el nivel de cada alumno. Si no hablas español, te explicamos en el idioma que estás aprendiendo.",
  },
  {
    pregunta: "¿Tienen clases de inglés y francés online?",
    respuesta:
      "Sí. Las clases online funcionan igual que las presenciales: en vivo, en grupos reducidos y con el mismo programa.",
  },
  {
    pregunta: "¿Dónde son las clases presenciales?",
    respuesta: `En nuestra sede del ${SEDE.nombre}, en la ${SEDE.direccion}, ${SEDE.localidad}, ${SEDE.region}. Si no puedes venir, contamos con clases online.`,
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

/* ---------- Piezas reutilizables ---------- */

function Etiqueta({ children, centrada = false, clara = false }) {
  return (
    <p
      className={`mb-2.5 text-[13px] font-bold uppercase tracking-[0.08em] ${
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

// Botón "Contáctanos" con menú desplegable (WhatsApp / correo). Usa <details>,
// así funciona sin JavaScript; los estilos están en globals.css (.contacto).
function Contactanos({ className = "", centrado = false }) {
  return (
    <details className={`contacto ${centrado ? "contacto-centro" : ""}`}>
      <summary className={`btn-anim inline-flex cursor-pointer list-none items-center gap-2 ${className}`}>
        Contáctanos
        <Icono size={16} className="contacto-flecha">
          <path d="M6 9l6 6 6-6" />
        </Icono>
      </summary>
      <div className="contacto-menu">
        <a href={WHATSAPP}>
          <IconoWhatsApp size={20} />
          WhatsApp
        </a>
        {CORREO && (
          <a href={CORREO}>
            <Icono size={20}>
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </Icono>
            Correo electrónico
          </a>
        )}
      </div>
    </details>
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
        <blockquote className="flex-grow text-base leading-relaxed text-ol-texto-2">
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
            className="flex flex-wrap items-center gap-x-5 gap-y-3 text-base font-medium"
          >
            {[
              ["#academia", "Conócenos"],
              ["#clases", "Clases y programas"],
              ["#sede", "Sede"],
              ["#faq", "Preguntas frecuentes"],
            ].map(([href, texto]) => (
              <a
                key={href}
                href={href}
                className="hidden text-ol-texto-2 hover:text-ol-navy lg:inline"
              >
                {texto}
              </a>
            ))}
            <div className="hidden sm:block">
              <Contactanos className="rounded-xl bg-ol-navy px-4 py-3 font-semibold text-white" />
            </div>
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
            <p className="font-titulo mb-5 rounded-full bg-ol-vino px-4 py-2 text-base font-bold text-ol-crema sm:text-lg">
              Academia de idiomas en Carabobo · Presencial y online
            </p>
            <h1 className="font-titulo mb-5 text-[40px] font-extrabold leading-[1.02] text-white sm:text-[60px]">
              Aprende inglés y francés{" "}
              <span className="text-ol-crema">desde la primera clase</span>
            </h1>
            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-ol-suave">
              Aprende y gana confianza para expresarte desde el primer día. Grupos reducidos de
              máximo 8 alumnos, presenciales en San Diego (Carabobo) o en modalidad online,
              diseñados para niños, adolescentes y adultos.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP}
                className="btn-anim rounded-xl bg-ol-crema px-6 py-4 font-bold text-ol-navy"
              >
                Comienza hoy
              </a>
              <a
                href="#clases"
                className="btn-anim rounded-xl border-[1.5px] border-white/60 px-6 py-4 font-semibold text-white"
              >
                Conoce nuestras clases y programas
              </a>
            </div>
            <a
              href="#sede"
              className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-ol-crema underline underline-offset-4"
            >
              <IconoPin />
              Sede presencial en San Diego, Carabobo
            </a>
            <div className="mt-9 grid w-full gap-3.5 text-left sm:grid-cols-3">
              {RESENAS_PORTADA.map((r) => (
                <figure
                  key={r.nombre}
                  className={`m-0 rounded-2xl border-t-[5px] ${r.borde} bg-white px-5 py-4 shadow-[0_16px_40px_rgba(10,12,40,0.35)]`}
                >
                  <blockquote className="mb-2.5 text-sm leading-relaxed text-ol-texto-2">
                    “{r.texto}”
                  </blockquote>
                  <figcaption className="text-sm">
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
              <Titulo className="mb-5">
                Una academia diseñada para que hables con seguridad desde el primer día
              </Titulo>
              <div className="flex flex-col gap-3.5 text-lg leading-relaxed text-ol-texto-2">
                <p>
                  Out Loud nació en septiembre de 2019 en la sala de una casa, con una misión
                  clara: transformar la forma en que aprendemos idiomas. Hoy, desde nuestra sede
                  en el {SEDE.nombre} ({SEDE.localidad}, {SEDE.region}) y en clases online,
                  acompañamos a niños, adolescentes y adultos a dominar idiomas con un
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
                    <dt className="font-titulo text-[32px] font-extrabold leading-none text-ol-navy">
                      {d.valor}
                    </dt>
                    {d.texto && <dd className="mt-1.5 text-sm text-ol-texto-2">{d.texto}</dd>}
                  </div>
                ))}
              </dl>
            </div>

            <aside className="min-w-0 flex-[1_1_340px] rounded-3xl bg-ol-mantequilla p-7 shadow-[0_10px_30px_rgba(36,38,63,0.07)]">
              <div className="mb-4 flex items-center gap-4">
                <Image
                  src="/andrea-molina.jpg"
                  alt="Licenciada Andrea Molina, fundadora de Out Loud"
                  width={192}
                  height={192}
                  className="h-24 w-24 shrink-0 rounded-full border-4 border-white object-cover object-[center_18%] shadow-[0_6px_18px_rgba(36,38,63,0.15)]"
                />
                <div>
                  <div className="font-titulo text-2xl font-extrabold leading-tight text-ol-navy">
                    Licenciada Andrea Molina
                  </div>
                  <div className="mt-1 text-sm font-bold text-ol-vino">Fundadora</div>
                </div>
              </div>
              <blockquote className="mb-4 text-base italic leading-relaxed text-ol-texto-2">
                “Fundé Out Loud para crear un espacio donde cada alumno se sienta escuchado,
                motivado y seguro para vivir el idioma: con clases dinámicas, cercanía real y la
                confianza necesaria para expresarte sin miedo desde el primer día.”
              </blockquote>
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
        <section className="bg-ol-mantequilla">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Titulo centrado className="mb-2.5">
              Llevas tiempo queriendo aprender un idioma, pero algo siempre se interpone
            </Titulo>
            <p className="font-titulo mb-10 text-center text-[22px] font-bold text-ol-vino">
              ¿Te suena familiar?
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROBLEMAS.map((p) => (
                <div
                  key={p.titulo}
                  className="rounded-2xl border-l-[5px] border-ol-vino bg-white p-6 shadow-[0_10px_30px_rgba(36,38,63,0.07)]"
                >
                  <h3 className="font-titulo mb-2 text-xl font-bold text-ol-navy">{p.titulo}</h3>
                  <p className="text-base leading-relaxed text-ol-texto-2">{p.texto}</p>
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
            <Titulo centrado claro className="mb-4 max-w-4xl">
              Un método dinámico para soltarte y usar el idioma en la vida real
            </Titulo>
            <p className="mx-auto mb-12 max-w-3xl text-center text-lg leading-relaxed text-ol-suave">
              Combinamos interacción constante, actividades prácticas y acompañamiento cercano
              desde el nivel A1 hasta el C1, sin miedo a equivocarte.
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
                    <h3 className="font-titulo mb-2 mt-3 text-[28px] font-bold">{p.titulo}</h3>
                    <p className="text-lg leading-relaxed text-ol-suave">{p.texto}</p>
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
              <Etiqueta centrada>Duración estimada del programa</Etiqueta>
              <h3 className="font-titulo mb-2 text-center text-[28px] font-bold text-ol-navy">
                ¿Quién va a aprender?
              </h3>
              <p className="mx-auto mb-6 max-w-xl text-center text-base leading-relaxed text-ol-texto-2">
                Elige y mira el camino desde cero, en horas de clase. Cada edad tiene su ritmo, y el
                programa se adapta a él.
              </p>
              {/* Pestañas sin JavaScript: radios ocultos + selectores :checked en globals.css. */}
              <div className="duracion">
                {DURACION.map((d, i) => (
                  <input
                    key={d.id}
                    type="radio"
                    name="duracion-edad"
                    id={`duracion-${d.id}`}
                    defaultChecked={i === 0}
                    className="sr-only"
                  />
                ))}
                <div className="duracion-pestanas mb-8 flex flex-wrap justify-center gap-2.5">
                  {DURACION.map((d) => (
                    <label key={d.id} htmlFor={`duracion-${d.id}`} className="duracion-pestana">
                      {d.edad}
                    </label>
                  ))}
                </div>
                {DURACION.map((d) => (
                  <div key={d.id} className={`duracion-panel duracion-panel-${d.id}`}>
                    <div className="relative">
                      <div className="absolute left-[10%] right-[10%] top-[22px] h-1.5 overflow-hidden rounded-full bg-ol-borde sm:top-6">
                        <div className="duracion-relleno h-1.5 w-full rounded-full bg-[linear-gradient(90deg,#2c3070,#6c242c)]" />
                      </div>
                      <ol className="relative grid grid-cols-5 gap-1.5">
                        {NIVELES.map((n, i) => {
                          const etiqueta =
                            n === "A1"
                              ? "Empiezas"
                              : n === "B2"
                                ? "Fluidez funcional"
                                : n === "C1"
                                  ? "Dominio profesional"
                                  : null;
                          const destacado = i === 0 || n === "B2" || n === "C1";
                          return (
                            <li key={n} className="flex min-w-0 flex-col items-center gap-2 text-center">
                              <span
                                className={
                                  destacado
                                    ? `font-titulo flex h-11 w-11 items-center justify-center rounded-full text-base font-extrabold text-white shadow-[0_0_0_5px_#fff] sm:h-[52px] sm:w-[52px] sm:text-lg ${
                                        n === "C1" ? "bg-ol-vino" : "bg-ol-navy"
                                      }`
                                    : "my-1 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-ol-navy bg-white text-xs font-extrabold text-ol-navy sm:my-1.5 sm:h-10 sm:w-10 sm:text-sm"
                                }
                              >
                                {n}
                              </span>
                              {etiqueta && (
                                <span className="hidden text-sm leading-tight text-ol-texto-2 sm:block">
                                  {etiqueta}
                                </span>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                    <p className="mt-7 text-center">
                      <span className="inline-flex flex-wrap items-baseline justify-center gap-x-2 rounded-full bg-ol-mantequilla px-5 py-3 text-base text-ol-navy">
                        <b className="font-titulo text-2xl">≈ {d.horas} horas</b> de clase para llegar a C1
                      </span>
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="font-titulo mb-2 mt-12 text-center text-[28px] font-bold text-ol-navy">
                Lo que vas logrando, según tu nivel
              </h3>
              <p className="mb-8 text-center text-base text-ol-texto-2">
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
                        <b className="font-titulo text-xl font-bold text-ol-navy">{l.titulo}</b>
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
            <Titulo centrado className="mb-10">
              Clases de inglés y francés en grupo, presenciales u online
            </Titulo>
            <div className="grid gap-4 md:grid-cols-3">
              {OPCIONES_CLASES.map((c) => (
                <div
                  key={c.titulo}
                  className={`rounded-2xl border border-t-[5px] border-ol-borde ${c.borde} p-7 shadow-[0_10px_30px_rgba(36,38,63,0.06)]`}
                >
                  <h3 className="font-titulo mb-2 text-xl font-bold text-ol-navy">{c.titulo}</h3>
                  <p className="text-base leading-relaxed text-ol-texto-2">{c.texto}</p>
                </div>
              ))}
              <div className="rounded-2xl bg-ol-noche p-7">
                <h3 className="font-titulo mb-2 text-xl font-bold text-ol-crema">
                  Clases de conversación
                </h3>
                <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.08em] text-ol-crema/80">
                  Nivel B2 en adelante
                </p>
                <p className="text-base leading-relaxed text-ol-suave">
                  Clases para mejorar tu fonética, speaking y fluidez mientras hablamos de temas de
                  actualidad, hacemos debates y situaciones reales.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMAS ESPECIALIZADOS */}
        <section id="programas" className="bg-ol-mantequilla">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Titulo centrado className="mb-3.5">
              Programas especializados
            </Titulo>
            <p className="mx-auto mb-11 max-w-2xl text-center text-lg text-ol-texto-2">
              Programas intensivos, con objetivos, duración y resultados claros. Presenciales en
              San Diego, In Company y Online.
            </p>
            <div className="grid items-stretch gap-6 lg:grid-cols-2">
              {PROGRAMAS.map((p) => (
                <article
                  key={p.nombre}
                  className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_14px_40px_rgba(36,38,63,0.09)]"
                >
                  <div className={`px-8 py-7 text-white ${p.fondo}`}>
                    <h3 className="font-titulo mb-3.5 text-[28px] font-bold leading-none sm:text-[32px]">
                      {p.nombre}
                    </h3>
                    <p className="font-titulo mb-2.5 text-[22px] font-bold leading-tight text-ol-crema">
                      {p.promesa}
                    </p>
                    <p className="text-base leading-normal text-[#e2e3f2]">{p.para}</p>
                  </div>
                  <div className="flex flex-grow flex-col gap-4 px-8 py-6">
                    <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-ol-vino">
                      {p.tituloLogros}
                    </p>
                    <ul className="-mt-1 grid gap-2.5 sm:grid-cols-2">
                      {p.logros.map((l) => (
                        <li key={l.titulo} className="flex flex-col gap-2 rounded-2xl bg-ol-gris p-4">
                          <Icono size={26} className={p.acento}>
                            {l.icono}
                          </Icono>
                          <b className="text-base leading-snug text-ol-navy">{l.titulo}</b>
                          {l.texto && (
                            <span className="text-sm leading-normal text-ol-texto-2">{l.texto}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm leading-normal text-ol-texto-2">
                      <b className="text-ol-navy">Incluye:</b> {p.incluye}
                    </p>
                    {p.extra && (
                      <p className="text-sm leading-normal text-ol-texto-2">
                        <b className="text-ol-navy">{p.extra.titulo}</b> {p.extra.texto}
                      </p>
                    )}
                    <ul className="flex flex-wrap gap-2">
                      {p.nivel && (
                        <li className="rounded-full bg-ol-vino px-3 py-1.5 text-sm font-bold text-ol-crema">
                          {p.nivel}
                        </li>
                      )}
                      {p.formato.map((f) => (
                        <li
                          key={f}
                          className="rounded-full bg-ol-crema px-3 py-1.5 text-sm font-semibold text-ol-navy"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={WHATSAPP}
                      className="btn-anim mt-auto rounded-xl bg-ol-navy px-4 py-3.5 text-center font-semibold text-white"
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
                <Titulo claro className="mb-2">
                  {SEDE.nombre}
                </Titulo>
                <p className="text-lg leading-relaxed text-ol-suave">
                  {SEDE.localidad}, {SEDE.region}, {SEDE.pais}. Estamos en la {SEDE.direccion},{" "}
                  {SEDE.referencias}. ¿No estás en Carabobo? Contamos con clases online.
                </p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-ol-crema/10 px-3.5 py-2 text-base font-semibold text-ol-crema">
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
            <Titulo centrado className="mb-11">
              Empezar es más fácil de lo que crees
            </Titulo>
            <ol className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {PASOS.map((p, i) => (
                <li key={p.titulo}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ol-noche text-xl font-extrabold text-ol-crema">
                    {i + 1}
                  </span>
                  <h3 className="font-titulo mb-1.5 mt-3 text-xl font-bold text-ol-navy">{p.titulo}</h3>
                  <p className="text-base leading-relaxed text-ol-texto-2">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* TESTIMONIOS */}
        <section className="bg-[linear-gradient(180deg,#6c242c_0%,#4a161c_100%)]">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Titulo centrado claro className="mb-2.5">
              Lo que dicen nuestros alumnos
            </Titulo>
            <p className="mb-9 text-center text-base text-ol-crema">
              Experiencias de quienes ya estudian inglés y francés con nosotros.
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
            <p className="font-titulo mt-9 text-center text-[22px] font-bold text-ol-crema sm:text-[28px]">
              Tu historia en otro idioma empieza hoy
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
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ol-navy">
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

        {/* CONTACTO */}
        <section id="contacto" className="bg-ol-vino text-white">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 py-24 text-center">
            <Titulo centrado claro>
              Tu nuevo idioma empieza con un solo mensaje
            </Titulo>
            <p className="max-w-xl text-lg leading-relaxed text-[#f3e6d8]">
              Escríbenos, cuéntanos tu objetivo y te recomendamos el programa que mejor se adapte a
              ti.
            </p>
            <Contactanos
              centrado
              className="rounded-2xl bg-ol-crema px-7 py-4 text-base font-bold text-ol-navy"
            />
            <p className="inline-flex items-center gap-2 text-base text-[#f3e6d8]">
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
