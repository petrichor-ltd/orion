# Agent Notes

## 2026-06-04 prompt

- Website repo: `/Users/tobliao/Documents/workspace/petrichor-ltd/orion/orion`.
- Mobile/source repo: `/Users/tobliao/Documents/workspace/petrichor-ltd/orion/orion-sri`.
- Cloud server repo: `/Users/tobliao/Documents/workspace/petrichor-ltd/orion/orion-server`.
- Product context: Orion is an EEG-based fragrance testing platform using Muse 2 / Muse S devices, an Android Capacitor app, an embedded Python/FastAPI backend, and SRI/ARI-style algorithmic scoring.
- Experiment context: one no-fragrance baseline trial plus six fragrance trials; each trial uses ready, smell, and rest phases. Current README documents 5s ready, 6s smell, and 8s rest.
- Algorithm context: SRI is based on alpha/theta relaxation activity relative to beta alertness activity, normalized against the baseline trial and mapped into a 0-100 score.
- Data context: the cloud server uploads completed sessions to FastAPI and PostgreSQL, including participants, sessions, trials, raw EEG arrays, fragrance score snapshots, and future ML export tables/views.
- Website direction requested: clean, innovative, professional, mindful, product-focused, elegant animation, high-quality generated imagery inspired by local `img/` screenshots but not copied exactly.
- Static hosting requirement: keep the website deployable as plain static files for GitHub Pages; avoid framework/build-step assumptions unless the user later requests them.
- Asset rule for this prompt: generated images were copied into `assets/` and optimized to WebP while keeping PNG fallbacks.

## 2026-06-04 prompt 2

- User prefers the generated design concept more closely than the first implementation.
- Hero requirement: the first product image should behave like an integrated hero background, not an isolated framed card.
- Language requirement: default site language is Traditional Chinese with an English switch in the top-right header area.
- CTA/demo email for this revision: `toby.liao@petrichor.tw`.
- Typography direction: avoid the heavy editorial serif feel; use an elegant, mindful sans-serif system that works for Traditional Chinese and English.
- Design fidelity target: closer to the concept screenshot, especially hero integration, compact nav, warm clinical background, workflow section immediately after the hero, dark science band, kit section, and final contact band.

## 2026-06-04 prompt 3

- Front-facing website copy should not expose implementation details such as FastAPI, PostgreSQL, API keys, schemas, or Python backend internals.
- Preferred product-language framing: "Android 系統與嵌入式架構" and "雲端資料庫資料存儲" rather than backend technology names.
- Workflow card icons should sit visually above the media card with a clear z-index and border, keeping the half-overlap look without appearing hidden behind the image.
- Brainstorming direction requested: mindful product interactions that make the site feel calmer and more interactive without becoming gimmicky.

## 2026-06-13 prompt

- User approved the fundraising-oriented landing-page plan and asked for direct implementation.
- Lead capture should remain static and GitHub Pages compatible: no backend, no external form service, use a generated `mailto:` to `toby.liao@petrichor.tw`.
- Do not publish unverified traction numbers, customer logos, partner names, or clinical claims; use capability proof such as Muse readiness, baseline-controlled workflow, demo-ready kit, and cloud research records.
- Site should become more commercial while preserving the calm/professional/mindful Orion visual system and Traditional Chinese default with English switch.
- Required new surfaces: problem framing, capability proof strip, interactive session demo, use-case cards, stronger trust/science framing, and a demo/contact form.

## 2026-06-13 prompt 2

- User wants lower perceived density through stronger typography, more engaging but still mindful animations, and additional imagery where the page feels empty.
- Added a generated investor/demo meeting image to support the commercial narrative; keep it as a project asset in `assets/` with PNG source and WebP optimized version.
- Center statements should speak more directly to investor persuasion and trial/demo value, not only product mechanics.
- Animation direction: subtle text/image/card motion, hover tilt, signal pulse, and light sweep effects; avoid aggressive startup-style effects that weaken clinical credibility.

## 2026-06-13 prompt 3

- Product accuracy is now the design baseline: use the provided real Muse device photo and the provided real Orion Android app screenshot when the page references hardware or app UI.
- Do not use generated imagery that changes the Muse form factor, invents a fake tablet/app interface, or crops the product in a way that makes the right-side copy feel disconnected.
- Traditional Chinese mode must be fully localized. Avoid mixed English UI terms such as demo, session, trial, baseline, pilot, Wellness / clinic, Product demo, Built for, or Trust & science unless the term is a product/technical name like Orion, Muse, EEG, SRI/ARI, Android, LibMuse, or OSC.
- Hero typography must leave room for product imagery. The main claim should feel persuasive and calm, not oversized or pressing into the product visual.
- Future generated assets can still support mood or background, but they should not be used as evidence of the exact hardware or app screen unless based on verified source imagery and visually checked.

## 2026-06-13 prompt 4

- User rejected the previous visual direction as less professional than the earlier version; future changes should be treated as a layout reset, not incremental ornamentation.
- Muse hardware imagery must use a verified Muse form factor. A cleaner source was taken from the official Muse 2 product gallery and processed into a cropped transparent asset; do not return to the rough wooden-table cutout with shadow remnants.
- Avoid using key hardware or app screenshots as oversized CSS background images. Use explicit `<picture>/<img>` media with `object-fit: contain` so product edges are not accidentally clipped.
- Hero, workflow, thesis, and kit sections should feel like one investor-facing product narrative: integrated product stage first, contained app/device proof, then clear conversion to `toby.liao@petrichor.tw`.
- Keep transparent cutouts on light product stages unless the matte is manually verified on a dark background; faint antialiasing is much more visible on dark teal.

## 2026-06-13 prompt 5

- Investor suitability should be implied through product maturity, clarity, and commercial polish; avoid making "投資人" the visible subject of public website copy.
- The website should sell the product through outcomes, not explain the fundraising logic. Prefer concise labels such as "展示" and "測試體驗" over persuasive/meta commentary.
- Use the newly provided real Orion report screenshots as product evidence, especially the completed report and PDF-style report views, rather than generated app interfaces.
- Workflow copy should be direct: one flow should let users understand the product once, without saying the site needs to explain itself again.
- Fragrance kit visuals should avoid unexplained colored blocks. Represent six sleep-oriented aroma samples with clear bottle shapes, labels, and botanical icons such as lavender, clary sage, chamomile, cedarwood, sandalwood, and bergamot.

## 2026-06-13 prompt 6

- Hero must open with a full product overview: Muse device, six aroma samples, tablet/app analysis, and atomizer should be visible together using `assets/orion-kit.webp` with `assets/orion-kit.png` fallback.
- The previous hero composition with the report screen and Muse device is valuable, but it belongs in the result-report section titled "測試結束後，不只得到分數，也得到交付的報告"; do not keep the old three-icon/PDF-note layout there.
- Public copy should be more commercially direct for fundraising readiness, while still implying investor fit through product maturity rather than repeatedly naming investors.
- Typography direction for this pass: use a more literary Traditional Chinese heading style with `Noto Serif TC` while keeping body/UI text readable with `Noto Sans TC`.
- Fragrance samples must match `/Users/tobliao/Documents/workspace/petrichor-ltd/orion/orion-sri/config/fragrances.csv`: 乳香、岩蘭草、鼠尾草、依蘭、甜橙、薰衣草. Short labels are preferred over long essential-oil names.

## 2026-06-14 prompt

- User feels the page is too stretched out and not concentrated enough; reduce vertical section length, empty spacing, and large gaps before adding any new sections.
- The proof/problem area immediately after the hero should be more compact and information-dense. A 2x2 card layout is preferred over tall stacked items on desktop.
- Typography should feel more literary without becoming decorative: use a warm Traditional Chinese serif for major headings and a clean sans-serif for UI/body copy.
- Copy should push harder toward product value and decision-making: emphasize runnable on-site testing, six-aroma comparison, comparable EEG indicators, report delivery, and follow-up momentum.
- Avoid section transitions that feel like accidental blank space; report/product proof sections should connect tightly after the problem cards.

## 2026-06-15 prompt

- User feedback: the serif heading direction is not working; keep title and body typography unified in a clean Traditional Chinese sans-serif system.
- Content should be simpler and easier for users to read, while still signaling product maturity for professional and funding-oriented readers.
- Keep Traditional Chinese and English messaging in sync: same hierarchy, same claims, similarly concise density.

## 2026-07-12 prompt

- Exhibition collateral should use the product name `Orion AI` and the approved company name for that document.
- The primary one-page format is English A4 portrait, aimed at non-technical visitors, potential buyers, suppliers, distributors, agency partners, and funding-oriented audiences.
- Lead with the real product kit and a simple four-step experience; keep technical depth restrained while preserving credibility through baseline comparison, SRI / ARI indicators, cloud records, and a deliverable report.
- The conversion goal is direct inquiry about product pricing, distributor terms, agency partnerships, and live demonstrations.

## 2026-07-12 prompt 2

- For exhibition one-page DM work, benchmark current sell-sheet guidance and apply a closed-loop review: compile, validate A4/page count, render, inspect visually, and decode the embedded QR from the final rendered page.
- Prioritize the product over company or commercial detail. Use the real kit photo, live EEG interface, and result-report screenshot so a passerby can understand the product within seconds.
- Keep the CTA simple: invite interested visitors to contact the team. Detailed pricing and agency terms can follow in conversation.
- Use the supplied official LINE QR image without cropping, rotation, filters, or destructive resampling, and verify it resolves to `https://lin.ee/XXL9DlJ` after final PDF rendering.

## 2026-07-13 prompt

- Avoid generic AI-marketing language and synthetic visual motifs in exhibition collateral. Prefer direct human wording such as “See how the brain responds to scent.”
- Use the actual blue Android launcher icon from `orion-sri`; do not invent a segmented circular logo with an orange dot.
- Never force product images or screenshots into mismatched width/height dimensions. Preserve the native 4:3 kit image and 1340:800 app screenshot ratios without cropping.
- Raise information density through tighter editorial grids and larger type, not through longer paragraphs or more technical detail.

## 2026-07-13 prompt 2

- Exhibition PDFs must be benchmarked against real medical-device and B2B sell sheets before redesign. Lead with an authentic product photograph, a single outcome-led headline, concrete product facts, visual proof, and one decisive CTA.
- Use one clean type family with explicitly mapped upright and bold faces. macOS TTC font collections must specify face indexes so bold text cannot silently render as italic.
- Information density is a measurable QA gate, not a request to add paragraphs. Target a rendered non-white content ratio between 35% and 82% while preserving clear hierarchy and safe margins.
- Do not deliver an A4 PDF until the final rendered page passes: one-page A4 geometry, required copy, native image proportions, at least 300 PPI for every embedded image, embedded/subsetted Unicode fonts, no TeX box warnings, less than 5 MB, and QR decoding from the complete rendered page.
- Final visual inspection remains mandatory after automated checks; reject any version with clipped screenshots, stretched images, accidental whitespace, typeface mapping errors, weak hierarchy, or footer collisions.

## 2026-07-13 prompt 3

- Passing technical QA is not enough: exhibition collateral must also form a deliberate visual story. Avoid rigid white-page specification-sheet layouts when the product needs to feel premium, mindful, and commercially mature.
- Use Optima for humanist display typography and Helvetica Neue for compact technical copy. Verify both exact font families are embedded in the final PDF, with explicit TTC face indexes.
- Build visual hierarchy through a cool-white product stage, one warm coral accent, an elevated proof strip, a concise four-step rhythm, a dark interface-proof section, and a clean CTA footer. Do not add arbitrary multicolour categories.
- Product evidence should feel integrated: complete kit first, concrete `4 / 6 / 1` facts second, repeatable workflow third, then full-aspect live-session and report screenshots.
- Preserve authentic product and application images without cropping, stretching, overlays, or decorative effects that obscure the actual hardware or interface.

## 2026-07-13 prompt 4

- Exhibition collateral requires separate English and Traditional Chinese A4 PDFs. English uses fully localized English UI screenshots; Traditional Chinese keeps the original Chinese application screenshots.
- The English screenshot localization must preserve the real app layout, waveforms, readings, status/navigation bars, and report structure. Verify key English UI labels with OCR.
- The footer must include `https://orion.petrichor.tw/`, `petrichortpe@gmail.com`, and the verified official LINE QR.

## 2026-07-13 prompt 5

- Use `Orion AI` as the product name. Treat `Orient AI` and `Patrick Kerr's Consulting CEO` as transcription errors.

## 2026-07-13 prompt 6

- Center the `4 / 6 / 1` proof numbers and their full columns using fixed coordinates and fixed widths; do not rely on flexible `hfill` spacing.
- Explain the four Muse sensors in plain language: two forehead and two ear-side sensors. Do not list TP9, AF7, AF8, or TP10 in public sell-sheet copy.
- Reuse the verified transparent Muse cutout in an actual media gap, without covering headings or process content.

## 2026-07-13 prompt 7

- Public product messaging should focus on SRI only. Remove ARI from English and Traditional Chinese marketing copy and fail verification if ARI returns.

## 2026-07-13 prompt 8

- Remove banner and hero filler such as `PORTABLE RESEARCH KIT`, `EEG x FRAGRANCE x EVIDENCE`, and `Portable EEG + fragrance research`. Increase the main claim and useful body copy instead.
- Cleaner does not mean emptier: every retained line must explain the product, workflow, evidence, or next action.

## 2026-07-13 prompt 9

- English hero title is `Make Fragrance Response Visible.` in Title Case, with wider leading and a short coral rule aligned above the title.
- Increase list leading, keep the sensor description within two lines, and slightly reduce both interface screenshots so the dark proof section retains visible bottom breathing room.
- A centered brand banner must align the app icon, `Orion AI`, and company name on one center axis. Use explicit fixed-width centering to prevent LaTeX node alignment drift.

## 2026-07-13 prompt 10

- Avoid unexplained vertical gaps between a section subtitle and its content. The four workflow columns must sit close enough to the baseline-to-report introduction to read as one section.
- Keep the banner visually pure: no category labels or secondary marketing phrases. Brand, company, and the actual app icon are sufficient.

## 2026-07-13 prompt 11

- The app icon belongs beside the `Orion AI` wordmark in a compact horizontal masthead, not above it. This preserves vertical space and makes the brand read as one unit.
- Move website, email, inquiry context, and the official LINE QR into the header. Do not reserve a separate light footer for contact information.
- Use the recovered page-bottom space for product value: SRI comparison, session history, and shareable PDF delivery.
- The `4 / 6 / 1` proof strip must use short labels, short descriptions, fixed column centers, and generous horizontal padding. Reject any version where a line approaches the column divider or card edge.
- Extend the dark evidence section to the bottom of the page so the real interface screenshots and deliverables read as one integrated outcome section.

## 2026-07-13 prompt 12

- Once the exhibition copy is approved, freeze the content and resolve remaining issues through position, spacing, and leading adjustments only.
- Keep a clear visual gap between the `4 / 6 / 1` proof strip and the workflow heading. Move the workflow title, subtitle, rules, steps, and Muse cutout as one coordinated unit so their alignment remains intact.

## 2026-07-13 prompt 13

- Align the masthead by visual center, not shared top coordinates: the icon and two-line brand lockup may need to sit lower than the taller QR code.
- Use explicit full-width centering for every line in the `4 / 6 / 1` proof columns, including the short muted descriptions.
- The hero claim and supporting copy use 1.5 line spacing. Keep a deliberate white buffer below the pale product stage before the workflow begins, and increase the small blue evidence labels without disturbing the screenshots.

## 2026-07-13 prompt 14

- Final exhibition review must cover three viewing modes: recognition from a distance, readable product evidence at hand-held A4 size, and successful contact conversion through the printed LINE QR.
- After layout stability is reached, prioritize optical line breaks, screenshot legibility, and CTA clarity over adding more copy or decorative elements.

## 2026-07-13 prompt 15

- Final QA must audit English and Traditional Chinese independently. Shared coordinates do not guarantee equivalent typography because line length, punctuation, visual weight, and wrapping differ by language.
- Separate recommendations into shared layout issues, English-specific typography, Chinese-specific typography, exhibition conversion, and print production so each revision has a testable purpose.

## 2026-07-13 prompt 16

- When all final-review recommendations are approved, implement them as one controlled convergence pass: bilingual optical line breaks, precise proof-strip semantics, authentic screenshot details, direct inquiry language, and print packaging must be verified together.
- A print-ready edition uses 3 mm bleed and an A4 TrimBox, but final CMYK conversion must wait for the printer's actual ICC profile. Never apply an arbitrary color profile to product photography.
- Screenshot enlargements must be visibly labeled as details so they improve legibility without being mistaken for overlapping or duplicated interfaces.

## 2026-07-13 prompt 17

- For this exhibition one-pager, show each application screenshot once at full aspect ratio. Do not overlay magnified helper images, even when labeled, because they read as accidental UI overlap.
- Express the desired "direct thought" value without claiming mind reading or lossless neural access: capture a closer-to-the-moment response before memory and language reshape the experience.
- Keep the approved two-line hero claim, then use more generous leading and one concise value proposition to occupy the supporting-copy area intentionally.

## 2026-07-13 prompt 18

- Keep exactly two final one-pager PDFs: one English A4 screen edition and one Traditional Chinese A4 screen edition. Do not create print, bleed, legacy, or duplicate output copies unless explicitly requested again.

## 2026-07-19 prompt 19

- Website demo-booking visibility must be controlled by one numeric JavaScript flag: `SHOW_DEMO_BOOKING = 0` hides the header CTA, hero CTA, and green contact section; changing it to `1` restores all three.
- When booking is hidden, remove dead contact navigation and avoid running hidden form or particle-canvas behavior.
- Public sample labels are temporary product codes `C000` through `C005` in both languages; internal aroma keys may remain unchanged.
- The one-page website needs a bilingual team section describing user-needs discovery, product validation, programming, Android and embedded integration, device data streaming, and iterative product maturity.

## 2026-07-19 prompt 20

- Do not use `more than one year` as a standalone proof point in the team section. Duration alone is weak evidence and reads awkwardly when isolated.
- Make the team story persuasive through demonstrated system scope and product outcomes: complete hardware-software integration, real workflow validation, stable operation, repeatable testing, and deliverable reports.
- The team section should explain what the team built, how it works across disciplines, and how it is validated.

## 2026-07-19 prompt 21

- Team credibility may reference senior engineers and technology leaders with experience at leading U.S. multinational companies, plus senior investment, business development, regional commercial, and financial-analysis leadership.
- Avoid listing titles as a resume. Explain how the cross-functional experience shapes Orion's system architecture, product logic, operating decisions, and path to market.
- Keep the Chinese and English team narratives synchronized and outcome-led.

## 2026-07-19 prompt 22

- Refer to the business-development role once as `商業拓展主管`; do not repeat separate staff and manager versions of the same function.
- Team copy should address buyers directly through product confidence, not explain a second marketing rationale to them.
- Keep the leadership paragraph concise: establish cross-functional senior experience, then connect it to technical feasibility, user experience, commercial value, and market adoption.

## 2026-07-19 prompt 23

- Keep the team name consistent across the two website languages.

## 2026-07-20 prompt 24

- Before closing a website revision, rerun the complete pending-work audit: static syntax, bilingual content, feature-flag state, sample codes, team identity, navigation, desktop layout, and mobile overflow.
- A task is not complete merely because the requested text exists; verify the rendered state and confirm hidden sections do not leave dead navigation or background work.

## 2026-07-20 prompt 25

- When an in-progress visual review is interrupted, resume from the latest verified state and finish the remaining checks without reopening completed design decisions.

## 2026-07-20 prompt 26

- Public website copy and imagery must use brand-neutral EEG terminology. Do not expose third-party hardware brand names, logos, product variants, or brand-specific alt text.
- Traditional Chinese uses `整合腦波 EEG` for the kit capability; English uses `EEG`.
- Keep the EEG headband visual, but use the approved no-brand image asset and neutral filename.

## 2026-07-20 prompt 27

- If image generation is interrupted, resume the same precise edit and reject outputs that alter the required product presentation or leave visible branding.

## 2026-07-20 prompt 28

- Removing an image background means delivering a real alpha-channel PNG/WebP; CSS blend modes are not an acceptable substitute.
- Validate transparent corners, internal cutouts, edge color, and the final rendered composition before replacing a product asset in every website location.

## 2026-09-02 prompt 29

- This repository is scoped to the public Orion static website. Keep only runtime website source and referenced production assets under version control.
- Ignore local build directories, generated documents, contracts, PDFs, QA output, design references, client-specific collateral, retired branded assets, and operating-system metadata.
- When removing previously tracked non-website files, preserve the local copies and remove them from the Git index only.

## 2026-09-06 prompt 30

- Before another visual revision, audit the rendered desktop and mobile page as a complete product story: section purpose, repeated claims, page length, responsive density, bilingual parity, feature flags, and image integrity.
- Prioritize a concise product narrative over adding more effects or content. The strongest existing product visuals should carry the page, while weak or duplicated explanatory sections should be removed.

## 2026-09-06 prompt 31

- When implementation is approved, use a subtractive redesign: preserve the hero, real four-step workflow, report, science, use cases, kit, and team; remove duplicated proof and process interfaces.
- Keep the supplier-safe booking flag disabled, use SRI-only public copy, and verify both languages at desktop and mobile sizes before considering the revision complete.
- Version static CSS and JavaScript URLs when a deployment may otherwise serve stale bilingual content or layout rules.

## 2026-09-06 prompt 32

- Do not hide core website content behind scroll-triggered opacity. A static product page must remain complete during fast scrolling, local-file viewing, full-page capture, script delay, and reduced-motion use.
- Avoid long-distance native smooth scrolling with a fixed header; navigation should land immediately at the section's existing scroll margin.
- Keep motion limited to self-contained visuals such as product float, signal drawing, counters, and workflow state so animation cannot be mistaken for broken layout.

## 2026-09-06 prompt 33

- Mobile QA must check internal component intersections, not only document-level horizontal overflow; badges, labels, scores, and localized status text must never cover one another.
- A fixed mobile header should form a stable full-width top edge so content from the previous section cannot appear above it after anchor navigation.
- Investor-facing data visuals must look complete at every visible animation frame. Decorative motion may not make a chart or product state resemble an unfinished render.

## 2026-09-07 prompt 34

- Orion social avatars should communicate EEG sensing and fragrance perception through one simple abstract mark, without text or third-party product imagery.
- Keep the complete mark inside a circular-crop safe area and verify it at both profile size and 40px list size before adopting it.

## 2026-09-07 prompt 35

- Prefer the established blue Android App symbol for Orion social avatars instead of combining multiple EEG and fragrance metaphors.
- The LINE avatar should contain only the existing blue geometric mark on a solid dark navy field, with no secondary decoration.

## 2026-12-01 prompt 36

- In client introductions, present Orion AI as a self-developed product example spanning EEG device integration, Android, web and administration, cloud data storage, and report generation.
- Describe industrial AI, workflow automation, and R&D productivity as potential project scopes. Claim sales or industry deployments only when confirmed.

## 2026-12-01 prompt 37

- Pair client-ready introductory copy with an A4 technical brief when asked for a PDF. Explain the Orion AI architecture with verified product details and use measurable acceptance criteria for proposed projects.
- Store external collateral and its source in the ignored document directories. Render and inspect every PDF page before sharing.

## 2026-12-02 prompt 38

- For a targeted client brief, cross-check recipient fit, product evidence, and localized copy. Lead with the customer's use cases and make each pilot's inputs and acceptance criteria concrete.
- Localize headings, captions, and PDF metadata together. Retain the official English company name, and show original product data views without exposing unrelated interface text or participant details.

## 2026-12-11 prompt 39

- Use Orion AI Lab as the team identity in both website languages, including the HTML fallback, translated team copy, and footer. Omit company registration numbers and retired branding from public website files.

## 2026-12-25 prompt 40

- Completed a four-agent website review covering content, accessibility, static delivery, and responsive runtime behavior, followed by rendered desktop/mobile checks and cross-review.
- Confirmed mobile menu scroll lock across the desktop breakpoint, landscape menu overflow, stale canvas sizing on resize, low-contrast score labeling, and Chinese application screenshots in the English page. These remain review findings pending implementation.
- Recommended exposing the report clearly, identifying illustrative scores, reducing repeated product messaging, and adding shareable language state and social preview metadata. Preserve the supplier-safe booking policy when designing the visitor's next step.

## 2026-12-25 prompt 41

- Implemented the approved review recommendations with three specialist agents and independent integration QA. The page now has five visible sections: product overview, kit/workflow, report/method, use cases, and team. Remove repetition before adding more panels or decorative analytics.
- Keep `SHOW_DEMO_BOOKING = 0`. The visitor's primary action is viewing a report example, not bypassing distribution partners to book directly. Retain Orion AI Lab, SRI-only copy, C000-C005, Traditional Chinese default, and synchronized English.
- Mobile navigation now supports short landscape viewports, Escape, focus leaving the disclosure, section-focus navigation, and automatic unlock/reset across the desktop breakpoint. No-JS navigation remains usable in normal document flow.
- Canvas rendering follows container dimensions and device pixel ratio, pauses offscreen or when the document is hidden, and redraws a static frame for reduced motion. Never set fixed inline canvas CSS dimensions that survive a viewport resize.
- Language state is shareable via `?lang=en` or `?lang=zh`, preserving unrelated parameters and fragments, with reload/back/forward support. Localized image sources, alt text, dimensions, and report fallback links change together. Added canonical, Open Graph, and Twitter preview metadata; external crawler caches require deployment to verify.
- New website image assets render the app's real EEGPlot and SummaryPage components using anonymous synthetic data. They are labeled as simulated examples, not evidence of measured outcomes. Source/asset provenance and overflow checks are in ignored `tmp/capture/`. The PDF component had an existing English overflow, so its diagnostic captures must not replace the clean SummaryPage assets.
- Product timing is one programmed run of 125 seconds, excluding setup and fit checks, not a complete participant visit or all repeated runs. Four channels at 256 Hz, Android/Bluetooth, local PDF generation, and cloud records were checked against the application source. Commercial kit contents, compatible hardware, and cloud permissions must be confirmed through the distribution configuration.
- Closed-loop checks passed: `node --check script.js`, `git diff --check`, 20 bilingual responsive cases from 320px to 1440px including 844x320 landscape, workflow intersections, booking visibility, image language/dimensions, dialog/Escape/backdrop/focus return, no-JS navigation, local-file language switching, history state, and canvas pixel/animation checks. No page errors or asset-load failures were captured. Desktop/mobile screenshots were reviewed; Safari and Firefox were not tested.
- Reusable integration harness and screenshots remain ignored under `tmp/website-qa.cjs` and `tmp/website-qa/`; do not commit capture dependencies or QA output. No new runtime dependency, backend, form service, or build step was introduced.

## 2026-12-25 prompt 42

- Audience correction: the public website is for everyday visitors, not a technical buyer or investment committee. This supersedes earlier directions to foreground specifications, sample codes, corporate use cases, and commercial credentials. Lead with what Orion is, what the experience feels like, and what visitors can revisit afterwards.
- Replaced the specification table, aroma codes, four-stage engineering flow, score panels, and B2B audience cards with a short introduction, three human-centered steps (wear, experience, revisit), a record overview, and plain-language FAQs. Removed obsolete translation groups and canvas/counter runtime instead of leaving inactive technical interfaces in the page.
- Traditional Chinese and English remain synchronized. Explain brainwaves in one accessible sentence; do not imply mind-reading, preference detection, proven efficacy, personalized suitability, diagnosis, or treatment. Keep those interpretation limits available in the FAQs.
- Report screenshots remain genuine app-rendered examples with synthetic-data labels, but now sit behind an optional native disclosure. Default reading should not confront visitors with signal units, SRI tables, scores, or technical report headings. The enlarged report and no-JS image fallback remain available on request.
- Added desktop and portrait product-scene photographs derived from the approved kit reference: `orion-sensory-hero.webp` and `orion-sensory-mobile.webp` (about 187 KiB together). Treat these as product context, not evidence of measured outcomes. Preserve the open-ended headband and show all equipment without stretching or cropping. The hero is an integrated background scene, not a framed media card; portrait and short-landscape layouts have separate treatment.
- Keep typography unified, headings deliberately broken at meaningful phrases, restrained forest/clay accents, white page bands, and compact readable spacing. Avoid unexplained numbered highlights, specification-style decoration, futuristic animations, and repeated team-brand labels.
- Preserve Orion AI Lab, the disabled three-place booking flag, supplier-safe next-step wording, static deployment, keyboard navigation, URL language/history, localized images, native FAQs, and report-dialog behavior. Retired app-preview images are kept locally through `.gitignore`, not shipped as unused technical assets.
- Two specialist agents cross-checked copy/runtime and styling. Parent integration addressed their short-landscape CTA, default technical screenshot, and corporate-tone findings. Closed-loop Chromium QA passed 26 bilingual viewport cases from 320px to 1920px, including 568x320 and 844x320; equipment crop/copy-intersection checks; FAQ/report disclosure; dialog keyboard/focus; no-JS navigation; file-URL language switching; and source/translation/asset checks. No runtime or asset-load errors were captured. Desktop, mobile, and landscape screenshots were visually reviewed. Safari/Firefox were not tested, and deployment/share-crawler behavior remains unverified until publication.
- Updated reusable QA in ignored `tmp/website-qa.cjs`, with current screenshots/results in `tmp/consumer-qa/`. Do not commit QA dependencies or generated diagnostics.

## 2026-12-26 prompt 43

- User requests a UI-design and page-structure assessment after reporting strong image boundaries. This turn is analysis only: do not change the website layout until a subsequent implementation request. Only project notes and ignored review captures were updated.
- Reproduced the supplied composition at a 1087x710 CSS viewport: the header is 72px high, hero about 708px, and its 534x300px scene begins around y480 and ends around y780, outside the first viewport. At 1130px the scene abruptly returns to a background composition. The 1120px breakpoint, fixed media width, and top-only fade cause the visible pasted-image appearance and empty upper-right area.
- Overflow and equipment-boundary tests are necessary but are not visual-design acceptance. Add short laptop/tablet viewport heights, near-breakpoint comparisons, first-screen product visibility, surface continuity, and intentional image/text balance to visual QA. Do not equate a passing responsive matrix with aesthetic approval.
- Recommended priorities: redesign the hero composition coherently across desktop/tablet/mobile; reduce abrupt background and divider changes; refine heading/body hierarchy and line lengths within the existing unified font; merge repeated introduction/process messaging; use each visual to convey a different product detail; and lower the visual weight of team copy relative to visitor questions.
- Keep a consumer-first narrative. A genuine wearing/scent-experience photograph would explain use better than another equipment still life. The results section should communicate the takeaway through a truthful accessible record preview rather than repeat the kit photo. Do not fabricate product UI, results, efficacy, or unavailable features to make the page more persuasive.
- Proposed structure for discussion: product scene and concise introduction -> one integrated experience section -> what visitors take away -> FAQ with brief team/partner information. Preserve bilingual parity, real product geometry, the three-step experience, optional detailed reports, and disabled booking policy.
- Review captures and measured geometry are local diagnostics under ignored `tmp/ui-review-20261226/`. No HTML, CSS, JavaScript, production images, deployment, or commits were changed in this prompt.

## 2026-12-26 prompt 44

- User approved implementing the UI assessment. Consolidated the page to four visible sections: full product scene, combined introduction/experience, record takeaway, and FAQ with a secondary team aside. Navigation now has three distinct destinations, not separate introduction/process links leading to repeated material.
- Replaced the layered hero breakpoint patches with a consistent edge-to-edge desktop/tablet scene. In the exact 1087x710 complaint viewport and adjacent 1130x710 viewport, the hero is now 560px high and the photograph spans the viewport; equipment no longer drops into a separate 534px image. Portrait and short-landscape art direction remain explicit, with all equipment visible.
- Generated a new crop-safe 2:1 scene from the approved product reference using built-in image_gen; optimized final asset is `assets/orion-sensory-wide.webp` (1774x887, 85,800 bytes). Full public generation prompt, source path, and conversion settings are recorded in ignored `tmp/ui-refine-qa/hero-generation.md`. Keep product geometry/branding neutral and do not confuse a styled product scene with measured evidence.
- Reduced the wordmark size, kept one sans-serif family, controlled bilingual hero line breaks, and removed alternating section surfaces and decorative process rules. Use spacing and alignment for hierarchy; retain borders only where they clarify native FAQs, the real document preview, or form controls.
- The three-step experience retains the existing actual device cutout because no genuine wearing/participant photo was supplied. Do not fabricate a use photo and present it as a deployment. Replace with an accurate real-use photograph when one is provided.
- Replaced the repeated kit photograph in the takeaway section with the genuine app-rendered sample-report overview. It is clearly labeled simulated data and links directly to the existing accessible full-report dialog. Native report terminology remains in the authentic thumbnail; do not invent a friendlier fake app screen. Consumer copy remains free of specifications, codes, and score explanations.
- Prioritized visitor FAQs and reduced the team presentation to a concise supporting aside. Preserved Orion AI Lab, bilingual query/history behavior, keyboard support, static deployment, and the disabled three-place booking flag.
- Two specialist agents handled dictionary cleanup and independent integration QA in disjoint files. Parent synchronized no-JS fallback copy/alt labels, reviewed final desktop/mobile/near-breakpoint captures, and separately recorded visual acceptance in ignored `tmp/ui-refine-qa/parent-visual-review.md`.
- Final closed-loop QA passed 53 checks across 32 bilingual layouts from 320px to 2560px, including 1087x710, 1130x710, short laptops, 759/760px source boundaries, and short landscape. Both wide and portrait equipment bounds were supplied to the final rerun. Confirmed no text intersections, image stretching, clipped equipment, missing assets, or runtime errors; native FAQs/dialogs, menu lock recovery, language/history, metadata, no-JS fallback, and booking gating passed. `node --check script.js` and `git diff --check` passed. Safari/Firefox, actual touch hardware, deployed caching and social crawlers remain untested.
- Retired the now-unused earlier sensory hero through `.gitignore` while preserving the local reference. No backend, runtime dependency, build step, deployment, or commit was introduced.
