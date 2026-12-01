import { SITE_URL_PRODUCCION } from "@/lib/siteUrl";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || SITE_URL_PRODUCCION;

// Solo las páginas públicas: el panel de alumnos queda fuera del índice.
export default function sitemap() {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
