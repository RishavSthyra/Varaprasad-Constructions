# Varaprasad-Constructions

The existing Vara Prasad website migrated to Next.js App Router. The source at
`../varaprasad_website_files` is untouched. No redesign or content changes were made.

## Run locally

Node.js 20.9 or newer is required (tested with Node 24).

```powershell
cd C:\Users\HP\Downloads\varaprasad-nextjs
npm install
npm run dev
```

Open http://localhost:3000. For production:

```powershell
npm run build
npm start
```

## Preserved behaviour

- All nine original pages, including both blog article routes.
- Existing `.html` links, query-string blog posts, project filter hash links,
  telephone/email links, and thank-you redirects.
- Original CSS, fonts, images, responsive breakpoints, copy and DOM structure.
- Header, mobile menu, hero carousel/swipe, GSAP/ScrollTrigger animations,
  Lenis scrolling, project tabs/filters, lazy blog cards and back-to-top control.
- Enquiry popup, contact form, validation, consent, honeypot and 30-day UTM capture.
- Google Tag Manager ID and cookie-banner behaviour.
- Independent CSV and Google Sheets lead storage; success when either save succeeds.

## Structure

- `app/(standard)/` and `app/(light)/`: React server-rendered pages and root
  layouts preserving each page's original body/header class.
- `components/Header.jsx`, `Footer.jsx`: shared server-rendered components,
  replacing the original runtime HTML injection.
- `components/SiteRuntime.jsx`: runs the original browser interactions after
  hydration, once per document. Normal anchors deliberately preserve the
  original full-document navigation and animation lifecycle.
- `public/css`, `public/assets`, `public/font`: unchanged original files.
- `public/js`: original enquiry logic and animation logic; the latter's entry
  point is adapted from DOMContentLoaded to post-hydration initialization.
- `public/vendor`: the original dependency versions hosted locally:
  Bootstrap 5.3.3, GSAP/ScrollTrigger 3.12.5 and Lenis 1.1.18.
- `app/api/enquiry/route.js`, `lib/enquiry.mjs`: Node.js replacement for PHP.
  `/api/enquiry.php` rewrites internally to `/api/enquiry` for compatibility.

The project does not require PHP, an iframe, or serving the old HTML files.

## Private configuration and deployment

The original Sheets configuration was copied into **`.env.local`**, not into
client code. The existing CSV was copied into **`private/leads.csv`**. Both are
gitignored and are not publicly served. Never commit or upload them as public
assets. `.env.example` lists the required environment variables without secrets.

Use a Node-capable host. To retain the CSV backup, configure `LEADS_CSV_PATH` to
a writable, persistent disk location outside `public/`. A static-only host cannot
run the enquiry endpoint. Serverless local filesystems may be read-only or
ephemeral; configure persistent storage if deploying there. The Google Sheets
save continues independently when CSV storage fails, as in the original site.

Configure `SHEETS_URL`, `SHEETS_TOKEN` and `LEADS_TIMEZONE` in the host's private
environment settings. Keep the existing Google Apps Script deployment; its
token/header/value payload format is unchanged. Live delivery to that external
deployment has deliberately **not** been tested by sending real leads.

GitHub repository: https://github.com/RishavSthyra/Varaprasad-Constructions
Publishing this source repository does not deploy the website to a hosting service.

## Google Ads conversion tracking

The shared `GoogleAds` component loads `gtag.js` and configures
`AW-18615233400` on all nine pages. The original `GTM-WB97FGHF` container is
preserved. The supplied email also mentioned `GTM-MR3XPWSR`; that container has
not been added or substituted for the existing one. This implementation uses
the email's explicit Google Ads conversion ID directly instead.

`BookAppointmentConversion` is rendered only on `/thank-you.html` and sends:

```js
gtag('event', 'conversion', {
  send_to: 'AW-18615233400/o6mtCPnp1sUdEPjWt6xF',
  value: 1.0,
  currency: 'INR',
});
```

Both successful enquiry forms already redirect to that page. Opening a form or
failing validation does not fire this event. It fires once per document load,
not twice during React Strict Mode/remounts. As with the supplied page-load
snippet, directly visiting or reloading the thank-you page fires an event too.
The value is a fixed conversion value, not dynamically calculated revenue.

Google Ads configuration is queued before the event even if the conversion
component's effect runs first. Tests block external tracking requests and
inspect queued commands, so test conversions are not sent to Google. After
deployment, verify with Google Tag Assistant and confirm the existing GTM
container does not separately fire this same conversion. No AMP tags are needed:
this codebase has no AMP pages. Existing cookie-banner behaviour is unchanged.

Reference: [Google's gtag.js installation guidance](https://support.google.com/analytics/answer/17231523?hl=en).

## Verification

```powershell
npm test
npm run build
npm run test:browser
npm audit
node scripts/verify-source.mjs
```

The browser suite requires Chrome at its standard Windows installation path,
the original sibling folder, a completed production build and free local ports
3010–3012. It starts/stops its own servers. Third-party tracking/maps are blocked
in tests. Enquiries go only to a local mock Sheets server and a temporary CSV.

- API tests cover validation, phone normalization, consent, honeypot, request
  limits, formula protection, concurrent CSV writes and Sheets redirects/failover.
- Browser tests compare all nine pages at 390, 768 and 1440 pixels wide, including
  text, image paths, page dimensions and full-page screenshots. Motion is frozen
  for deterministic visual comparisons; interactions are tested separately with
  normal motion enabled.
- Captured comparisons had identical rendered pixels at all 27 combinations.
- Interaction tests cover desktop carousel, mobile menu/swipe, forms, UTM data,
  thank-you navigation, project filters, invalid blog redirects and private URLs.
- Screenshot/comparison evidence is generated in gitignored `test-results/`.

`scripts/migrate.mjs` records the one-time mechanical conversion; it is not
needed to run the app. Do not re-run it after manually editing the React pages,
because it regenerates those files from the original source.
