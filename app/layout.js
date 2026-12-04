import { Inter } from "next/font/google";
import { getPublicSiteUrl } from "@/lib/siteUrl";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// URL canónica del sitio: nunca localhost, para que canonical, og:url,
// sitemap y robots apunten siempre a la web pública.
const siteUrl = getPublicSiteUrl();

export const metadata = {
  title: { default: "LearnWithA", template: "%s | LearnWithA" },
  description:
    "Clases de inglés y francés con plataforma propia para practicar entre clases.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "LearnWithA",
    description:
      "Clases de inglés y francés con plataforma propia para practicar entre clases.",
    siteName: "LearnWithA",
    locale: "es_VE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "LearnWithA",
    description:
      "Clases de inglés y francés con plataforma propia para practicar entre clases.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
