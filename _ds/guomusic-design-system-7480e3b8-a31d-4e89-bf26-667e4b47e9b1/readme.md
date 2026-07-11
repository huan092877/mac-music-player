# GuoMusic Design System

**GuoMusic（国音乐）** is a streaming-music product family — iOS, iPadOS, macOS desktop, and Web —
built around an immersive, content-first listening experience. This design system captures its
visual language, tokens, components, and full-screen UI recreations so any agent can produce
on-brand interfaces and assets.

> **Brand premise.** GuoMusic is an original brand inspired by the conventions of modern
> streaming-music apps: a dark-first interface, frosted-glass chrome, soft Gaussian blur, and a
> signature rose→pink accent gradient whose hue shifts to match the artwork that's currently
> playing. The look is modern, refined, emotional, and restrained — the interface never competes
> with the music.

## Sources

This system was authored **from a written brief**, not from an existing codebase or Figma file.
All assets (logo, screens, sample catalog, copy) are **original placeholder content**. There is no
upstream repo or design file to link. If you later connect a real GuoMusic codebase or Figma
library, record the links here so future readers can reconcile.

- Codebase: _none provided_
- Figma: _none provided_
- Brief: product description for iOS / iPadOS / macOS / Web streaming app (in project history)

## Core surfaces (products)

| Surface | Where | What it covers |
|---|---|---|
| **iOS App** | `ui_kits/ios/` | iPhone app — Browse, Library, Radio, Search, Album detail, full-screen Now Playing, mini player, tab bar. |
| **Desktop (macOS / Web)** | `ui_kits/desktop/` | Sidebar navigation, Listen Now home, album detail with track table, full-width bottom player bar. |

---

## Content fundamentals

How GuoMusic writes copy:

- **Voice:** warm, editorial, and personal — like a knowledgeable friend making you a mixtape.
  Phrases address the listener directly: *"Made for You," "Your Mixes," "Because You Listened."*
- **Person:** second person ("Your", "for You") for personalized surfaces; otherwise neutral
  descriptive labels. Never first-person ("My Library" → **"Library"**).
- **Casing:** **Title Case** for navigation, section headers, and buttons (*Listen Now, New
  Releases, Play, Shuffle*). Sentence case for descriptions and helper text.
- **Brevity:** labels are 1–2 words. Section eyebrows are short and uppercase (*MADE FOR YOU*).
  Metadata is terse and factual: *"12 songs · 48 min · 2025"*, *"Updated Friday"*.
- **Numbers:** durations, counts, and progress use **tabular figures** so digits don't jitter
  (`.gm-tnum`). Time is `m:ss` (e.g. `3:42`); remaining time is negative (`-2:18`).
- **No emoji.** GuoMusic never uses emoji in product UI. Tone is carried by typography, color, and
  imagery — not glyphic decoration.
- **Quality tags** are uppercase pills: *LOSSLESS, DOLBY ATMOS, HI-RES, SPATIAL AUDIO*. Explicit
  songs carry the standard **E** marker.
- **Examples of good copy:** "New Music Mix — Updated Friday", "The biggest songs right now",
  "Artists, Songs, Lyrics, and More" (search placeholder), "Add to Library".

---

## Visual foundations

**Color.** Dark-first. The canvas is pure black `#000` (true-black for OLED), with elevated
surfaces stepping up through `#1C1C1E → #2C2C2E → #3A3A3C`. A light theme
(`[data-theme="light"]`) mirrors the system on `#FFF / #F2F2F7`. The signature is the
**brand gradient** `#FA2D48 → #FB5C74` (rose→pink), extendable warm to `#FF8A5B`. Text is
high-contrast white with iOS-style opacity tiers (60% secondary, 30% tertiary). Neutrals use iOS
system color values.

**Dynamic accent.** `--accent` defaults to brand rose but is **re-themed per album**: when a track
plays, the UI sets `--accent` to the dominant color of its artwork (the gradient covers stand in
for extracted artwork color). The full-screen player washes its entire background in the
album's two-color gradient.

**Type.** SF Pro (Apple's system face) via the `-apple-system` stack, with **Inter** as the
cross-platform webfont fallback. A full SF ramp from `caption-2 (11px)` to `display (56px)`; titles
are bold/heavy with tight negative tracking, body is regular at 17px. Tabular numerals for all
time/number readouts. ⚠️ *SF Pro is not bundled (Apple license); it renders natively on Apple
platforms and falls back to Inter elsewhere — see Caveats.*

**Spacing.** 4px base grid (`--space-*`). Generous, breathable margins: 16px phone gutters, 24–36px
desktop. Album grids gap 16–20px.

**Corner radii.** Album art & list cards use **medium radius (10px)**; large cards/sheets 14–20px;
**buttons and chips are full capsules** (`--radius-pill`). Avatars and station/radio tiles are
circles.

**Cards.** Artwork tiles are rounded squares with a soft **art-lift shadow**
(`0 8px 30px rgba(0,0,0,.55)`) and no border. On hover they rise 2px and reveal a glassy play
button. Cards never use colored left-border accents.

**Backgrounds.** No flat gray walls — depth comes from **frosted glass** (`backdrop-filter:
blur(20px) saturate(180%)`) on all chrome (nav bars, tab bar, mini/full player, sidebars), and from
**album-color gradient washes** behind hero areas that fade into the canvas. No photographic
backgrounds, no repeating patterns, no noise/grain.

**Shadows.** Soft and diffuse, tuned for a dark UI (kept subtle so they read on black). Elevation
ladder: `sm → md → art → pop`. An optional accent glow tints with the album color.

**Borders.** Hairlines only — `0.5px` separators at `~55%`-alpha gray between list rows and around
chrome. Controls use translucent **fill** tiers rather than outlines.

**Transparency & blur** appear specifically on *chrome that floats over content*: status bar, nav
bars, tab bar, mini player, desktop sidebar and bottom bar, and any sheet/popover. Static content
panels stay opaque.

**Motion.** Fluid and gentle. Standard easing `cubic-bezier(0.4,0,0.2,1)`; sheets decelerate with
`ease-out`; toggles & taps use a gentle spring (slight overshoot). Durations 140–480ms. Press state
= **scale down** (buttons 0.96, icon buttons 0.88); hover = subtle lift or fill brighten. The
Now Playing artwork scales up while playing and shrinks when paused. No infinite/looping decorative
animation on content; respect `prefers-reduced-motion`.

**Imagery vibe.** Album artwork is represented by **two-color diagonal gradients** (the system's
stand-in for extracted artwork color) — saturated, vivid, slightly warm-leaning. Replace with real
artwork via the `src` prop on `Cover`/`AlbumCard`.

---

## Iconography

GuoMusic uses **[Lucide](https://lucide.dev)** (`lucide@0.544.0`) as its icon set — a clean,
consistent 24px line set with `2px` round-cap strokes that closely matches the SF-Symbols feel of
the brand. ⚠️ **Substitution:** the brand's spec implies SF Symbols (Apple, proprietary and not
web-distributable); Lucide is the closest free, CDN-available match. Flagged for review.

- **Delivery:** Lucide UMD is loaded from CDN. The design system ships an **`Icon`** component
  (`components/core/Icon.jsx`) that renders Lucide glyphs as real React `<svg>` from the global
  `window.lucide` data — so icons reconcile cleanly across state changes (play↔pause) instead of
  being swapped via DOM replacement. Every consumer page must include the Lucide UMD script.
- **Filled vs. line:** transport **play / pause** render *filled* (`fill="currentColor"`); all other
  glyphs are line icons.
- **Common glyphs:** `play, pause, skip-back, skip-forward, shuffle, repeat, repeat-1, heart,
  ellipsis, search, radio, library-big, square-play, list-music, volume-1, volume-2, airplay,
  chevron-left/right, sparkles, disc-3, mic-vocal, audio-lines, badge-check, quote`.
- **No emoji, no unicode-glyph icons.** Icons are always Lucide SVGs.
- **Logo:** original GuoMusic mark — a 5-bar equalizer in a gradient squircle. See
  `assets/logo-icon.svg` (app icon), `assets/logo-wordmark.svg` (lockup), `assets/logo-mark.svg`
  (monochrome `currentColor` mark).

---

## Index / manifest

**Root**
- `styles.css` — global entry point (imports only). Consumers link this one file.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `base.css`.
- `fonts/fonts.css` — Inter webfont (SF Pro fallback).
- `assets/` — `logo-icon.svg`, `logo-wordmark.svg`, `logo-mark.svg`, `sample-data.js` (UI-kit catalog).
- `readme.md` (this file) · `SKILL.md` (Agent-Skill manifest).

**Components** (`window.GuoMusicDesignSystem_7480e3.<Name>`)
- Core (`components/core/`): `Icon`, `Button`, `IconButton`, `Slider`, `Badge`, `Avatar`,
  `SegmentedControl`, `Switch`.
- Music (`components/music/`): `Cover`, `AlbumCard`, `TrackRow`, `ShelfHeader`, `PlaybackControls`,
  `MiniPlayer`, `TabBar`.
- Each component ships `<Name>.jsx`, `<Name>.d.ts` (props), and `<Name>.prompt.md` (usage).

**UI kits**
- `ui_kits/ios/` — iPhone app (interactive click-through).
- `ui_kits/desktop/` — macOS / Web app (interactive click-through).

**Foundation cards** (`guidelines/cards/`) — specimen tiles for the Design System tab
(Type, Colors, Spacing, Brand).

---

## Caveats

- **SF Pro is not bundled.** Apple's license prevents redistributing SF Pro web binaries. The type
  tokens point at the `-apple-system` stack (native SF Pro on Apple devices) and fall back to
  **Inter** elsewhere. If you have licensed SF Pro web fonts, drop them in `fonts/` and add
  `@font-face` rules — the metrics are close, so layout won't shift much.
- **Icons are Lucide, not SF Symbols** (closest free CDN match). Swap if you license SF Symbols.
- **Album artwork is gradient placeholder.** Provide real images via `src` on `Cover` / `AlbumCard`
  / `MiniPlayer` / `TrackRow`.
