/**
 * Addresses of the old WordPress site and where they lead now, so that links,
 * bookmarks and search results keep working. Taken from its sitemap on 2026-12-24.
 * Services the new site does not list lead to the price list.
 */
const de = '/behandlungen';
const en = '/en/treatments';

export const redirects: Record<string, string> = {
  '/en/home-en/': '/en/',
  '/kontakt-terminanfragen/': '/#book',
  '/en/contact-schedule-appointment/': '/en/#book',

  // The old German price list lives under /en/.
  '/en/preisliste/': '/#treatments',
  '/en/price-list/': '/en/#treatments',
  '/en/prices/': '/en/#treatments',
  '/dienstleistungen/': '/#treatments',
  '/en/services-2/': '/en/#treatments',

  '/gesichtsbehandlung-mit-ampulle/': `${de}/gesichtsbehandlung-mit-ampulle/`,
  '/en/anti-aging-treatment-with-fruit-acids-moisturizing-ampule/': `${en}/facial-with-ampule/`,
  '/gesichtsbehandlung-mit-radio-frequenz-tripolar/': `${de}/radiofrequenz/`,
  '/en/facial-treatment-with-radio-frequency-tripolar/': `${en}/radio-frequency/`,
  '/dermabrasion-gesichtsbehandlung/': `${de}/dermabrasion/`,
  '/en/dermabrasion-face-treatment/': `${en}/dermabrasion/`,
  '/akne-behandlung/': `${de}/akne-behandlung/`,
  '/en/acne-treatment/': `${en}/acne-treatment/`,
  '/augenspezialpflege/': `${de}/augenspezialpflege/`,
  '/en/special-eye-skin-care/': `${en}/eye-skin-care/`,

  '/wimpern-brauen-faerben/': `${de}/brauen-und-wimpern/`,
  '/en/eyelashes-eyebrow-coloring/': `${en}/brows-and-lashes/`,
  '/brauen-zupfen-und-formen-mit-fadentechnik/': `${de}/brauen-und-wimpern/`,
  '/en/eyebrow-threading-shaping/': `${en}/brows-and-lashes/`,

  '/haarentfernung-2/': `${de}/haarentfernung/`,
  '/en/hair-removal/': `${en}/hair-removal/`,
  '/beine-bikini-brasilian-ruecken/': `${de}/haarentfernung/`,
  '/en/legs-bikini-brazilian-back/': `${en}/hair-removal/`,
  '/koerperhaarentfernung-mit-wachs/': `${de}/haarentfernung/`,
  '/en/body-hair-removal-with-wax/': `${en}/hair-removal/`,
  '/gesichtshaare-entfernen-mit-fadentechnik-oder-wachsen/': `${de}/haarentfernung/`,
  '/en/facial-threading-or-waxing/': `${en}/hair-removal/`,
  '/waxing_oberlippen_augenbrauen/': `${de}/haarentfernung/`,
  '/en/waxing-upper-lips-eyebrows/': `${en}/hair-removal/`,

  '/gesichtsbehandlung-2/': '/#treatments',
  '/gesichtsbehandlungen/': '/#treatments',
  '/klassische-gesichtsbehandlung/': '/#treatments',
  '/en/facial-treatment/': '/en/#treatments',
  '/en/face-treatments/': '/en/#treatments',
  '/en/classic-face-treatment/': '/en/#treatments',
  '/en/klassische-gesichtsbehandlung-en/': '/en/#treatments',

  '/microneedling-behandlung/': '/#treatments',
  '/en/microneedling-treatment/': '/en/#treatments',
  '/endermologiebehandlung-anti-cellulite/': '/#treatments',
  '/en/endermology-treatment-anti-cellulite/': '/en/#treatments',
  '/velasmooth-behandlung/': '/#treatments',
  '/en/velasmooth-treatment/': '/en/#treatments',
  '/koerperbehandlungen/': '/#treatments',
  '/koerperbehandlungen-2/': '/#treatments',
  '/en/body-treatment/': '/en/#treatments',
  '/en/body-treatments/': '/en/#treatments',
  '/en/body-treatments-2/': '/en/#treatments',
  '/ruecken-peeling/': '/#treatments',
  '/en/back-scrub/': '/en/#treatments',
  '/klassische-fussmassage/': '/#treatments',
  '/en/classic-foot-massage/': '/en/#treatments',
  '/klassische-koerper-ruecken-nackenmassage/': '/#treatments',
  '/en/classic-body-back-neck-massage/': '/en/#treatments',
  '/traditionelle-thai/': '/#treatments',
  '/en/traditionelle-thai-2/': '/en/#treatments',
};
