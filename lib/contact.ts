import { site } from "./site";

export const primaryPhone = site.contact.phones[0];

export function telHref(phone: string = primaryPhone) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(projectName?: string) {
  const text = projectName
    ? `Hi KM Developers, I'd like to know more about ${projectName}.`
    : "Hi KM Developers, I'd like to know more.";
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const mailHref = `mailto:${site.contact.email}`;

export const officeMapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.contact.address,
)}`;

export function mapEmbedSrc(location: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(`${location}, Maharashtra`)}&output=embed`;
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://kmdevelopers.com").replace(/\/$/, "");

/** Accepts 10-digit Indian mobiles with optional +91 / 0 prefix; returns "+91 98765 43210". */
export function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/[\s\-().]/g, "");
  const match = /^(?:\+?91)?0?([6-9]\d{9})$/.exec(digits);
  if (!match) return null;
  const n = match[1];
  return `+91 ${n.slice(0, 5)} ${n.slice(5)}`;
}
