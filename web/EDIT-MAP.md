# EDIT MAP — presskit/web/index.html

Every editable string on the page, in reading order. Search the `EDIT:` tags in
`index.html` to jump to each spot. Text pass = edit values here, verify there.

Legend: ✅ filled from your confirmed files · ⚠️ seeded/proposed — check · ❌ [NEED] placeholder, must fill

## Head / meta
| Tag | Current value | Status |
|---|---|---|
| `EDIT:meta.title` | RASAAYAN - DJ & Live A/V - Press Kit | ⚠️ pattern from spec |
| `EDIT:meta.description` | "RASAAYAN — Pune-based DJ and live A/V artist. Warm house, disco and UKG with TouchDesigner live visuals. Selected sets, sound, watch links and bookings." (152 chars) | ⚠️ composed — check |
| `EDIT:url.canonical` | `[NEED: DEPLOY URL]` | ❌ set after GitHub Pages deploy |
| `EDIT:url.og` (og:url) | `[NEED: DEPLOY URL]` | ❌ set after deploy (absolute URL) |
| og:image / twitter:image | `og-image.png` (local file) | ⚠️ scrapers need absolute URL after deploy |
| JSON-LD | MusicGroup "RASAAYAN", genre House/Disco/UKG, sameAs IG + YouTube | ⚠️ extend if wanted |

## Header
| Tag | Current value | Status |
|---|---|---|
| `EDIT:header.wordmark` | RASAAYAN | ✅ |

## 01 Hero
| Tag | Current value | Status |
|---|---|---|
| `EDIT:hero.name` | RASAAYAN | ✅ |
| `EDIT:hero.tagline` | "Warm house, disco and UKG — DJ sets and live A/V." (10 words) | ⚠️ PROPOSED — spec: max 12 words, sound + format |
| CTA button | "Bookings" → #connect | locked by spec |
| scroll cue | "Scroll / 01-06" | locked by spec |

## 02 Selected sets (metadata line format: TYPE · CITY · YEAR · ROLE)
| Tag | Row | Type | City | Year | Role |
|---|---|---|---|---|---|
| `EDIT:sets.kukoo` | Kukoo | Residency (spec) | Pune ✅ | ❌ [NEED: YEAR] | ❌ [NEED: ROLE] (suggest: DJ set) |
| `EDIT:sets.ritz` | Ritz | Residency (spec) | Pune ✅ | ❌ [NEED: YEAR] | ❌ [NEED: ROLE] (suggest: DJ set) |
| `EDIT:sets.dissco` | Dissco | Club night ⚠️ (EPK: The Circle / Dissco.club "By the Pool") | ❌ [NEED: CITY] | 2026 ✅ | ❌ [NEED: ROLE] (suggest: DJ set) |
| `EDIT:sets.soycomosoy` | Soy Como Soy | Club night ⚠️ | Pune ✅ | 2026 ✅ | ❌ [NEED: ROLE] (suggest: DJ set) |
| `EDIT:sets.bntr` | BNTR | Rooftop ⚠️ (EPK: downtempo) | ❌ [NEED: CITY] | ❌ [NEED: YEAR] | ❌ [NEED: ROLE] (suggest: DJ set) |
| `EDIT:sets.bunker` | BUNKER | Club night ⚠️ (EPK: open-format peak-time / hard groove) | ❌ [NEED: CITY] | ❌ [NEED: YEAR] | ❌ [NEED: ROLE] (suggest: DJ set) |

Note: Soy Como Soy has two confirmed EPK nights (13 Mar 2026 warm-up for calmchor /
7 Aug 2026 BLINK, visuals by @kwho4u) — page shows one row. Pick one, merge, or split.

## 03 Sound
| Tag | Current value | Status |
|---|---|---|
| `EDIT:sound.chips` | House · Disco · Funk · UKG · Breakbeat · Acid · Downtempo (7 chips) | ⚠️ from your EPK genre pool — swap any (spec: 4–7) |
| `EDIT:sound.copy` | "Groovy, mind bending music: warm house, rolling grooves, disco and UKG shaped to what the room needs at that hour. One story through the night, shaped to the room and the hour." | ⚠️ seeded from YOUR EPK copy — spec wants 2–3 sentences of artist text; confirm or replace |

## 04 AV signature
| Tag | Current value | Status |
|---|---|---|
| `EDIT:av.line1` | "Live-reactive visuals / Real-time footage of the dancefloor, cut and projected back live." | ✅ from EPK (confirmed 12 Aug 2026) |
| `EDIT:av.line2` | "Custom rigs / TouchDesigner, Resolume Arena and MadMapper on the artist's own rig — venue projector or LED wall over HDMI or SDI." | ⚠️ from EPK tech rider |
| `EDIT:av.line3` | "Audio-visual sync / Visuals run with the set, not behind it." | ⚠️ proposed wording (spec names the capability) |
| `EDIT:av.room` | "Your set becomes a show, not a playback." | ⚠️ from EPK copy |

## 05 Watch (links locked, labels editable)
| Tag | Title | Link | Duration |
|---|---|---|---|
| `EDIT:watch.1` | A Conceptual Designer Progressive Set | https://youtu.be/F3qW_3f3S7E ✅ | ❌ [NEED: DURATION] |
| `EDIT:watch.2` | AFROBEAT – BAILE FUNK // BOOTLEGS | https://youtu.be/psQC29FtAzw ✅ | ❌ [NEED: DURATION] |

## 06 Connect
| Tag | Current value | Status |
|---|---|---|
| `EDIT:connect.email` | rasaayanmusic@gmail.com (mailto + copy button) | ✅ confirmed 2026-10-23 — confirm it's the public-facing address |
| `EDIT:connect.instagram` | @rasaayanmusic → instagram.com/rasaayanmusic | ✅ |
| `EDIT:connect.youtube` | @dmtlsdcrack → youtube.com/@dmtlsdcrack | ✅ (from spec) |
| `EDIT:connect.press-note` | "Press photos, tech rider and EPK PDF available on request." | ✅ locked by spec |

## Footer
| Tag | Current value | Status |
|---|---|---|
| `EDIT:footer.line` | RASAAYAN · 2026 · Press kit - monochrome build | ✅ per spec |

---

## One-sitting checklist — every ❌ [NEED] on the page
- [ ] Kukoo — year
- [ ] Kukoo — role (DJ set or live AV)
- [ ] Ritz — year
- [ ] Ritz — role
- [ ] Dissco — city
- [ ] Dissco — role
- [ ] Soy Como Soy — role (+ pick which night's detail to show)
- [ ] BNTR — city
- [ ] BNTR — year
- [ ] BNTR — role
- [ ] BUNKER — city
- [ ] BUNKER — year
- [ ] BUNKER — role
- [ ] Watch 1 — duration
- [ ] Watch 2 — duration
- [x] Deploy URL (canonical + og:url — **filled: https://rasaayanmusic.github.io/presskit/**)

## Decisions I made for you (change freely)
- Positioning: house / live-AV edition (matches spec section 02 list). Open-format kit (SWIG, Zomaland, Westin, Onyx) left out — no slot in the web spec.
- Phone number omitted (web spec has no phone slot; keeps it off the public page).
- Type values for rows 3–6 taken from your EPK descriptions; spec marks them unknown — they are visible-editable.
- "Beyond the decks" strip (Boiler Room / Elle Gourmet) omitted — no slot in the web spec.
