# Nuraya Medical (Durable Medical Equipment) — Website

A static website (plain HTML, CSS and JavaScript). There is no build step and nothing to install. Open the folder in VS Code and it's ready to go.

## What's built in
- **Animations**: the hero text and visual animate in on page load, sections reveal as you scroll, numbers count up, a ticker scrolls the product categories, the steps line draws in, the FAQ opens smoothly, and a progress bar runs along the top. Visitors whose system is set to reduce motion get a still version automatically.
- **Responsive**: tested on phones (390px), tablets (820px) and desktops (1440px). Phones get a slide-in menu and a sticky "Call now / Message" bar.
- **No frameworks**: one CSS file (`css/styles.css`) and one JS file (`js/main.js`). Fonts: Fraunces and Plus Jakarta Sans from Google Fonts.

## Photos
Product and lifestyle photos are loaded from Unsplash (free to use commercially under the Unsplash License, no attribution required). They are linked directly from `images.unsplash.com`, so no image files are stored in the repo.

If a photo can't load, the card shows the category icon instead, so nothing ever looks broken.

**Recommended before launch:**
1. Open the site and check every photo fits its category. Swap any you don't like: the photo IDs are in each `<img src="https://images.unsplash.com/photo-...">`.
2. For the most professional result, use the client's own photos or manufacturer images they're licensed to use (for example, CGM and ostomy products). Save them in `assets/img/` and point the `<img>` tags there. Keep the `alt` text accurate.
3. Optionally, download the Unsplash photos into `assets/img/` so the site doesn't depend on Unsplash.

| Used for | Description (alt text) | Photo page |
|---|---|---|
| blood-glucose-monitors | Blood glucose meter with a lancing device and test strips | https://unsplash.com/photos/1714642596931-2293df25c4a3 |
| continuous-glucose-monitors | Person scanning a glucose sensor on their arm with a reader | https://unsplash.com/photos/1683712805918-f59de024974c |
| walkers | Older woman resting on the seat of a rolling walker outdoors | https://unsplash.com/photos/1772791041473-429844216537 |
| wheelchairs | Black and gray manual wheelchair | https://unsplash.com/photos/1619618691037-751d1e6c9ad1 |
| canes-and-crutches | Person holding a crutch and a walking cane | https://unsplash.com/photos/1633158832532-f71e9c7ac6d6 |
| mobility-and-walking-aids | Caregiver helping an older woman walk with a walker | https://unsplash.com/photos/1773227055624-07b515ba87c5 |
| orthoses | Woman wearing a knee brace | https://unsplash.com/photos/1619684736572-cf0a43823d87 |
| nebulizer-equipment | Woman using a nebulizer mask | https://unsplash.com/photos/1645273474454-f200e9236fdf |
| respiratory-and-oxygen | Oxygen and breathing equipment on a bed | https://unsplash.com/photos/1645273474732-8fd9c63a148f |
| surgical-dressings | Bandages, dressings and first aid supplies | https://unsplash.com/photos/1765996796562-ce301df337a0 |
| wound-care | Hand wrapped in a bandage | https://unsplash.com/photos/1527456272-623855a33ca8 |
| pressure-prevention | Woman seated comfortably in a wheelchair | https://unsplash.com/photos/1540778339538-067eae485e9f |
| ostomy-supplies | Person putting on blue medical gloves | https://unsplash.com/photos/1584820927498-cfe5211fd8bf |
| urological-supplies | Shelves of labeled bins holding medical supplies | https://unsplash.com/photos/1763025747123-bb3a2e3a5ac3 |
| blood-pressure-monitors | Person using a digital blood pressure monitor with an arm cuff | https://unsplash.com/photos/1615486511484-92e172cc4fe0 |
| monitoring-and-testing | Digital ear thermometer | https://unsplash.com/photos/1583947581879-41e4c88394c3 |
| hospital-and-bed-equipment | Adjustable hospital bed | https://unsplash.com/photos/1628372095387-017d1099fc19 |
| other-equipment | Stethoscope, pill organizer, thermometer and bandages | https://unsplash.com/photos/1603398938378-e54eab446dde |
| caregiver | Caregiver spending time with an older couple | https://unsplash.com/photos/1762955911431-4c44c7c3f408 |
| caregiver2 | Caregiver helping two older women with knitting | https://unsplash.com/photos/1762955911769-d652ceaa94bb |
| cane | Hands resting on the handle of a walking cane | https://unsplash.com/photos/1627752885954-e6956866dcbf |
| clinic | Two healthcare workers in blue scrubs | https://unsplash.com/photos/1691139601099-932c01ec198b |
| wheelchair-woman | Woman sitting in a wheelchair | https://unsplash.com/photos/1565615833231-e8c91a38a012 |

## SEO & AI search (ChatGPT, Claude, Perplexity, Google AI)
Built in:
- **Structured data (JSON-LD) on every page:** `MedicalBusiness` (name, address, phone, fax, email, CHAP + Medicare credentials, service area), `WebSite`, `WebPage` with breadcrumbs. Plus `FAQPage` on the homepage, `OfferCatalog` of all 18 categories on Products, `BlogPosting` on articles, `ContactPage` on Contact.
- **Unique titles and descriptions** with "durable medical equipment" and "North Barrington, IL" keywords; canonical URLs; `noindex` on the 404 page.
- **Social sharing:** Open Graph + Twitter tags with a branded share image (`assets/share.jpg`), so links look good in texts, Facebook, LinkedIn, etc.
- **`llms.txt`:** a plain-language summary of the business, pages, products and FAQ for AI assistants.
- **`robots.txt`:** allows Google, Bing and AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended) and points to `sitemap.xml` (with last-modified dates).
- **Answer-ready content:** a 9-question FAQ on the homepage and an "at a glance" fact box on the About page, written so search engines and AI tools can quote clear, accurate answers.
- **Speed:** logo preloaded, images lazy-loaded with sizes, fonts load without blocking text.

**After launch (off-site, these matter as much as the code):**
1. **Google Search Console** and **Bing Webmaster Tools**: verify the domain and submit `https://www.nurayamedical.com/sitemap.xml`. (Bing also feeds ChatGPT search.)
2. **Google Business Profile**: update the name to Nuraya Medical, the new North Barrington address, phone, website and category "Medical supply store". Add photos and ask happy customers for reviews.
3. **Same name, address and phone everywhere** (Yelp, Apple Maps, Bing Places, Medicare supplier directory, Facebook). Old Jilani/Elk Grove listings confuse Google and AI tools.
4. **Redirects:** point jilanimedical.com to nurayamedical.com so old links and rankings carry over.
5. If the client publishes business hours, add them to the site and to `openingHours` in the structured data.
6. Test at https://search.google.com/test/rich-results and https://validator.schema.org once live.

## Accessibility (ADA / WCAG 2.1 AA)
The site was built and checked against WCAG 2.1 Level AA, the standard courts and the DOJ use for ADA website compliance:
- Skip-to-content link, landmarks (header/nav/main/footer), breadcrumb navigation, one H1 per page and heading levels in order
- Every text color pair meets AA contrast (4.5:1 for body text, 3:1 for large text). The orange buttons were darkened for this; keep `--accent-bright` for decoration only.
- Full keyboard support: visible focus outlines, focus moves into the mobile menu and is trapped there, Esc closes it, and focus returns to the menu button
- **"Pause animations" button** in the top bar (WCAG 2.2.2). The choice is remembered. Motion is also switched off automatically for anyone with "reduce motion" turned on in their device settings
- Alt text on meaningful images; decorative images and graphics are hidden from screen readers
- Links that open a new tab say so to screen readers; the file type is shown for downloads
- Layout reflows at 320px wide (400% zoom) with no sideways scrolling
- `accessibility.html`: an accessibility statement with contact information, linked in the footer

**Keep it compliant:**
- Write real `alt` text for every new photo (or `alt=""` if it's purely decorative).
- The PDF and Word forms need to be accessible too (tagged PDF, real headings and form fields). Old scanned PDFs are the most common gap.
- After any change, test with the keyboard only (Tab / Shift+Tab / Enter) and run a free checker such as WAVE (wave.webaim.org) or Lighthouse in Chrome DevTools.
- No website can be "certified" ADA compliant. Conformance with WCAG 2.1 AA plus the accessibility statement is the accepted standard.

## Preview locally
- In VS Code, install the **Live Server** extension, then right-click `index.html` and choose **Open with Live Server**.
- Or just double-click `index.html` to open it in a browser.

## Before launch: checklist
1. **Logo**: done. `assets/logo.png` is the client's logo (background removed, cropped). To swap it later, replace that file and keep the same name. `assets/logo.webp` is a smaller copy if you ever need it.
2. **Brand colors**: edit the variables at the top of `css/styles.css` (`--brand`, `--accent`, etc.) to match the new logo.
3. **Forms**: add `DME-Referral-Form.pdf` and `CGM-Libre-Order-Form.docx` to the `forms/` folder (see `forms/README.txt`).
4. **Privacy Notice**: `privacy.html` uses placeholder language. Have the client review it.
5. **Business hours**: not on the old site. Add them to the top bar or the contact page if the client wants them shown.
6. **Core values**: the four values on `about.html` were written for this site. Confirm them with the client.

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About Us, Mission/Vision, Core Values, CHAP |
| `products.html` | All 18 product categories, with category filters |
| `referral-forms.html` | DME Referral & CGM Libre order forms |
| `blog.html` + `blog-*.html` | Blog and 3 articles |
| `contact.html` | Contact details and map |
| `privacy.html` | Privacy Notice / Do Not Sell |
| `accessibility.html` | Accessibility statement |
| `llms.txt`, `robots.txt`, `sitemap.xml` | Search engine and AI assistant files |
| `404.html` | Not-found page (GitHub Pages uses it automatically) |

Header and footer are repeated in every page. If you change a nav link or phone number, use Find & Replace across files.

## Deploy to GitHub Pages
1. Create a new repository on GitHub (for example, `nuraya-medical`).
2. In VS Code: **Source Control** → **Initialize Repository** → commit → **Publish Branch** (or upload the files on github.com).
3. On GitHub, go to **Settings → Pages**, set **Source** to *Deploy from a branch*, and choose **main** / **root**. Save.
4. The site goes live at `https://<username>.github.io/nuraya-medical/` within a minute or two.

### Custom domain (nurayamedical.com)
1. Under **Settings → Pages → Custom domain**, enter `www.nurayamedical.com`. GitHub creates a `CNAME` file in the repo.
2. At the domain registrar, add a **CNAME** record: `www` → `<username>.github.io`.
3. For the bare domain, add **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
4. Once DNS has propagated, check **Enforce HTTPS**.

**Old URLs:** the WordPress site used URLs like `/medical-equipment-and-supplies-about-us`. Those links will return 404 on the new site. You can keep them working by adding small redirect pages, or by doing it at the DNS/host level.
