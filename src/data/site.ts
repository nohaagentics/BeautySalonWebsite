/** Studio facts and launch settings, shared by every page. */
export const site = {
  /**
   * false: the site is a draft. Pages ask search engines to stay away and the
   * footer says what is unconfirmed.
   * true: the build fails while anything is left to fill in or confirm (see launch-check.ts).
   */
  launched: false,
  /** Points the pages cannot show as missing. Remove each line once it is settled. */
  toConfirm: [
    'Prices and durations in services.json: the old website contradicts itself on acne, dermabrasion and radio frequency',
    'Durations still missing (minutes: null in services.json); the site shows only the price',
    'Radio frequency: the certificate of competence that Aargau requires',
    'Photos: replace the stock pictures or confirm their licence',
    'Vijaya: portrait, a few words of introduction, training and experience',
    'Reviews: the quoted clients agree to be quoted (reviews.ts)',
    'Impressum and privacy text: legal form, company number, hosting provider, retention',
    'Yearly closing days and booking time windows in site.ts',
  ],
  url: 'https://www.beauty-wohlen.ch',
  name: 'Beauty Wohlen',
  owner: 'Vijaya Müntener',
  street: 'Aargauerstrasse 11 E',
  postcode: '5610',
  town: 'Wohlen',
  phone: '+41774443557',
  phoneDisplay: '077 444 35 57',
  email: 'info@beauty-wohlen.ch',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Beauty+Wohlen+Aargauerstrasse+11+Wohlen',
  reviews: { rating: 5, count: 32 },
  firstVisitDiscount: 20,
  voucherAmounts: [50, 100, 150, 200],
  voucherDefault: 150,
} as const;

export const hours = {
  weekday: { opens: '10:00', closes: '19:00' },
  saturday: { opens: '11:00', closes: '15:00' },
} as const;

/** What visitors can pick in the booking request. All inside the opening hours. */
export const booking = {
  daysShown: 5,
  windows: {
    weekday: ['10:00–12:00', '12:00–14:00', '14:00–16:00', '16:00–19:00'],
    saturday: ['11:00–13:00', '13:00–15:00'],
  },
  /** Closed every year, as MM-DD. */
  closed: ['01-01', '01-02', '08-01', '12-25', '12-26'],
};
export type BookingRules = typeof booking;
