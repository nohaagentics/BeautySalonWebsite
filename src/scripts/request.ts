import { site } from '../data/site';

/** Replaces {placeholders} in a message template. */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.phone.slice(1)}?text=${encodeURIComponent(message)}`;
}

export function emailUrl(subject: string, message: string): string {
  // Mail programs expect CRLF line breaks (RFC 6068).
  const body = encodeURIComponent(message.replace(/\n/g, '\r\n'));
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
}
