/** @type {import('next').NextConfig} */

// La app de alumnos se movió de la raíz a /panel cuando se añadió la landing.
// Estas redirecciones mantienen vivos los enlaces y marcadores antiguos.
const SECCIONES_PANEL = [
  "anuncios",
  "calendario",
  "memoria",
  "mensajes",
  "pagos",
  "perfil",
  "progreso",
  "tests",
  "vocabulario",
];

const nextConfig = {
  async redirects() {
    return SECCIONES_PANEL.flatMap((seccion) => [
      {
        source: `/${seccion}`,
        destination: `/panel/${seccion}`,
        permanent: true,
      },
      {
        source: `/${seccion}/:ruta*`,
        destination: `/panel/${seccion}/:ruta*`,
        permanent: true,
      },
    ]);
  },
};

export default nextConfig;
