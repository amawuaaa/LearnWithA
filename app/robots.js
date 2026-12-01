import { SITE_URL_PRODUCCION } from "@/lib/siteUrl";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || SITE_URL_PRODUCCION;

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/panel", "/api", "/auth", "/actualizar-password"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
