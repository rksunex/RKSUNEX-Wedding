# Release aur verification

[Live website](https://rksunex-wedding.wavysugar65536.chatgpt.site) · [Login](https://rksunex-wedding.wavysugar65536.chatgpt.site/portal.html) · [Local PHP setup](SETUP.md)

## Ab kya kaam karta hai

- Public single-page experience with navigation, brand intro, service panels, nine AI inspiration photos, gallery filters, four package options, meal estimator, illustrated journal, FAQs, terms, privacy information and enquiry reference.
- Gold RK artwork in [brand](../brand/RKSUNEX-Wedding.png) is a new interpretation. The website loads the smaller [WebP](../studio/public/art/royal-rk.webp). Images illustrate possible designs. Replace with licensed client work only after consent.
- Owner can search, assign planners, change stages, maintain notes, proposals, invoice text, totals and follow-up dates, filter by wedding period and export CSV. Planner access is scoped to assignments. Client access is scoped to enquiries created while signed in. Each record supports browser print or Save as PDF.
- Hosting uses Sites authentication and D1. The downloadable PHP version uses Laravel, MySQL, local credentials, the same React desk and public interface. WordPress is a separate theme and plugin starter.

## Checks run

| Target | Evidence |
| --- | --- |
| Live | Public HTML, assets and sign-in redirect responded. Missing sign-in returned 401 on the dashboard. An empty JSON submission with same-origin headers returned a validation error. No real customer data used |
| Worker | npm test runs two suites against the bundled Worker with SQLite. Includes consent, invalid phone and date, caller isolation, cross-origin rejection, planner assignment and revocation, refund bounds, stale updates, rate limiting, deletion and static asset comparisons |
| Laravel | Local PHP 8.4, Laravel 12, MySQL 8.4 and separate SQLite smoke tests. Migration, guest and signed-in enquiry, four test accounts, owner save, planner restriction, client isolation, hidden notes, financial totals, CSV and missing CSRF token checked |
| Browser | Chromium viewport checks at 320×680, 390×844, 768×1024, 912×1368, 1024×768, 1366×768 and 1440×900. Mobile menu, gallery, enquiry form and reduced motion exercised. Follow-up checks after brand changes at 320, 390, 1024 and 1440 pixels included portal width, skip, pause and terms |
| Clean install | Fresh source copy, npm ci, build, npm test, Composer install, key generation, PHP asset copy and route list succeeded |

Browser checks used emulation on the Laravel edition. Real iOS Safari, Android hardware, a live owner session and a full production customer submission still need verification. Report calculations use the latest 500 matching-access rows and wedding dates, with amounts entered by staff.

## Abhi pending

- Planner selection, proposals, booking confirmation, tasks, bills, invoices, received amounts and refunds are manual. Automated WhatsApp Business, SMTP, scheduled notifications, automatic lead assignment and online payment processing are outside this release.
- A full ERP needs payment and activity ledgers, downloadable itemised invoices, private documents, vendor and staff master records, attendance, marketing attribution, granular roles and audited backups. Do not rely on the current summary fields as accounting records.
- Verify the business contact, proposal terms and actual prices before advertising. WhatsApp stays hidden until a verified business number is available. Client testimonials and Instagram posts require approved content.
- The GitHub project contains the PHP version for a PHP host. Deploying it requires hosting credentials, a database, HTTPS and a migration plan if moving existing data. A production custom domain is not connected.

