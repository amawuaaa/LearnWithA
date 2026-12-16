/**
 * Datos de contacto públicos de la academia (landing page).
 *
 * - WhatsApp: NEXT_PUBLIC_WHATSAPP_NUMERO, en formato internacional y solo
 *   dígitos (ej. 584121234567). Mientras no esté configurado, los enlaces
 *   llevan a la sección de contacto de la landing.
 * - Correo: NEXT_PUBLIC_CONTACTO_CORREO (ej. hola@outloud.com). Mientras no
 *   esté configurado, la opción de correo no se muestra.
 */
export const WHATSAPP_NUMERO = (process.env.NEXT_PUBLIC_WHATSAPP_NUMERO ?? "")
  .replace(/\D/g, "");

export const CORREO_CONTACTO = (process.env.NEXT_PUBLIC_CONTACTO_CORREO ?? "").trim();

export const MENSAJE_WHATSAPP_POR_DEFECTO =
  "Hola, quiero información sobre las clases de Out Loud.";

/** Devuelve el enlace de WhatsApp con un mensaje ya escrito. */
export function enlaceWhatsApp(mensaje = MENSAJE_WHATSAPP_POR_DEFECTO) {
  if (!WHATSAPP_NUMERO) return "#contacto";
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

/** Devuelve el enlace mailto: del correo de contacto, o null si no hay correo. */
export function enlaceCorreo(asunto = "Información sobre las clases de Out Loud") {
  if (!CORREO_CONTACTO) return null;
  return `mailto:${CORREO_CONTACTO}?subject=${encodeURIComponent(asunto)}`;
}
