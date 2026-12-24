# Beauty Wohlen website

The new website for the Beauty Wohlen studio, in German (`/`) and English (`/en/`).
It is a static site built with [Astro](https://astro.build): no database, no cookies, no tracking.

**Status: draft.** The live site at beauty-wohlen.ch is not affected by this repository.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # checks types and content, then writes the site to dist/
```

## Where to change things

| What | Where |
| --- | --- |
| Prices, durations, service names | `src/content/services.json`, the only place prices are kept |
| Text of a treatment page | `src/content/treatments/` |
| All other text | `src/i18n/de.ts` and `src/i18n/en.ts` |
| Address, phone, opening hours, booking times, voucher amounts | `src/data/site.ts` |
| Impressum and privacy | `src/pages/impressum.astro`, `src/pages/datenschutz.astro` and their English versions |
| Google reviews | `src/data/reviews.ts` |
| Photos | `src/assets/photos/`, resized during the build |

## Before launch

Each build lists what is still open: any text in `[brackets]`, treatment advice Vijaya has not checked
(`adviceChecked` in the treatment file), and the `toConfirm` list in `src/data/site.ts`.

Until `launched` is set to `true` in `src/data/site.ts`, search engines are asked not to index the site.
After that, a build with open points fails.

## Putting it online

The recommended host is Hostfactory, which already runs beauty-wohlen.ch and its email. Only the
website files change, so the email addresses keep working.

1. Back up the current WordPress files and database.
2. Run `npm run build` with `launched: true`.
3. Upload everything in `dist/` over FTPS, including the hidden `.htaccess` file.

`.htaccess` sends the old site's addresses to the new pages. The list is in `src/data/redirects.ts`,
and the build fails if one of them leads nowhere.

## Bookings and vouchers

There is no booking or payment system yet. Both forms write a message that the visitor sends through
their own WhatsApp or email, and Vijaya confirms by reply. To connect a booking system, replace
`src/components/Booking.astro`. For online voucher sales, replace `src/components/Voucher.astro`.
