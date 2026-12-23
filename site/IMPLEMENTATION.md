# Hub Leather — static-site deployment & maintenance

Serve this folder over HTTP/HTTPS with `index.html` at the web root. HTML, CSS, JavaScript, images, fonts and the existing MP4 are local. No runtime package installation or build service is required.

## Current release: seven complete main pages

The supplied website contained only the complete `index.html` homepage. Its eight navigation links were inspected before implementation. This release adds the seven missing main pages, with original content and individually authored layouts; it does not create category pages, product-detail pages, or an online checkout.

| Existing menu label | Destination | Sections | Main-content words |
| --- | --- | ---: | ---: |
| Home | `index.html` — existing homepage | Unchanged | Unchanged |
| About Us | `about-us.html` | 7 | 683 |
| Manufacturing | `manufacturing.html` | 7 | 936 |
| Our Facility | `our-facility.html` | 7 | 785 |
| Our Products | `our-products.html` — collection overview | 7 | 883 |
| Quality & Certifications | `quality-certifications.html` | 7 | 855 |
| Exibition | `exhibition.html` | 7 | 783 |
| Contact Us | `contact-us.html` | 7 | 996 |

The original menu spelling **Exibition** is preserved. The page title uses Exhibition. Each page has its own title, description, single H1, section arrangement, imagery composition, and closing action. Fonts, colors and existing assets come from the approved site.

### Homepage protection

The homepage's complete `<head>` and main content are byte-identical to the approved pre-pages release. No section is moved, removed, restyled or rebuilt. The hero video, its poster, four text pairs, controls, categories, editorial sections and animations are unchanged. The new page CSS/JS are **not loaded on the homepage**.

The only homepage changes are necessary link connections: eight primary-menu destinations; local-home logo links; corrected topbar phone/email/address destinations; corresponding footer destinations; two existing footer labels made clickable; and the legacy sidebar logo's home destination. Current-page/landmark metadata is also added to the main navigation. No new menu item is introduced.

### Shared header and approved footer

All original navigation labels, order, IDs, logo markup and header controls remain. All eight items remain visible at every size. The existing responsive arrangement wraps the menu below the logo/KOZA row on small screens rather than hiding links. Logo dimensions and the approved homepage header layout are unchanged.

**KOZA stays on the right and remains a native `href="#"` placeholder.** It does not open a new page or external site. The header has no Play text; the supplied header never contained a separate Play element. The homepage's distinct slideshow Play/Pause control stays functional.

Inner pages reuse the shared header with a solid brand-brown surface and a subtle active-page text color. This treatment is scoped to new pages only. The approved footer structure, layout, contact details and styling are retained; its existing main-page labels now link to the new destinations. Privacy/terms labels and social placeholders are not turned into invented pages or profiles.

### Distinct page directions

- **About:** oversized editorial typography, overlapping material images, a manifesto, three principles, an immersive craft image, and chapter links.
- **Manufacturing:** a dark workshop cover, brief checklist, anchored five-stage process rail, material study, construction details and expandable questions.
- **Facility:** panoramic process-reference imagery, an offset visual sequence, a typographic Karachi address panel, visit preparation and practical questions. Imagery is not presented as a verified equipment inventory.
- **Products:** an editorial collection cover, six-family lookbook, Carry/Wear/Essentials filters, palette study and a product-brief guide. No category/detail pages or checkout are created.
- **Quality:** an inspection-lens cover, four quality perspectives, a reference study, documentation guide, downloadable buyer checklist and care considerations. No unverified certification is claimed.
- **Exhibition:** a dark poster composition, honest schedule-inquiry panel, visual showcase, meeting agenda, preparation notes and a downloadable meeting checklist. No event dates, booth details or attendance history are fabricated.
- **Contact:** direct contact card, optional email-draft assistant, inquiry pathways, published address, message guide and native FAQ disclosures.

### Progressive interactions and contact behavior

`hub-pages.js` runs only on the new pages. Scroll reveals enhance content that is visible by default. Reduced-motion preference disables reveals and hover movement; changing the preference reveals pending content immediately. Missing IntersectionObserver or disabled JavaScript does not hide page content. Native anchors, details/summary disclosures and contact links work without scripts.

The collection overview displays all six families without JavaScript. With JavaScript, native buttons filter the overview and announce the visible count. The manufacturing rail uses real section anchors; optional tracking identifies the visible stage. Both downloadable TXT files are original discussion aids, not certificates or event confirmations.

The contact assistant **prepares a draft only**:

1. Name, valid email, topic and a meaningful message are validated in the browser.
2. Draft text is displayed safely as text, never injected as HTML.
3. The user chooses **Open in your email app**, which opens a correctly encoded `mailto:` link; sending happens in their own email application.
4. A copy button uses the clipboard when available and selects the draft for manual copying if it is unavailable.
5. Editing a field hides the old draft so an outdated version is not reused.

There is no form submission endpoint, upload, database, analytics request, cookie, or local/session storage. No success state claims that a message was sent. Direct email and telephone links remain available without JavaScript. Actual mail delivery depends on the user's email application and is not tested or promised by this static site.

### Editing and rebuilding

In this complete standalone folder, edit the corresponding HTML page directly. The complete markup and all assets are included; no build step is required for hosting. Keep the shared header/footer links synchronized across the eight pages.

In the development repository, the seven bodies are independently authored under `content/pages/`, metadata is in `content/pages.json`, and `tools/build_main_pages.py` composes them with the approved shared components. `npm run pages` (also `header`, `refine`, `content`) invokes the current builder. Do not run the historical homepage/header builders over this release; they describe superseded scopes. The source/acceptance tests intentionally enforce the current approved content and route inventory.

For a future supplied KOZA URL, update the shared builder/inventory and all eight `.hlp-koza` anchors together. Keep `header.json` synchronized and update the current `#` acceptance check only after the destination is authorized.

## Dynamic video hero

- Four supplied heading/description pairs are present in the HTML. Each pair is activated together every **4,800 milliseconds**.
- `hub-hero.js` is a small dependency-free enhancement. It never reads or modifies the video element, source, playback rate or attributes.
- All headings occupy the same CSS grid row; descriptions occupy a second shared row. The rows reserve the tallest content before rotation, avoiding changing hero/CTA geometry or measurement-driven layout shifts.
- Heading and description use a synchronized 500ms opacity/6px translation transition. Existing Manrope, a balanced text wrap, and the original video overlay provide the presentation.
- Four slide selectors and a Play/Pause control are available when JavaScript runs. Arrow keys, Home and End work inside the controls.
- Fine-pointer hover pauses temporarily. Leaving resumes with a fresh reading interval. Manual slide selection or keyboard focus on the CTA/slide selectors pauses until Play is explicitly activated.
- The timer stops when the hero is off-screen or the document is hidden. It resumes without trying to catch up through skipped slides.
- Reduced motion disables automatic rotation and transitions while retaining instant manual slide selection. Changing that preference does not unexpectedly restart autoplay.
- Without JavaScript, the first pair and genuine product-section CTA remain visible; unusable slider controls are hidden. If IntersectionObserver is unavailable or fails, rotation still works and uses document visibility.
- Automatic changes do not generate live announcements. Manual selection enables polite announcements, and only the active slide is exposed to assistive technology.

`hero-slides.json` is a maintenance inventory; the browser does not fetch it. The historical premium builder renders this inventory; the current main-pages builder deliberately retains the approved hero HTML. For edits to an unpacked standalone site, update the four paired headings/descriptions in `index.html` and keep the inventory in sync. `data-interval="4800"` configures the timer, constrained by the script to 4–5 seconds.

## Six refined product cards

The existing product section remains after Leather Materials & Craftsmanship. Its categories are Shoes, Bags, Jackets, Wallets, **Belts**, and Accessories. The refined layout uses three desktop columns, two tablet columns, and one mobile column, with aligned multi-column card heights/actions and a compact 3:2 display crop from 960 × 720 local files.

Cards use the existing brown/cream identity, prominent titles, shorter descriptions, restrained 4px lift and 1.035 image zoom on fine pointers. Reduced motion disables these movements. Native lazy loading and explicit image dimensions reserve media space.

### Category destinations

The supplied source contains one homepage and no verified product/category page destinations. The six Explore More controls are therefore **native disabled buttons**, with meaningful accessible names and no frontend status copy. They do not link to `#`, invented product pages or fake catalogues.

To enable a verified category destination in the standalone HTML:

1. Replace that category's disabled `<button>` with an `<a>` using the same `btn btn-default hlp-product-card__action` classes.
2. Add the verified `href`, retain its Explore More label, arrow and accessible name, and remove the `disabled` attribute.
3. Update its `href` in `products.json`. The current main-pages builder preserves the homepage product HTML; a future category/content change needs its own scoped rebuild.
4. Test the actual destination. Enabled-state hover/focus styling is already provided.

`products.json` is not a runtime data feed; editing only that file does not update the standalone page.

## Craftsmanship and production

The Craftsmanship in Every Detail wording and content structure are unchanged. Its title now shares the products/production heading hierarchy, with stronger weight, tighter tracking, improved copy spacing and an accent integrated into the existing reveal.

Leather Production uses a warm, restrained background and one consistent description color, font size, weight and line height. Its related dark materials panel uses a matching type hierarchy with a consistent light description color. Hover no longer switches those descriptions to low-contrast dark text.

Both Material Selection entries have a layered-materials icon. Material selection, cutting/construction and quality-finishing icons all use the **existing bundled FontAwesome font**—no icon dependency was added. Their size, alignment and subtle movement are consistent. The existing factory photographs, including the mobile background-photo area, remain visible and unchanged.

## Footer

The subscription component, heading, introduction, form, email field, submit control and subscription spacers are removed from the DOM, not merely hidden. The two link groups, contact details, social icon group and copyright remain.

Spacing, heading styles, link transitions, readable colors and a restrained brown background are scoped to the footer. The primary information area uses three columns on desktop, while social icons occupy a full-width final row. Mobile has two compact link columns followed by contact details and social icons.

Existing main-page footer labels now point to the corresponding new pages, while direct contact links remain available. Privacy/terms pages and social profiles are not fabricated; those labels/icons retain their existing non-interactive state. The footer design is not rebuilt.

## Files and provenance

- `styles.css`: original theme CSS, byte-identical.
- `hub-polish.css` and `hub-polish.js`: previous responsive/reveal implementation, byte-identical to the preceding delivery.
- `hub-content.css`: styles for the refined six-card section.
- `hub-premium.css`: scoped hero/editorial/footer styles only.
- `hub-hero.js`: preceding accessible text rotation, unchanged by this main-pages release.
- `hub-header.css`: scoped navigation/KOZA layout, focus, hover and reduced-motion styling.
- `header.json`: maintenance inventory for the user-approved KOZA destination.
- `hub-pages.css` / `hub-pages.js`: new-page-only design and progressive interactions.
- `main-pages.json`: route/content audit; not a runtime data fetch.
- `resources/`: two downloadable discussion checklists, not certification documents.
- `assets/`: all original files, fonts and video are unchanged. All five earlier product images are also preserved. The belt image reuses the prior belt still life under a descriptive filename; the accessory image is a new coordinated illustration.
- `README.txt`, `snapshot.json`, `assets.json`: unchanged original-capture metadata, not a description of subsequent edits.

The product visuals are AI-generated photorealistic illustrations, not verified photographs of Hub Leather stock. Their source/usage details remain in `assets/products/README.md` for maintenance. No company history, capacity, certificates, numerical statistics or customer endorsements have been invented. There are no image-provenance/status notices on the homepage, as requested.

## Verification and remaining boundaries

Current evidence is in `review/pages/`. The complete acceptance run passed **56 new-page/reference-width checks**, **42 extra breakpoint checks**, **8 homepage preservation comparisons**, **7 no-JavaScript page checks**, and **18 additional acceptance checks**. A further **16 visual contrast/geometry checks** verify the light documentation panel and dark exhibition notes at all eight widths after visual review. Reference widths are 1920, 1600, 1440, 1366, 1024, 768, 430 and 375px; extra widths are 320, 600, 900, 1199, 1200 and 1280px.

All 645 homepage main-content elements and 20 key footer elements retain geometry and computed styling at the reference widths. All 81 prior files other than `index.html` and these maintenance notes are byte-identical. Source verification checks 382 local references, at least 500 words/seven sections per page, unique long-form paragraphs, every navigation destination and safe contact behavior. Browser checks cover real navigation, resource loading, image decoding, text bounds, visible menus, animations, keyboard/touch, native disclosures, collection filters, anchor landing, checklist downloads, draft validation/copy behavior, reduced motion, and actual homepage media playback.

Testing uses Chromium/Linux with responsive and touch emulation, not physical-device, Safari or Firefox certification. Telephone/mail/map destinations are checked against supplied details, but no calls or messages are sent and external map availability is not certified. Existing unrelated homepage backend/carousel limitations remain out of scope. No WordPress publishing or production deployment is performed.

## Preservation / rollback

The source repository retains the original `leather.zip` and every previous baseline. The current **pre-pages** baseline is `review/baselines/hub-leather-pre-pages.zip`, the verified 83-file navigation-preserving release at commit `4895b8c9ca00cf33102ab42b2d54baf1af3e9bf6`, SHA-256 `9730a123a5c55835b718572326ebe3bb9956725db4360ddc98dead7554104468`.

Earlier premium and header baselines remain historical. The original and unrelated archives are untouched. Extract a preserved baseline into a separate folder for rollback; do not replace only the homepage while leaving incompatible shared navigation behind.
