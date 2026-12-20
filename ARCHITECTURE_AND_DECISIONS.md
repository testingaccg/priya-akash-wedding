# Architecture, Decisions & Handoff Guide — Priya & Akash Wedding Invitation

Durable reference document for any future agent or session. Read this first (alongside [`REFERENCES_LIBRARY.md`](./REFERENCES_LIBRARY.md)) before making changes so no locked decision or rejected direction is repeated.

---

## 1. Event Identity & Locked Real Details

| Field | Value |
| :--- | :--- |
| **Couple (Bride-first everywhere)** | **Priya & Akash** (`P · A`, `प्रिया एवं आकाश`) |
| **Cultures & Faith** | Bride: Jaipur (Rajasthani Baniya) · Groom: Delhi-NCR (Punjabi Khatri/Arora) · **Both Hindu** (use Hindu invocations only — no Gurmukhi/Sikh emblems) |
| **Invocation** | `॥ श्री गणेशाय नमः ॥` + Ganesha shloka (`वक्रतुण्ड महाकाय...`) |
| **Hashtag** | `#PriyaWedsAkash` *(confirmed)* |
| **Scope** | **Single wedding day only** (no Haldi/Mehndi/Sangeet/Reception pages yet) |
| **Date** | **Thursday, 11 February 2027** |
| **Baraat Timing** | **8:00 PM** (`ceremonyISO: '2027-02-11T20:00:00+05:30'`) |
| **Explicitly Excluded Ritual** | **Do NOT mention `Milni`** anywhere on the site |
| **Venue** | **Central Park Banquet**, Faridabad |
| **Google Maps URL** | `https://maps.app.goo.gl/LCwfeU92Y4mVq5Mi7` |
| **Scannable Venue QR** | `public/venue-qr.svg` (11.3 KB SVG encoding the exact Maps URL above) |
| **Languages** | **`EN / हिंदी`** toggle (`LangContext.jsx`) — *not* 3-way with Punjabi |
| **Copy Rule** | **Avoid repeating `"Jaipur × Delhi-NCR"`** across headings/cards — use poetic wording like **`Two Cultures · One Forever`** / **`Two Traditions · One Bond`** |
| **Excluded Sections** | No Attire page/nav link, no RSVP form (for now), no dietary/travel guide bloat |
| **Deployment Target** | Static bundle (`base: './'` in `vite.config.js`), ready for **Netlify** or **GitHub Pages** |
| **Dev Preview Port** | `http://localhost:5174/` (Wi-Fi test: `http://192.168.0.242:5174/`) |

---

## 2. Locked Creative Direction — *"Maharaja Patrika"*

Selected after testing multiple standalone comparison pages and inspecting **all 22 live reference invites** (see [`REFERENCES_LIBRARY.md`](./REFERENCES_LIBRARY.md)).

### Unified Color Palette (STRICT — No Stray Green!)
Every component from opening doors to footer strictly uses **one cohesive palette**:

| Token / Role | Hex | Usage |
| :--- | :--- | :--- |
| **Terracotta Vermilion** | `#C84B2A` (`#9E2D20`, `#9B2D16`) | Hero brocade ground, Timeline band, door lacquer highlights, card accents |
| **Deep Sindoor Wine** | `#4B1018` (`#5B1416`, `#3B0910`) | Door lacquer depth, Shloka/Silk Ribbon band, Interactive Moments band, Venue/Footer, sticky bottom dock |
| **Warm Antique Cream** | `#FFF5DE` (`#FAF0DC`, `#FFF7E6`) | Folio card, Heirloom Deck band (light breathing room), primary light ink |
| **Butter Gold** | `#FFE299` (`#C59B38`, `#F29F18`) | Double hairlines, Phulkari diamond ribbon, `jali` lattice, embossed `P·A` seal, primary CTAs, brass bells |

### Typography (`index.html` + `src/index.css`)
- **Display (`.font-yatra`):** `'Yatra One'` — bold, joyful, unmistakable Indian festive display for *Priya & Akash*, section headlines, and monogram.
- **Editorial Italic (`.font-serif`):** `'Cormorant Garamond'` — poetic quotes, subtitles, and italicized transitions.
- **UI & Micro-Labels:** `'DM Sans'` — clean tracked uppercase labels, pills, timings.
- **Devanagari (`.font-hindi`):** `'Noto Serif Devanagari'` — `॥ श्री गणेशाय नमः ॥`, shloka, Hindi toggle copy.

### Signature Craft & Anti-Slop Rules
- **Pure crisp SVG/CSS craft:** Repeating **Phulkari diamond ribbons** (`.phulkari-bar`), geometric diamond brocade backgrounds, double-hairline Jaipur arches (`.arch-patrika`), and corner flourishes.
- **Zero waxy AI watercolor images** (all generated watercolor JPGs were deleted from `public/images/`).
- **Zero generic SaaS tropes** (no Bento dashboards, no marquee tickers, no fake poll percentages).

---

## 3. Explicitly Rejected Directions (Do NOT Reintroduce)

1. **`Great Vibes` cursive** — rejected as dated/cliché across palettes.
2. **Stray emerald green doors or green section bands** — rejected (`"why green totally looks different and non matching"`). Keep everything strictly within Terracotta / Wine / Cream / Butter Gold.
3. **Wax-seal European envelope gate** — rejected as too similar to Western/Pritam invites.
4. **4-slot boxy CSS door panels & flat red rectangles** — rejected as unfinished/vibe-coded. Replaced with Pratyush's refined **miniature arched twin doors inside a cream deckle folio** with real swipe-to-part physics.
5. **Neon/retro boarding pass (`Syne` + `Space Mono`) & Cyberpunk Dhol Arcade** — rejected as gimmicky/casual.
6. **Generated watercolor / waxy AI illustrations** — rejected as AI slop.
7. **Over-minimalist Scandinavian/Vogue beige** — rejected (`"looks too plain, I want traditional Punjabi flashy & extravagant"`).
8. **Mentioning `Milni`** — explicitly excluded by the user.
9. **Repetitive `"Jaipur × Delhi-NCR"` text** — replaced with `Two Cultures · One Forever`.

---

## 4. What Is Built (File Inventory)

### Core App & Entry
- `src/App.jsx` — Wraps app in `<LangProvider>` + `<MotionConfig reducedMotion="never">`, renders `<AmbientCanvas />`, `<Toaster />`, `<HaveliDoorsGate />`, `<MaharajaPatrika />`, and hidden `?host` `<HostLinkMaker />`.
- `src/data/weddingData.js` — Single source of truth for couple names, hashtag, `2027-02-11T20:00:00+05:30`, Maps link, `./venue-qr.svg`, `./kudmayi.mp3`, `./shankha.mp3`, and 3-step timeline (no Milni).
- `src/context/LangContext.jsx` — Global `en` ↔ `hi` toggle.
- `src/index.css` — Tailwind base, font classes, `.bg-patrika`, `.bg-wine-band`, `.phulkari-bar`, `.arch-patrika`, `.bell-swinging`, `.patrika-petal`, `.btn-patrika-gold`, `.btn-patrika-outline`.

### Key UI Components
- `src/components/HaveliDoorsGate.jsx` — Heirloom cream deckle folio with rotating gold mandala, corner flourishes, arched **Wine & Terracotta lacquered twin doors**, gold *jali* lattice, tiny brass ring handles, **real swipe-to-part touch physics** (plus tap fallback), blooming golden seam glow, and antique-gold `P·A` embossed seal. Unlocks & starts `kudmayi.mp3` inside the gesture.
- `src/components/MaharajaPatrika.jsx` — Mobile-first (`max-w-[540px]` centered) main experience:
  1. **Hero:** 4 interactive swinging brass bells (Web Audio chime), `EN / हिंदी` toggle, `#PriyaWedsAkash`, scalloped `arch-patrika` framing `Priya & Akash` (`Yatra One`), `Two Cultures · One Forever`, live countdown.
  2. **Wine Band:** Ganesha shloka + **Interactive Crimson Silk Ribbon** slide-to-reveal date card (`Thursday, 11 February 2027 · Baraat at 8:00 PM`).
  3. **Warm Cream Band:** **3-Card Tactile Heirloom Deck** (`Priya` · `Akash` · `11 Feb 2027 / Central Park Banquet`).
  4. **Interactive Sounds & Rituals:** Mounts `<ShaadiMomentsInteractive />`.
  5. **Terracotta Band:** **Scroll-drawn golden vertical timeline thread** (`useScroll` + `useTransform`) connecting `I. Baraat & Welcome (8:00 PM)` → `II. Varmala & Royal Feast` → `III. Saat Pheras (As per Muhurat)` with festive color swatches.
  6. **Deep Wine Venue & Footer:** Central Park Banquet, Faridabad, real scannable `./venue-qr.svg`, Directions, Google Calendar, `.ics`, Share, Replay Haveli Doors, and sticky gold-trimmed mobile bottom dock (`Events · Venue · Doors · Music`).
- `src/components/ShaadiMomentsInteractive.jsx` — Playable traditional instrument strip (**Dhol**, real **Shankha**, **Shehnai**, **Bell**) + **6 interactive rituals** (*Baraat & Dhol Dance*, *Gate Entry & Toran*, *Varmala*, *Joota Churai* shagun bidding, *7 Pheras* vow walkthrough, *Vidaai*) triggering lush petal bursts via `AmbientCanvas`.
- `src/components/AmbientCanvas.jsx` — Marigold & rose petal burst canvas.
- `src/components/HostLinkMaker.jsx` — Hidden `?host` single & bulk personalized WhatsApp URL generator.
- `src/components/Toaster.jsx` — Toast feedback notifications.

### Utilities & Public Assets
- `public/kudmayi.mp3` — Copied from `C:\Users\akash\Downloads\kudmayi.mp3` (`174.8 KB`). *(Replace with full/higher-bitrate file anytime — same filename.)*
- `public/shankha.mp3` — Copied from `pratyush-pratyusha-wedding/public/shankha.mp3` (`178.7 KB`).
- `public/venue-qr.svg` — Real scannable QR code (`https://maps.app.goo.gl/LCwfeU92Y4mVq5Mi7`).
- `src/utils/soundEngine.js` — Music player (default `./kudmayi.mp3`), fade-in, `playShankha()` with ducking.
- `src/utils/calendar.js` — Google Calendar URL & `Priya-Akash-Shubh-Vivah.ics` export.
- `src/utils/guest.js` — `?guest=` / `?g=` / `?host` parser.
- `src/utils/passCanvas.js` — Client-side keepsake PNG renderer.
- `REFERENCES_LIBRARY.md` — Permanent catalog of all **22 visually inspected mobile references** (`Invite Vibes`, `Invitivals`, `Missing Piece Invites`, `WedInviteGlobal`, `Pritam & Anushka`).

*(All temporary preview HTML files — `openings.html`, `palettes.html`, `type-and-style.html`, `font-combo.html`, `color-picker.html`, `unique-palettes.html`, `creative-lab.html`, `door-styles.html` — have been deleted from `public/`.)*

### Legacy / Unused Files Safe to Keep or Prune Later
- Older experimental components remain in `src/components/` & `src/designs/` (not imported by `App.jsx`, excluded from `dist/` by Vite tree-shaking): `StoryGallery.jsx`, `CoupleQuiz.jsx`, `RsvpSection.jsx`, `PhotoBooth.jsx`, `GoldHeartsReveal.jsx`, `TypewriterBlessing.jsx`, `RoyalPunjabiInvite.jsx`, `RoyalCurtainGate.jsx`, `Editorial*.jsx`, `designs/*`, `themes/*`. Keep `StoryGallery.jsx` and `CoupleQuiz.jsx` handy since the user said **"yes keep it for now"** for future photo/quiz additions.

---

## 5. Pending Real Inputs From Couple (Assumptions & TODOs)

1. **Parents’ names:** Currently generic (`Daughter of the Bride’s Family` / `Son of the Groom’s Family` in `src/data/weddingData.js`). Replace with exact names when shared.
2. **Street address for Central Park Banquet, Faridabad:** Currently displays `Faridabad` + exact Google Maps URL/QR. Add street/sector once shared.
3. **Exact timings for Varmala / Dinner / Saat Pheras:** Only `Baraat: 8:00 PM` is confirmed; others read `Following Baraat` and `As per Muhurat`.
4. **Real couple photos (`StoryGallery` / `PhotoBooth`):** Pending from couple.
5. **WhatsApp / OpenGraph preview (`public/og-cover.png`):** Generate a `1200×630` banner matching Maharaja Patrika and add `og:url` + `og:image` in `index.html` once the final hosting URL (Netlify or GitHub Pages) is chosen.
6. **Full-length `kudmayi.mp3` (optional):** Current file is `174.8 KB`; swap in a longer/higher-quality clip if desired.
7. **Live physical phone QA before sharing:** Test `venue-qr.svg` camera scan, swipe-to-part door physics, `kudmayi.mp3` autoplay on iOS Safari & Android Chrome, `shankha.mp3` ducking, and `Dhol`/`Shehnai`/`Bell` Web Audio playback.

---

## 6. Verification Status
- Last build: `npm run build` exited `0` in **`4.93s`**.
- `dist/` contains: `assets/`, `index.html`, `kudmayi.mp3`, `shankha.mp3`, `venue-qr.svg`.
- Zero stray emerald hex values (`163F34`, `1D5445`, `09241D`, `0D4B3D`, `103A30`, `175244`, `1C604F`) remain in `src/`.
