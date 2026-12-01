/**
 * Datos de contacto públicos de la academia (landing page).
 *
 * El número de WhatsApp se lee de NEXT_PUBLIC_WHATSAPP_NUMERO, en formato
 * internacional y solo dígitos (ej. 584121234567). Mientras no esté
 * configurado, los botones llevan a la sección de contacto de la landing.
 */
export const WHATSAPP_NUMERO = (process.env.NEXT_PUBLIC_WHATSAPP_NUMERO ?? "")
  .replace(/\D/g, "");

export const MENSAJE_WHATSAPP_POR_DEFECTO =
  "Hola Andrea, quiero información sobre las clases de inglés/francés.";

/** Devuelve el enlace de WhatsApp con un mensaje ya escrito. */
export function enlaceWhatsApp(mensaje = MENSAJE_WHATSAPP_POR_DEFECTO) {
  if (!WHATSAPP_NUMERO) return "#contacto";
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}
