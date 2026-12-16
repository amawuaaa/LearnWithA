import LandingPage, { PREGUNTAS_FRECUENTES, SEDE } from "@/components/landing/LandingPage";
import { CORREO_CONTACTO, WHATSAPP_NUMERO } from "@/lib/contacto";
import { getPublicSiteUrl } from "@/lib/siteUrl";

const siteUrl = getPublicSiteUrl();

const TITULO = "Out Loud | Clases de inglés y francés en Carabobo y online";
const DESCRIPCION =
  "Clases de inglés y francés en San Diego, Carabobo, u online, en grupos de máximo 8: hablas desde la primera clase. También Business English y TOEFL iBT.";

export const metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: "/" },
  keywords: [
    "academia de idiomas",
    "academia de idiomas Carabobo",
    "clases de inglés Carabobo",
    "clases de inglés online",
    "clases de francés",
    "academia de idiomas San Diego",
    "curso de inglés",
    "curso de francés",
    "Business English",
    "preparación TOEFL iBT",
    "inglés para niños",
  ],
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: "/",
    siteName: "Out Loud",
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

// Datos estructurados para Google: la academia (con su sede) y sus preguntas frecuentes.
function datosEstructurados() {
  const academia = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Out Loud",
    alternateName: "Out Loud Academy",
    slogan: "Tu voz en otro idioma",
    url: siteUrl,
    image: `${siteUrl}/andrea-molina.jpg`,
    description: DESCRIPCION,
    foundingDate: "2019-09",
    areaServed: ["San Diego, Carabobo", "Carabobo, Venezuela", "Online"],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SEDE.nombre}, ${SEDE.direccion}`,
      addressLocality: SEDE.localidad,
      addressRegion: SEDE.region,
      addressCountry: "VE",
    },
    founder: { "@type": "Person", name: "Andrea Molina" },
    knowsLanguage: ["es", "en", "fr"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Programas de Out Loud",
      itemListElement: [
        "Programa regular de inglés (A1 a C1)",
        "Programa regular de francés (A1 a B2)",
        "Business English",
        "Preparación TOEFL iBT",
      ].map((nombre) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Course", name: nombre, provider: { "@type": "Organization", name: "Out Loud" } },
      })),
    },
    ...(WHATSAPP_NUMERO ? { telephone: `+${WHATSAPP_NUMERO}` } : {}),
    ...(CORREO_CONTACTO ? { email: CORREO_CONTACTO } : {}),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PREGUNTAS_FRECUENTES.map((p) => ({
      "@type": "Question",
      name: p.pregunta,
      acceptedAnswer: { "@type": "Answer", text: p.respuesta },
    })),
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
