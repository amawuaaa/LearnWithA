import LandingPage, { PREGUNTAS_FRECUENTES } from "@/components/landing/LandingPage";
import { WHATSAPP_NUMERO } from "@/lib/contacto";
import { SITE_URL_PRODUCCION } from "@/lib/siteUrl";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || SITE_URL_PRODUCCION;

const TITULO = "Clases de inglés y francés online y en Carabobo | LearnWithA";
const DESCRIPCION =
  "Clases particulares de inglés y francés con Andrea Molina, profesora certificada C2. Online o presenciales en Carabobo, Venezuela, con plataforma propia para practicar entre clases.";

export const metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: "/" },
  keywords: [
    "clases de inglés",
    "clases de francés",
    "clases de inglés online",
    "clases de inglés en Carabobo",
    "profesora de inglés Venezuela",
    "profesora de francés online",
  ],
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: "/",
    siteName: "LearnWithA",
    locale: "es_VE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRIPCION,
  },
  robots: { index: true, follow: true },
};

// Datos estructurados para Google: la academia y sus preguntas frecuentes.
// Las respuestas aún pendientes ([CORCHETES]) no se publican aquí.
function datosEstructurados() {
  const academia = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "LearnWithA",
    url: siteUrl,
    description: DESCRIPCION,
    areaServed: ["Carabobo, Venezuela", "Online"],
    address: {
      "@type": "PostalAddress",
      addressRegion: "Carabobo",
      addressCountry: "VE",
    },
    founder: { "@type": "Person", name: "Andrea Molina" },
    knowsLanguage: ["es", "en", "fr"],
    ...(WHATSAPP_NUMERO ? { telephone: `+${WHATSAPP_NUMERO}` } : {}),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PREGUNTAS_FRECUENTES.filter((p) => !p.respuesta.includes("[")).map(
      (p) => ({
        "@type": "Question",
        name: p.pregunta,
        acceptedAnswer: { "@type": "Answer", text: p.respuesta },
      }),
    ),
  };

  return [academia, faq];
}

export default function InicioPublico() {
  return (
    <>
      <script
        type="application/ld+json"
        // JSON generado en el servidor a partir de datos propios, no de usuarios.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados()) }}
      />
      <LandingPage />
    </>
  );
}
