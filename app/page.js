import LandingPage, { PREGUNTAS_FRECUENTES, SEDE } from "@/components/landing/LandingPage";
import { WHATSAPP_NUMERO } from "@/lib/contacto";
import { getPublicSiteUrl } from "@/lib/siteUrl";

const siteUrl = getPublicSiteUrl();

const TITULO = "Clases de inglés y francés en Carabobo y online | Out Loud";
const DESCRIPCION =
  "Out Loud: clases de inglés y francés para todas las edades, online o en San Diego, Carabobo. Grupos de máximo 6 o clases personalizadas.";

export const metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: "/" },
  keywords: [
    "clases de inglés",
    "clases de francés",
    "clases de inglés en San Diego Carabobo",
    "clases de inglés en Carabobo",
    "academia de idiomas Carabobo",
    "clases de inglés online",
    "clases de inglés para niños",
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
      streetAddress: SEDE.nombre,
      addressLocality: SEDE.localidad,
      addressRegion: SEDE.region,
      addressCountry: "VE",
    },
    founder: { "@type": "Person", name: "Andrea Molina" },
    knowsLanguage: ["es", "en", "fr"],
    ...(WHATSAPP_NUMERO ? { telephone: `+${WHATSAPP_NUMERO}` } : {}),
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
