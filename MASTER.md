# RASAAYAN â€” Press Kit Project Master

One file for the whole project. Updated 2026-11-29. Version v7.

---

## 1. What this is

An interactive electronic press kit for **rasaayan** (Chirag Anand).
DJ, producer and live A/V artist. Pune, India.

The audience is promoters, bookers, venue programmers and press.
They need four answers in 30 seconds: who, what it sounds like,
what the live show is, how to book.

The page is a single HTML file with two working CDJ players.
The decks are real Web Audio, not a video. Nothing in the page
needs a build step, npm, a framework or a paid tool.

Live preview: `http://localhost:8899/`

---

## 2. Files and where they live

### Working source

```
RASAYAN-Manager/
  presskit/
    web/
      index.html              <- the live page, v6
      index-v6-backup.html    <- previous version
      index-v4-backup.html    <- older version
      img/                    <- five placeholder photos
    designer-pack/            <- editable pack for the designer
    rasaayan-presskit-v7-designer-pack.zip
  presskit-github/            <- local clone of the GitHub repo
  server.js                   <- local preview server, port 8899
```

### Editable pack for the designer

```
designer-pack/
  MASTER.md                   <- this file
  index.html
  assets/style.css
  assets/motion.js
  assets/deck-engine.js
  img/
```

Open `index.html` by double-clicking it. It works from the folder.
The split version is the same page as `web/index.html`.
CSS and JavaScript were moved into `assets/` so a designer can edit them
without touching the page structure.

### GitHub

Repo: `https://github.com/rasaayanmusic/presskit.git`

| Version | Tag | Commit | What |
|---|---|---|---|
| v5 | `v5` | `b43a5ba` | dark pro-audio look, scroll motion |
| v6 | `v6` | `655b05b` | pop neon palette, mouse-reactive motion |
| v7 | `v7` | pending | merged pop palette plus promoter bio, channel meters, nav EQ, overview waveform |

The Pages workflow deploys `web/` on every push to `main`.
Live URL is handled by GitHub Pages from the repo settings.

Memory vault: `https://github.com/rasaayanmusic/cog-memory-vault.git`

---

## 3. Page structure

1. **Hero** â€” wordmark, one-line description, two calls to action
2. **Genre strip** â€” slow marquee, pauses on hover
3. **01 Selected sets** â€” residencies and rooms
4. **02 Decks** â€” two CDJ-3000-style players plus a DJM-style mixer
5. Image band â€” duotone crowd photo
6. **03 Sound** â€” genre chips and copy
7. **04 Live A/V** â€” full-bleed image section
8. **05 Watch** â€” two YouTube links
9. **06 Kit** â€” two tabs, house and open format
10. **Footer** â€” booking email and links

---

## 4. Design system

### Palette

| Name | Hex | Used for |
|---|---|---|
| Ink | `#070609` | page background |
| Bone | `#fff9f0` | main text |
| Mute | `#9c96a8` | secondary text |
| Pink | `#ff3ea5` | Deck B, play button, offset shadow |
| Cyan | `#1fe3d4` | Deck A, screen grid, meters |
| Lime | `#a6ff2e` | cue pad 3, accent |
| Yellow | `#ffe23d` | playhead, cue pad 4, buttons |
| Orange | `#ff7a1a` | accent |
| Purple | `#a35cff` | cue pad 2 |
| Blue | `#3aa0ff` | cue pad 1 |

Line colour: `rgba(255,249,240,.14)`

All colours are declared once in `:root` at the top of `assets/style.css`.
Change one hex value there and the whole page updates.

### Type

- Display: Archivo 900, tracking `-0.035em`, line height `0.95`
- Body: Archivo 400, 16px, line height `1.55`
- Labels: IBM Plex Mono, 9â€“12px, uppercase, tracking `0.14em`
- Hero wordmark: `clamp(58px, 14.2vw, 210px)`
  with pink and cyan offset shadow

Fonts load from Google Fonts. Links are in the `<head>` of `index.html`.

### Layout

- Max width 1560px
- Side padding `clamp(20px, 4vw, 56px)`
- Section padding `clamp(64px, 10vh, 132px)`
- Grid gap 16px
- Sharp corners everywhere except jog, pads and round transport buttons

### Breakpoints

- 1080px: decks stack at 640px wide, mixer becomes two columns
- 860px: nav links hide, section heads and set rows stack
- 560px: jog 150px, shorter faders, smaller offset shadow

---

## 5. Component anatomy

### CDJ player

Top to bottom:

1. Top strip â€” model label left, SYNC right, 3px coloured top border
2. LCD screen â€” track name, BPM, waveform with beat-grid ticks, time
3. Jog area â€” 206px jog with coloured tick ring and yellow position mark;
   vertical tempo fader on the right
4. Pads â€” four coloured hot cue pads, then LOAD MP3 and DEMO
5. Transport â€” round CUE and PLAY buttons, deck label

Deck A is cyan. Deck B is pink.

### Mixer

Two channels with high, mid and low knobs and a vertical channel fader.
Below them an equal-power crossfader and two level meters.
Meter colours run cyan to lime to yellow to pink.

### Set rows

Three columns on desktop: name, metadata, year.
On hover the row gains a pink left bar and shifts right.

### Watch cards

First card has a cyan top border. Second has pink.
They tilt a few degrees toward the mouse.

---

## 6. Motion

The MOTION button in the nav turns all movement on or off.
The choice is saved in the browser. It is on by default.

- Hero drifts down and fades as one block on scroll
- Photos parallax at a slow rate
- Blocks rise 20px and fade in once when they enter the viewport
- A thin progress line under the nav fills cyan to pink to yellow
- Genre strip marquees over 64 seconds, pauses on hover
- A soft pink and cyan light follows the mouse
- CDJ panels and watch cards tilt up to 4 degrees toward the pointer
- The nav equaliser bars pulse

Nothing hijacks the scroll.
All motion is transform and opacity only, driven by one animation frame loop.

Motion code lives in `assets/motion.js`.
Keyframes and transitions live in `assets/style.css`.

Note: the artist's Windows has animation effects off, which makes Chrome
report reduced motion. v6 defaults motion on anyway because motion is part
of the design. The nav switch is the user control.

---

## 7. The deck engine

`assets/deck-engine.js` is unchanged from the working v5 engine.

- Two decks -> channel fader -> 3-band EQ -> analyser
  -> equal-power crossfader -> master -> speakers
- Sound is generated in the browser with Web Audio. No audio files.
- Both decks preload a synthesized 124 bpm loop on page load.
  Nothing plays until the visitor presses play.
- File upload and drag-drop load the artist's own MP3s.
- BPM for uploaded files comes from an offline envelope and autocorrelation
  estimator, with a confidence gate. If the gate fails the BPM shows a dash.
- SYNC matches tempo only, clamped to Â±8%.
- Four hot cues per deck: click to set or jump, double-click to clear.
- Jog wheel scrubs. Pitch fader changes tempo.

Verified: play advances, meters respond, pitch +6.6% reads 132.2 bpm,
SYNC copies A to B, hot cue set and jump work, 0 console errors.

Do not edit the engine unless changing behaviour.

---

## 8. Confirmed facts used on the page

Spelling is **rasaayan** with a double a.

- DJ, producer and live A/V artist based in Pune
- 15 years behind the decks
- Resident at Kukoo Bar and The Ritz-Carlton, Pune
- Dissco "By the Pool" â€” 10 October 2026
- Soy Como Soy â€” 13 March and 7 August 2026
- SWIG â€” commercial sets
- Booking: `rasaayanmusic@gmail.com`
- YouTube: `@dmtlsdcrack`
- Set film: `https://youtu.be/F3qW_3f3S7E`
- Mixtape: `https://youtu.be/psQC29FtAzw`
- Instagram: `@rasaayanmusic`
- Rider: 3 x CDJ-2000NX2 or CDJ-3000, 1 x DJM-900NXS2 / V10 / A9,
  2 x full-range stage monitors, full-range PA
- Live rig: TouchDesigner, Resolume Arena, MadMapper.
  Venue projector or LED wall over HDMI or SDI. Artist runs his own rig.
- Gear truth: he owns XDJ-RR and DDJ-XP2. He does not own CDJs.
  The CDJs in the page are the rider rig, not his home setup.

### Not confirmed â€” show as [TBC] until he supplies them

- Zomaland / Westin / Onyx year
- BNTR, BUNKER, Daily All Day dates
- Phone number
- BVRTT vs BNTR spelling
- Commercial proof point
- Bollywood mention
- Boiler Room highlight meaning
- aalika story highlights viewing

---

## 9. Photos

Five Unsplash images in `img/`:

| File | Used for |
|---|---|
| `crowd.jpg` | hero and footer |
| `crowd2.jpg` | band after selected sets |
| `hands.jpg` | band after decks |
| `trails.jpg` | sound section |
| `red.jpg` | live A/V section |

All are stock placeholders. They are not rasaayan's work.
Replace them with his own photos before the kit goes to promoters.
Band and sound photos get a duotone wash in CSS.

---

## 10. Visual references he gave

1. CDJ-2000NX2 hardware â€” black plate, coloured hot cue pads, red SYNC
2. Neon pink, orange and teal "Delus Records" controller â€” playful and loud
3. Neon cassette â€” green, yellow, purple, clear shell
4. Illustration of hands on a mixer with coloured gloves

He asked for the colour scheme to match these: neon, poppy, playful.
He said v5 was "very basic and simple" and wanted more motion.

---

## 11. How to edit

**Words.** Open `index.html`. Search for the section name.
Edit the text between the tags.

**Colours.** Open `assets/style.css`. Edit `:root` at the top.

**Fonts.** Change the Google Fonts links in the `<head>` of `index.html`.

**Photos.** Replace files in `img/` with the same names, or change `src`.

**Motion.** Edit keyframes in `style.css` and the pointer module in `motion.js`.

**Decks.** Leave `deck-engine.js` alone unless changing behaviour.

Preview locally:

```
cd RASAYAN-Manager
node server.js
```

Then open `http://localhost:8899/`

Publish: push `web/` to the GitHub repo `main` branch.
Pages deploys it automatically.

---

## 12. Status and open questions

### v7 update
CONFIRMED: v7 adopted from the second AI Studio file. It keeps the v6 pop
palette and mouse layer and adds the promoter copy-paste bio, per-channel VU
meters, real-audio nav equaliser, overview waveform strip, keyboard tabs and
the `?mode=open` deep link. Motion defaults on. No em dashes.

Four fixes applied before publishing:
- hero duotone wash reduced from .45 to .26 so the room reads as a photo
- og:image changed to the absolute GitHub Pages URL
- copy bio button has a clipboard fallback for plain files
- card tilt now uses CSS variables so the reveal rise still works

CONFIRMED: v6 built, tested and pushed as tag `v6`.
CONFIRMED: editable designer pack zipped.
CONFIRMED: memory vault committed and pushed.

NEEDS INPUT from the artist:

- His verdict on whether the decks feel like real CDJs
- Confirmation that v7 is the final direction
- His own photos
- His own tracks and final vibe set lists
- The [TBC] facts listed in section 8
- Desktop three-column layout check on a real laptop

NOT VERIFIED: the desktop three-column deck layout.
The test browser viewport was narrow, so only the stacked layout was checked.
