import { getCollection, getEntries, type CollectionEntry } from 'astro:content';
import { paths, strings, type Lang } from '../i18n';

export type Treatment = CollectionEntry<'treatments'>;
type Service = CollectionEntry<'services'>;
export type Category = Service['data']['category'];
export const categories: Category[] = ['face', 'brows', 'hair'];

/** A service as shown to visitors in one language. */
export interface Offer {
  id: string;
  category: Category;
  name: string;
  text: string;
  /** null while the duration is unconfirmed. */
  duration: string | null;
  price: string;
  href: string;
}

/** "1 h, CHF 140", or only the price while the duration is unknown. */
export function formatFacts(offer: Offer): string {
  return [offer.duration, offer.price].filter(Boolean).join(', ');
}

export async function getTreatments(): Promise<Treatment[]> {
  return (await getCollection('treatments')).sort((a, b) => a.data.order - b.data.order);
}

export function treatmentPath(treatment: Treatment, lang: Lang): string {
  return `${paths.treatments[lang]}${treatment.data[lang].slug}/`;
}

function formatDuration(minutes: number, lang: Lang): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const [hour, minute] = lang === 'de' ? ['Std.', 'Min.'] : ['h', 'min'];
  if (!hours) return `${rest} ${minute}`;
  return rest ? `${hours} ${hour} ${rest}` : `${hours} ${hour}`;
}

function toOffer(service: Service, treatments: Treatment[], lang: Lang, onPage: boolean): Offer {
  const { category, minutes, price, treatment } = service.data;
  const text = service.data[lang];
  const page = treatments.find((t) => t.id === treatment.id);
  if (!page) throw new Error(`Service "${service.id}" points to a missing treatment.`);
  return {
    id: service.id,
    category,
    name: (onPage && text.pageName) || text.name,
    text: (onPage && text.pageText) || text.text,
    duration: minutes === null ? null : formatDuration(minutes, lang),
    price: price.to
      ? `CHF ${price.from} ${strings[lang].prices.to} ${price.to}`
      : `CHF ${price.from}`,
    href: treatmentPath(page, lang),
  };
}

/** The whole price list, in the order of services.json. */
export async function getOffers(lang: Lang): Promise<Offer[]> {
  const [services, treatments] = await Promise.all([getCollection('services'), getTreatments()]);
  return services
    .sort((a, b) => a.data.order - b.data.order)
    .map((service) => toOffer(service, treatments, lang, false));
}

/** The services shown on one treatment page. */
export async function getTreatmentOffers(treatment: Treatment, lang: Lang): Promise<Offer[]> {
  const [services, treatments] = await Promise.all([
    getEntries(treatment.data.services),
    getTreatments(),
  ]);
  return services.map((service) => toOffer(service, treatments, lang, true));
}

/** "1 h, CHF 140", or the lowest price when a page lists services of unknown length. */
export async function getHeadline(treatment: Treatment, lang: Lang): Promise<string> {
  const services = await getEntries(treatment.data.services);
  const [first] = await getTreatmentOffers(treatment, lang);
  if (services.every((s) => s.data.minutes !== null)) return formatFacts(first);
  return `${strings[lang].prices.from} CHF ${Math.min(...services.map((s) => s.data.price.from))}`;
}
