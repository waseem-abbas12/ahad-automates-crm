export const CONTACT_PHONE_E164 = '+923045797955';
export const CONTACT_WHATSAPP_NUMBER = '923045797955';
export const CONTACT_PHONE_DISPLAY = '+92 304 5797955';
export const CONTACT_TEL_HREF = `tel:${CONTACT_PHONE_E164}`;

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
