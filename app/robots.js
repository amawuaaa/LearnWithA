import { getPublicSiteUrl } from "@/lib/siteUrl";

const siteUrl = getPublicSiteUrl();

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
