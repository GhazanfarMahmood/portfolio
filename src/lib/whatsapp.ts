import { profile } from "@/data/portfolio";

/** wa.me link that opens a WhatsApp chat with a ready-to-send message. */
export const whatsappLink = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappMessage)}`;
