# Playbook: Adding sections to aeitch.com

## Purpose
Add or update content sections (team, story, events, values, etc.) on aeitch.com so they look native to the live site, use only real company facts, and ship through the normal git → Vercel pipeline without breaking SEO/prerender.

## When to use it
Any time the web developer asks for a new section, a content refresh, or a page addition on aeitch.com.

## Inputs (and where they live)
| Input | Location |
|---|---|
| Site code | `H:\AEITCH` (React 18 + Vite + TS + Tailwind + Framer Motion + Lenis) |
| Routes / prerender list | `src/App.tsx` (routes + prerender path list), `src/router/Router.tsx` (custom router) |
| Redirects | `vercel.json` (e.g. `/about-us/life-at-aeitch` → `/about`) |
| Brand colors (service accents) | `src/components/services/servicesContent.ts`, `tailwind.config.js` |
| Photos | `public/life/**` (originals) → optimized copies in `public/life/web/**` |
| Old "Life at AEITCH" content (Next.js era) | git commit `6b15257` / branch `backup/nextjs-state`, `src/data/life/*.ts` |
| Company facts | This playbook (Facts section) — the only trusted source for copy |

## Facts (source of truth for copy)
- **AEITCH SMC PVT LTD**, founded **2021**, team based in **Pakistan**, sells to the **USA**.
- Started as **staff augmentation**, mainly supplying **Senior DevOps Engineers**.
- Then focused services on **Cloud & DevOps** → added **AI** → expanded into **end-to-end Product Development** and **Custom Software Development**.
- **Parkkaro**: AEITCH's in-house product, a **peer-to-peer parking management system**; became a **sister company in Jan 2026**.
- Track record: **5+ US products shipped**, **150+ websites**.
- Team (real photos only):
  - Haseeb ur Rehman — CEO & Product Owner (Parkkaro)
  - Umer Awan — CTO & Product Manager (Parkkaro)
  - Ayesha Muzaffar — HR Executive
  - Amna Safar — Business Development Executive
  - Hasan Butt — **removed**, do not show.
- Events that really happened: Mushkpuri trek (2026: summit, trail, terrace tea, group), birthday celebration with cake, Pixelated Arena day in Pindi (physical activities, full day), company dinner.
- Events that did NOT happen / must not be shown: Iftar, Eid, hackathon, ship-milestone cake, Hunza, Skardu, Malam Jabba (old SVG illustrations).
- Birthday calendar: **not shown** (privacy).

## Steps
1. Read the current page and the closest existing section component before writing anything new.
2. Put all copy and image paths in a data file under `src/data/` — never hard-code copy inside JSX.
3. Build each section as its own component in `src/components/about/` (or the page's folder), using the toolkit patterns (eyebrow, section header, card glow).
4. Color everything with the four service accents (see Decisions). No new colors.
5. Use optimized images from `public/life/web/` (run `playbook/toolkit/optimize-images.py`). Never ship the multi-MB originals.
6. Give each section an `id` for anchor links (`#story`, `#values`, `#team`, `#life`).
7. Keep components SSR-safe (no `window`/`document` during render) — the site is prerendered.
8. Run the Definition of Done. Do not commit or push; the developer reviews and pushes.

### How to build/check (learned on first run)
- `H:\AEITCH\node_modules` is installed for Windows, and reading the H: drive from the Linux VM is very slow. Copy the repo (without node_modules/dist/.git) to a scratch folder, run `npm ci`, then `npm run build` there.
- Untracked `src/pages/usa/` currently fails `tsc` (FAQSection has no `faqs` prop). It is not imported or committed, so exclude it from the build check and tell the developer.
- Serve `dist/` with clean URLs (`/about` → `about.html`); a plain static server redirects to `/about/`, which the custom router renders as 404.
- Scratch files go in `playbook/.tmp/` (git-ignored).

## Decisions (if X, then Y)
- **Service colors** — AI Automation `rgb(247,192,89)` amber · Product Development `rgb(118,227,220)` teal · DevOps & Cloud `rgb(255,156,170)` coral · Custom Software `rgb(116,200,252)` blue.
- **If a person/item belongs to a service discipline** → use that service color. Haseeb → amber, Umer → teal.
- **If a person is non-engineering** (HR, Biz Dev) → neutral silver `rgb(212,212,216)` (the site does not use the old `#E9800A` orange).
- **If a fact is missing** → set it to `null` / `[]` in `src/data/about.ts` with `// TODO(content)`. The UI then hides a missing date, shows "Chapter 0X" for an undated story step, and shows a "Photos coming soon" card for an event without photos. Never invent dates, numbers, people or events.
- **If old content mentions GCC, Arabic, "sovereign/regional"** → rewrite for a US audience and drop Arabic.
- **If an image is an SVG illustration of an event** → do not use it as evidence of a real event.
- **If a section needs more than ~6 items** → paginate or use a horizontal scroller, not a giant grid.
- Sections go on the **About page** (`/about`) unless told otherwise.
- **Card style:** prefer compact glow cards like the service cards (number + line icon in a tinted box, cursor-follow glow, accent border on hover, left-aligned header with the lead text on the right). The developer rejected big tinted-image cards under a centered header for Values (Dec 2026). Use photos only for real people and real events.
- **Event photos:** originals go in `public/life/events/<event>/` or `public/life/celebrations/`, web copies in `public/life/web/...`. Event cards show 1 photo full, 2 side by side, 3+ as one large plus two stacked.

## Edge cases
- `mushkpuri-terrace.jpg` and `mushkpuri-joy.jpg` are near-identical group shots, so only `joy` is used. `polaroid-team.jpg` = `mushkpuri-joy.jpg`; `polaroid-summit.jpg` = `mushkpuri-summit.jpg`; `polaroid-terrace.jpg` = `mushkpuri-terrace.jpg`. Don't show duplicates side by side.
- `umer-awan.png` is 1.5 MB and the values PNGs are 1–2 MB each — always use the optimized copies.
- Event descriptions for Pixelated Arena and the company dinner are placeholders until the developer rewrites them. Their dates (Pixelated Arena: Oct 2026, Company Dinner: Sep 2026) are placeholders the developer asked for; swap in the real ones when known.
- Event photos sent so far are ~640 px screenshots. Swap in the full-resolution originals when available.

## Toolkit
- `playbook/toolkit/optimize-images.py` — resizes + converts photos to WebP into `public/life/web/`. Use whenever new photos are added. Don't rebuild it.
- `playbook/toolkit/section-patterns.md` — the eyebrow pill, section header, glow card and service-color snippets used across the site. Use these for any new section. Don't rebuild them.
- `src/data/about.ts` — the single data file for Story, Values, Team, Life. Edit content here.
- `src/components/about/SectionHeader.tsx` — `SectionHeader`, `AboutSection`, `Reveal`, `withAlpha`. Use for any new About section. Don't rebuild them.

## Definition of Done
Before handing anything back, run every check, fix failures, re-run, and report one line per check (pass/fail + proof). List anything not verified.

1. `npx tsc --noEmit` exits 0.
2. `npm run build` (tsc + vite + SSR + prerender + sitemap + rss + seo:check) exits 0.
3. The prerendered `/about` HTML contains every section id: `story`, `values`, `team`, `life`.
4. Every image path referenced in `src/data/about.ts` exists in `public/` (script-checked).
5. No referenced image is over 400 KB.
6. Team on the page = exactly Haseeb, Umer, Ayesha, Amna (+ "coming soon" card); "Hasan" appears nowhere in `src/`.
7. Every role string matches the Facts section verbatim.
8. Copy (string literals, excluding image paths) contains none of these whole words: `GCC`, `sovereign`, Iftar, Eid, Hunza, Skardu, Malam; no Arabic characters; no birthday dates (`Jan 5`, `Jan 20`, `Mar 1`, `Oct 28` as whole tokens).
9. Every number on the page (2021, 5+, 150+, Jan 2026) traces to the Facts section.
10. Only the four service colors + neutral silver are used as accents in the new components.
11. Screenshots of `/about` at 1440px and 390px wide show no horizontal overflow (`scrollWidth === clientWidth`).

If the same check fails twice, stop and say which step in this playbook caused it.
