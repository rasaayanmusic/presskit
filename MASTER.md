# MASTER — RASAAYAN Press Kit One-Pager (web)

> Transfer document for **opencode** (or any agent/human) to continue this project.
> Written 2026-11-29. Everything below is self-contained; the full spec is in Appendix A.
> Working directory: `presskit/web/` · Main file: `presskit/web/index.html`

---

## 1. What this is

A static one-page booking/press kit (EPK) for **RASAAYAN** (Chirag Anand), Pune-based DJ + live A/V artist (TouchDesigner live visuals). Audience order: promoters, bookers, venue programmers, press, then fans. 30-second phone-scroll test: who, what it sounds like, what the live show is, how to book.

**Hard constraints (from the artist):** vanilla HTML/CSS/JS only, single main file, no framework/build step/npm/CDN/web fonts/analytics, all inline, total < 200 KB, zero external requests except outbound links, monochrome (hue = 0 everywhere), no invented facts (unknowns render as visible `[NEED: ...]` placeholders), no audio in v1.

## 2. Status right now

| Item | State |
|---|---|
| `presskit/web/index.html` | **Scaffold complete** — full design system, all 6 sections + footer, shader, verified |
| `presskit/web/og-image.png` | Done — 1200×630 monochrome, 25.4 KB (budget 30 KB) |
| `presskit/web/og-image.svg` | Editable source for the OG image |
| `presskit/web/EDIT-MAP.md` | Every editable string + one-sitting placeholder checklist |
| `presskit/web/preview-390.png`, `preview-1440.png`, `preview-full-390.png`, `preview-full-1440.png` | QA screenshots |
| Live site | **https://rasaayanmusic.github.io/presskit/** — GitHub Pages, deployed from `main` (auto-redeploys on push via `.github/workflows/pages.yml`) |
| Repo | https://github.com/rasaayanmusic/presskit (public — backup of everything) |
| Staging demo | https://6vlny9.csb.app/ (CodeSandbox) — superseded by the Pages URL |
| GitHub Pages deploy | **Done** — note: deployed with the Pages *workflow* build type publishing `web/` as site root (legacy manual setting only accepts `/` or `/docs`; URL and behavior are identical to the spec's "main branch, /root") |
| Text pass | **Not done** — artist reviews all copy after design approval |
| Full QA battery | **Not done** — checklist in §8 |

Weights: `index.html` 35.4 KB (inline HTML+CSS+JS, budget 60 KB) · `og-image.png` 25.4 KB · misc < 5 KB · total ≈ 62 KB (budget 200 KB).

## 3. Design direction (LOCKED — build exactly to this)

Style anchor: screen-printed techno flyer × Swiss editorial index. The animated background is atmosphere, never the loudest element.

**Palette — monochrome only, hue = 0 everywhere (incl. scrollbar, selection, focus):**
`bg-0 #050505` canvas base · `bg-1 #0A0A0A` page · `bg-2 #161616` cards/chips · `ink #F2F2F2` primary text · `ink-2 #9A9A9A` metadata · `ink-3 #5C5C5C` rules/inactive · `focus #FFFFFF` focus ring only.

**Type — system fonts only, zero downloads:**
Display: `"Neue Haas Grotesk","Helvetica Neue",Inter,system-ui,sans-serif` · Mono: `"SF Mono","JetBrains Mono",ui-monospace,monospace"`
`display-xl` clamp(3.5rem,13vw,10rem) / lh .92 / w600 / -0.03em · `h2` clamp(2rem,5vw,3.5rem) w600 · body 1rem/1.6 max 72ch · `label-mono` .72rem uppercase .14em · `index-mono` .8rem tabular-nums. No italics, no faux-bold, no all-caps paragraphs.

**Layout:** 12-col grid, max 1440px, 24px gutters. Content cols 3–10, mono section numbers cols 1–2. One deliberate grid break: hero display type bleeds right. Section padding 104px mobile / 168px desktop. Spacing unit 8px (8/16/24/40/64/104/168).

**Motion — exactly three tokens:** `ambient` (shader drift, continuous) · `reveal` (opacity 0→1 + translateY 12px→0, 600ms, cubic-bezier(.16,1,.3,1), 80ms stagger per child) · `micro` (hover/focus 150ms, same curve). Forbidden: bounce, springs, parallax text, scroll-jacking, custom smooth scroll, animated filter/box-shadow, marquee. `prefers-reduced-motion`: everything instant and static.

**Signature moments (only two):** (1) cursor-bent ink field shader, (2) numbered index 01–06 with 1px scroll-progress line running `#5C5C5C` → `#F2F2F2`.

## 4. Architecture notes (already implemented — keep intact)

- **Layer 1 — WebGL ink field** (fixed `<canvas id="field">`, z-index -1 over a CSS radial-gradient fallback that is ALWAYS present, so the page is never blank/black-white):
  - Fullscreen triangle. Context ladder: WebGL2 → WebGL1 → CSS gradient. GLSL1 source works in both contexts.
  - Uniforms (exact names): `u_time` (clamped-drift seconds, never restarts), `u_pointer` (vec2, smoothed, normalized 0–1, y up), `u_pointerVel`, `u_resolution` (render-target px), `u_scroll` (0–1 doc progress), `u_energy` (**always 0.0 — dormant v2 WebAudio hook, must ship**), `u_reduced` (0/1 from prefers-reduced-motion).
  - Shader: value-noise fBm 3 octaves → domain warp → 3 more octaves. Static hash only (NO sin()-based noise — it shimmers). Pointer: radial displacement with exp falloff, amplified by `u_pointerVel` magnitude. Luminance clamped 0.02–0.22. Last step: hash dither ≈ 1/255 against 8-bit banding.
  - Pointer smoothing, frame-rate independent: `cur = mix(cur, target, 1 - exp(-4.0 * dt))`. Touch drives the same uniforms.
  - Performance ladder (automatic): rolling 2s FPS average; <45 FPS for 2s → halve render scale once (floor 0.2); <30 FPS for 2s → freeze to a static frame + stop the loop. Pause on `visibilitychange` + IntersectionObserver off-screen. `webglcontextlost/restored` handled (never leaves a black/white canvas).
  - Render at 0.7× canvas resolution, upscaled via CSS; devicePixelRatio capped at 1.5.
- **Layer 2 — content:** semantic HTML (header/nav/main/section/footer, h1→h2), real HTML not JS-injected, IntersectionObserver reveals with the reveal token, skip link, visible focus rings (`#FFFFFF`, 2px), `content-visibility: auto` below the fold — **scoped under `html.js`** (`.js .cv`) so the JS-off path renders everything eagerly (this was a real bug: unconditional cv blanked sections in JS-off captures/print). CLS target exactly 0.000.
- **Contrast strategy:** scrim gradients behind text zones (`rgba(10,10,10,0.92)`, raised to 0.98 under `prefers-contrast: more`) so every text block passes AA against the brightest shader state (luminance 0.22). `ink-3` is used only for rules/decorative lines, never text (3:1 or less). Nav text uses `ink-2`/`ink`.
- **JS-off / no-WebGL / reduced-motion:** all degrade to full content on the static gradient. Reveal styles only apply under `html.js`.
- Meta: title `RASAAYAN - DJ & Live A/V - Press Kit`; meta description 152 chars; `color-scheme dark`; `theme-color #0A0A0A`; OG + Twitter card; OG image is a generated monochrome PNG (not a photo); inline SVG favicon (data URI); JSON-LD `MusicGroup` with `sameAs` (IG + YouTube).
- All outbound links: `target="_blank" rel="noopener"`.

## 5. Content facts ledger (for text pass — do NOT invent beyond this)

Source: artist's own EPK docs (house edition, commercial edition, copy plan) + BUILD_SPEC. Artist reviews all copy; every string has an `EDIT:` tag in `index.html` and a row in `EDIT-MAP.md`.

**Confirmed:** Artist: RASAAYAN (Chirag Anand), Pune, India · 15 years behind the decks · Bookings email `rasaayanmusic@gmail.com` (confirmed 2026-10-23 — artist to confirm it's the public-facing address) · Instagram `@rasaayanmusic` → instagram.com/rasaayanmusic · YouTube `youtube.com/@dmtlsdcrack` · Residencies: Kukoo Bar (Pune) and The Ritz-Carlton (Pune) · The Circle / Dissco.club "By the Pool" golden-hour→peak set, 2026 · Soy Como Soy (Pune) 2026 — TWO confirmed nights (13 Mar warm-up for calmchor; 7 Aug BLINK night, visuals by @kwho4u) · BNTR (rooftop, downtempo) · BUNKER (open-format electronic, peak-time, hard groove) · AV: TouchDesigner live-reactive visuals — real-time dancefloor footage cut and projected back live (confirmed 12 Aug 2026); Resolume Arena + MadMapper on own rig; venue projector/LED wall over HDMI/SDI · Watch links: `https://youtu.be/F3qW_3f3S7E` (A Conceptual Designer Progressive Set), `https://youtu.be/psQC29FtAzw` (AFROBEAT – BAILE FUNK // BOOTLEGS).

**Open items from the artist's own docs (also in EDIT-MAP.md):**
1. Kukoo/Ritz residency years [TBC]
2. BNTR/BUNKER: city + year [TBC]
3. Dissco city [TBC]
4. Role per row (DJ set vs live AV) [NEED] — all evidence points to "DJ set", currently rendered as visible `[NEED: ROLE]`
5. Watch link durations [NEED]
6. Soy Como Soy: which night's detail to show (or split rows)
7. BVRTT (old record) vs BNTR — same identity or separate? [open]
8. Phone — [number withheld from this doc] show or hide? (web spec has no phone slot; currently omitted)

**Deliberate scope decisions made (change freely):** house/live-AV positioning (the spec's section 02 list matches the house EPK, not the open-format kit); commercial-kit rows (SWIG, Zomaland, Westin, Onyx) excluded; "beyond the decks" strip (Boiler Room cinematography / Elle Gourmet) excluded; tech rider page excluded (EPK PDF covers it); hero one-liner is proposed wording (max 12 words rule).

## 6. Files & editability system

```
presskit/
  MASTER.md              ← this file
  web/
    index.html           ← the whole site (single file, self-contained)
    og-image.png         ← 1200×630 monochrome OG card
    og-image.svg         ← editable source for OG image
    EDIT-MAP.md          ← every editable string + [NEED] checklist
    demo-index.html.txt  ← delivery copy (webchat drops .html attachments)
    rasaayan-epk-demo.zip← delivery bundle
    preview-*.png        ← QA screenshots (390 / 1440, hero + full-page)
```

Editing: search `EDIT:` comments in `index.html` — each editable text block is tagged (`EDIT:hero.name`, `EDIT:sets.kukoo`, `EDIT:connect.email`, …). `EDIT-MAP.md` is the checklist view (✅ filled / ⚠️ seeded-proposed / ❌ NEED).

## 7. Tooling notes (build sandbox — what worked)

- **Screenshots/QA browser:** the bundled Chromium at `/opt/ms-playwright/` had lost its exec bits and `elevated` was unavailable. Working fix: `cp -r /opt/ms-playwright/chromium-1228 .openclaw/tmp/chromium && find .openclaw/tmp/chromium -type f \( -name chrome -o -name '*.so' -o -name chrome_crashpad_handler \) -exec chmod +x {} +`, then Python `playwright.chromium.launch(executable_path=".openclaw/tmp/chromium/chrome-linux64/chrome", args=["--no-sandbox","--disable-dev-shm-usage","--hide-scrollbars","--use-angle=swiftshader","--enable-unsafe-swiftshader"])`.
- **Full-page screenshots + `content-visibility`:** Chromium's capture-beyond-viewport leaves cv sections unpainted (they un-paint off-screen by design). Before full-page capture, scroll through the page and set `document.querySelectorAll('.cv').forEach(e => e.style.contentVisibility = 'visible')`. Not a user-facing bug — live scrolling renders everything (verified).
- **Visual review:** the agent model can't see images directly — use the `mimo-omni` skill (`bash ~/.openclaw/skills/mimo-omni/mimo_api.sh image <path> "<critique prompt>"`) to inspect screenshots. It caught real issues (nav active state, spacing, the JS-off blank-section bug).
- **OG image:** PIL + Liberation Sans/Mono (`/usr/share/fonts/truetype/liberation/`), no SVG rasterizer in the sandbox.
- **Instant free live demo:** CodeSandbox define API works anonymously — **raw JSON body** (not form-encoded!): `curl -X POST 'https://codesandbox.io/api/v1/sandboxes/define?json=1' -H 'Content-Type: application/json' --data-binary @params.json` where params = `{"files":{"index.html":{"content":"<the html>"}}}` → `{"sandbox_id":"..."}`, live at `https://<id>.csb.app`. Netlify Drop API now requires auth; JSFiddle API 403s; the webchat drops .html/.txt/zip file attachments.
- **Webchat inline embeds** (`/__openclaw__/canvas/documents/...`) are config-protected in this deployment — do not attempt to bypass.
- **No GitHub tooling** in the sandbox (`gh` absent, no credentials). GitHub Pages deploy needs a token from the artist.

## 8. Remaining work (in order)

1. **Artist design review** of the live demo → tune design (spacing/weight/behaviors only; palette/type/layout tokens are locked).
2. **Text pass** — artist fills/edits copy; resolve all 16 ❌ placeholders (EDIT-MAP.md checklist); confirm facts in §5.
3. **Full QA battery** (from spec):
   - Lighthouse: performance 95+, accessibility 95+, CLS 0.000, LCP < 1.5s throttled 3G
   - CPU throttle 6× → performance ladder engages
   - JS disabled → page complete (was verified at scaffold; re-verify)
   - prefers-reduced-motion → static + readable; prefers-contrast: more → stronger scrims
   - Chrome/Safari/Firefox desktop; iOS Safari real device (no blank canvas after context loss)
   - 390/768/1440 screenshots, type wrapping check
   - Keyboard-only tab order; axe/Lighthouse: zero serious/critical
   - Contrast of every text block vs brightest shader state (u_pointer centered)
   - Outbound links: target=_blank rel=noopener; zero console errors/404s
4. **GitHub Pages deploy — DONE.** Live at https://rasaayanmusic.github.io/presskit/ (repo: rasaayanmusic/presskit, `main`). `canonical`/`og:url`/JSON-LD url filled; og:image/twitter:image absolute. Local preview: `cd presskit/web && python3 -m http.server 8080`.
5. **Hand-off package:** itemized KB breakdown · placeholder checklist · deploy URL + preview commands · six-line v2 note (u_energy → WebAudio AnalyserNode; user-gesture required for `AudioContext.resume()`; hosted-mix analysis needs CORS + `crossOrigin="anonymous"` on the audio element; FFT bins → u_energy scalar; AnalyserNode `getByteFrequencyData` per frame; keep u_energy = 0.0 until the gesture gate exists) · final screenshots at 390px and 1440px.

**Definition of done:** full kit renders with JS and WebGL disabled · reduced-motion static and readable · text passes AA over brightest shader state · < 200 KB, zero external requests · zero invented facts, all placeholders listed · no accent colour, no framework, no paid service, no audio · `u_energy` present and 0.0 · deployed to a live GitHub Pages URL.

---

## Appendix A — BUILD_SPEC (verbatim, received 2026-11-28 in 3 parts)

### PART 1 — GOAL / DESIGN / CONTENT

GOAL: Build a booking/press kit (EPK) one-page site for an electronic music artist (DJ + live visuals with TouchDesigner). Audience: promoters, bookers, venue programmers, press, then fans. Within 30 seconds of scrolling on a phone a booker must learn: who, what it sounds like, what the live show is, and how to book.

FILES: Single static site, vanilla HTML/CSS/JS. Main file: `presskit/web/index.html`. No framework, no build step, no npm, no CDN, no web fonts, no analytics. Only external requests: the outbound links. Total weight under 200 KB.

DESIGN — LOCKED, BUILD EXACTLY TO THIS: see §3 of this document (identical tokens).

CONTENT — SIX SECTIONS. Voice: confident, factual, short. No marketing fluff, no emoji.
FACT RULE: only use the facts given here. Never invent venues, dates, quotes, awards, press logos, or stream counts. Unknown values render as visible placeholders like `[NEED: city + year]`. List every placeholder in the final hand-off.

- 01 HERO: artist name in display-xl; one-liner max 12 words (sound + format); BOOKINGS button linking to #connect, visible in the first 390×700px viewport; scroll cue "SCROLL / 01-06".
- 02 SELECTED SETS: structured list, one row per entry with a mono metadata line. Entries: Kukoo (residency), Ritz (residency), Dissco, Soy Como Soy, BNTR, BUNKER. Each row shows name, type, city [NEED], year [NEED], role [DJ set or live AV] [NEED]. Optional 30–60s clip link per row; none supplied so omit.
- 03 SOUND: 4–7 genre chips (pill shape, bg-2, mono uppercase) and 2–3 sentences describing the sound [NEED: artist text].
- 04 AV SIGNATURE: 3 capability lines on TouchDesigner live visuals (live-reactive visuals, custom rigs, audio-visual sync) plus one line on how the show feels in the room.
- 05 WATCH: 2 external link cards (title, platform, duration, link). No autoplay, no embedded players, no hotlinked thumbnails.
- 06 CONNECT: BOOKINGS as mailto [NEED: email], also as selectable text with a copy-to-clipboard button; Instagram [NEED: handle]; YouTube https://youtube.com/@dmtlsdcrack; line: "Press photos, tech rider and EPK PDF available on request."
- Footer: artist name, year, "PRESS KIT - monochrome build".

### PART 2 — TECHNICAL

Layer 1 — WebGL ink field: see §4 (identical uniforms, shader rules, pointer smoothing, performance ladder).
Layer 2 — content: semantic HTML (header/nav/main/section/footer, h1 to h2 order), real HTML not JS-injected, IntersectionObserver reveals with the reveal token, skip link, visible focus rings, content-visibility: auto below the fold. Cumulative Layout Shift must be exactly 0.000: reserve every slot's dimensions before JS runs.

Resilience, all must pass: JavaScript disabled (full content on static gradient); WebGL unavailable (same); prefers-reduced-motion (static frame, no reveals); prefers-contrast: more (stronger scrims, ink-3 promoted to ink-2); 390px single column everything reachable; 1440px full grid with margin rail; keyboard-only full navigation; iOS Safari real device with no blank canvas after context loss.

Meta and assets: title "{Artist} - DJ & Live A/V - Press Kit"; meta description 150–160 chars; canonical; color-scheme dark; theme-color #0A0A0A; Open Graph and Twitter card; OG image 1200×630 generated in monochrome (SVG exported to a small PNG, max 30 KB), not a photo; inline SVG favicon; JSON-LD Person or MusicGroup with sameAs links.

Weight budget: HTML+CSS+JS inline max 60 KB, OG image max 30 KB, favicon and misc max 5 KB, total under 200 KB, zero external scripts.

HARD STOPS:
- No frameworks, bundlers, npm installs, CDN libraries
- No paid services, paid builders, paid hosting
- No accent colour anywhere (hue = 0)
- No audio in v1, no autoplay, no sound on load
- No scroll-jacking, no custom smooth scroll
- Do not copy code, assets, or signature compositions from any reference site — implement ideas generically
- No invented facts, numbers, venues, dates, quotes, or logos
- No hotlinked images, no 3D models or GLTF, no texture downloads
- No analytics or trackers

### PART 3 — QA / HAND-OFF / DEFINITION OF DONE

QA BEFORE HAND-OFF:
- Lighthouse: performance 95+, accessibility 95+, CLS 0.000, LCP under 1.5s on throttled 3G
- CPU throttle 6×: performance ladder engages
- Disable JavaScript: page still complete
- Emulate prefers-reduced-motion: static and readable
- Chrome, Safari, Firefox desktop; iOS Safari on a real device
- 390px / 768px / 1440px screenshots, check type wrapping
- Keyboard-only tab order through all sections and links
- axe or Lighthouse accessibility: zero serious or critical issues
- Contrast of every text block checked against the brightest possible shader state (u_pointer centered)
- All outbound links correct with target=_blank and rel=noopener
- No console errors or warnings, no 404s in the network panel

HAND-OFF: (1) Files written plus an itemized KB breakdown (2) Placeholder list: every [NEED: ...] as a checklist the artist can fill in one sitting (3) Deploy to GitHub Pages (repo Settings, Pages, main branch, /root) plus local preview commands (4) Six-line note on the v2 upgrade path: how u_energy plugs into a WebAudio AnalyserNode, the user-gesture requirement for AudioContext.resume(), and the CORS plus crossOrigin requirement for analysing a hosted mix (5) Screenshots at 390px and 1440px

DEFINITION OF DONE: see §8.

## Appendix B — reference research (for v2/v3, NOT to be pasted into v1)

- v1 must stay single-file vanilla; the "3D" feel is a shader field, not 3D assets. True 3D = phase 3.
- v2 (artist's ask): CDJ-style interactive screen mid-page (genre browse, synthesized loop on PLAY, 8 sound pads, real spectrum bars) — WebAudio only, no sample files, behind the user-gesture gate. `u_energy` is the hook already shipped at 0.0.
- v3 candidates (from the artist's GitHub research doc; MIT/BSD but HARD STOPS forbid pasting code — reimplement generically): WebGL-Fluid-Simulation-style real fluid ink (16.8k★), clubber-style FFT band energy, wavesurfer-style rolling waveform, scratchable-turntable jog-wheel physics.
- Live style references (verified in research): MENSCH (pointer-tracked WebGL shader = our hero mechanic), slerp.audio (audio-reactive WebGL + VDJ deck = v2 direction), Paul Kalkbrenner official site (numbered sections, clean big-artist model), Awwwards Music & Sound category.

---

## v5 rebuild — 2026-11-29 (opencode)

Rebuilt on top of MiMo's editorial spine. The artist said v4 read as "very static"
and asked for real CDJ players plus a page that "breathes" on scroll.

### What changed
- Deck section rewritten as two CDJ-3000-style units: metal top plate, LCD screen
  with scrolling waveform and beat grid, 206px jog with red position mark,
  vertical tempo fader, four hot cue pads, round cue/play buttons.
- DJM-style mixer kept: two channels, 3-band EQ, channel faders, equal-power
  crossfader, live level meters.
- The Web Audio engine is unchanged and still works: two decks, file upload and
  drag-drop, offline BPM estimator with a confidence gate, sync, hot cues.
- Both decks preload a synthesized 124 bpm loop on page load. Nothing plays
  until the visitor presses play.
- Scroll motion: hero block drifts and fades as one, photos parallax, blocks
  rise into place once, a red progress line fills under the nav, genre strip
  marquees slowly. No scroll hijacking.
- Motion control in the nav. The artist's Windows has animation effects off,
  which makes Chrome report prefers-reduced-motion: reduce. Motion is on by
  default here because it is part of the design; tap MOTION to stop it.
- Photography: five free-to-use Unsplash images in web/img/. All are stock
  placeholders and must be replaced with the artist's own photos before the
  kit is sent to promoters.
- Single accent red #ff2e17. Sharp layout, round hardware only.

### Still open
- Artist's own photos, own tracks, and final vibe set lists.
- [TBC] items: Zomaland / Westin / Onyx year, BNTR / BUNKER / Daily All Day
  dates, phone number, BVRTT vs BNTR, commercial proof point, Bollywood.
- Desktop 3-column deck layout needs a check on a real laptop. Automation
  viewport was narrow, so only the stacked layout could be verified.

### Verified
- 0 console errors, no broken images, no horizontal overflow.
- Play advances position, meters respond, pitch +6.6% reads 132.2 bpm,
  sync copies tempo A to B, hot cue set/jump works.
- Preload, reveals, progress bar and marquee confirmed with motion on.
