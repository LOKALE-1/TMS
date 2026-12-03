# Techno M Services website

Static HTML/CSS/JS site. No build step or framework is needed. Open `index.html` in a browser to preview, or upload the whole folder to any web host.

## Structure
Techno M Services is the main brand. Each division has its own one-page section in its own folder.

| File | Page |
|---|---|
| index.html | Home: Techno M Services group overview, divisions, principles, values |
| about.html | About: founder story, meaning of the name, vision, mission, values, legacy |
| security/index.html | TMS Security one-pager (about, services, technology, industries) |
| networks/index.html | TMS Networks one-pager (about, pillars, delivery, community projects, markets, partnerships) |
| contact.html | Group contact page, enquiry form with division-specific enquiry types, map |
| privacy.html | Privacy policy (POPIA). Have it reviewed by the company's legal adviser |
| 404.html | Branded "page not found" page (uses root paths like `/css/style.css`, so preview it on a web server) |

Pages inside a division folder link to shared files with `../` (for example `../css/style.css`).

## Adding a new division
1. Copy the `networks` folder, rename it (e.g. `energy`), and update the content in its `index.html`. Give it its own logo in the header and, if it has its own colours, a new `theme-...` class in `css/style.css` (copy the `.theme-networks` block).
2. In every HTML file, add the new division to the Divisions dropdown (`#dd-divisions`) by copying one `division-col` block, and to the footer "Divisions" list.
3. Add a card for it in the "Our divisions" section on `index.html` and `about.html` (copy one `division-card`).
4. Add it to the enquiry type list on `contact.html` and to `sitemap.xml`.

## Editing common things
- **Phone, WhatsApp, email, address, hours** appear in the header (mobile menu), footer and contact page of every HTML file. Use find-and-replace across all files: calls `062 917 3660` / `+27629173660`, WhatsApp `060 504 8045` / `27605048045`, `info@technom.co.za`.
- The enquiry form's WhatsApp number and email are set at the top of `js/main.js` (`CONTACT`).
- **Themes**: each page's `<body>` has a theme class. `theme-group` (Techno M Services pages) is black, chrome silver and gold from the group logo. `theme-security` is navy-black and gold. `theme-networks` is deep blue and electric blue from the Networks logo. Theme colours are set in the THEMES section of `css/style.css`; shared defaults are in `:root` at the top.
- **Header logo**: group pages show the Techno M Services logo (on Home it appears once you scroll past the big logo artwork); the Security page shows the TMS Security shield and name; the Networks page shows the TMS Networks logo.
- **Hero photos**: each page's hero is the `<figure class="hero-bg">` image at the top of `<main>`. Swap the `src`, and adjust `object-position` to move the focal point.
- **Logo**: `images/logo-techno-m.png` (header) and `images/logo-techno-m-full.png` (footer, with tagline) are cut from the supplied Techno M Services artwork with the black background made transparent. The favicon is the gold "M". The TMS Security and TMS Networks logos appear on their own division pages.
- **Gold labels** above headings are `<p class="eyebrow">…</p>`.
- **Navigation**: the header block is identical on every page. If you add a page, copy the header into it and add the link to all pages.

## Cookie notice and back-to-top
A simple cookie notice shows at the bottom until the visitor clicks "Got it"; the choice is remembered in their browser (`localStorage`). Its text is near the end of every HTML file (`.cookie-notice`). The back-to-top button appears after scrolling, above the WhatsApp button.

## Hosting
`.htaccess` (Apache hosts) serves the 404 page, caches images/CSS/fonts and compresses text. Uncomment the HTTPS lines once the SSL certificate is active. On non-Apache hosts, set the 404 page in the hosting panel instead.

## Enquiry form
The form doesn't need a server. It builds a message and opens WhatsApp (`wa.me`) or the visitor's email app, and the visitor presses send. Nothing is stored on the website.
Links such as `contact.html?type=quote&service=cctv#enquiry` pre-select the enquiry type and service.

## Before going live
- Confirm all public contact details and the company registration number. Hours are shown as 24/7 and the main number is labelled as the 24/7 line.
- Add PSIRA and other compliance details **only once verified** (there is a placeholder comment in the footer).
- Keep wording on planned or partner-delivered capabilities accurate, as the brief requires.
- `sitemap.xml`, the canonical URLs and the Open Graph tags use `https://www.technom.co.za/`. Update them if the domain differs.
- After launch, submit `sitemap.xml` in Google Search Console and create a Google Business Profile for the Sandton address.

## Fonts and icons
Icons are inline SVGs from Lucide (ISC licence, https://lucide.dev/license); no icon library needs loading.
Archivo is self-hosted in `/fonts` (SIL Open Font License, see `fonts/OFL-LICENSE.txt`). No requests go to Google Fonts.
