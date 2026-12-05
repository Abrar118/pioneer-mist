---
name: Pioneers of MIST
description: A memorial gazette — the front page of a community-kept archive for two MIST martyrs, in Bangla and English.
colors:
  paper: "#f3efe3"
  paper-deep: "#ece4d1"
  ink: "#17140f"
  muted: "#5c5442"
  spot-red: "#9e2f1f"
  brass: "#c9a24b"
  card: "#ece4d1"
  card-hover: "#e9dfc4"
  dark-paper: "#14110d"
  dark-paper-deep: "#1d1914"
  dark-ink: "#ede5cf"
  dark-muted: "#b3a888"
  dark-red: "#e0654a"
  dark-brass: "#d4ae5e"
typography:
  display:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(3.4rem, 11vw, 7.25rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2rem, 5vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.03em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.55rem, 3.4vw, 2.35rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
  lede:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1rem, 2.1vw, 1.32rem)"
    fontWeight: 500
    lineHeight: 1.45
  label:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.74rem"
    fontWeight: 700
    letterSpacing: "0.2em"
rounded:
  none: "0"
  pill: "9999px"
spacing:
  container: "clamp(1.25rem, 4vw, 3rem)"
  panel: "clamp(1.25rem, 3vw, 2rem)"
  band: "clamp(2.5rem, 6vw, 4rem)"
components:
  gazette-cta:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.95rem 1.5rem"
  gazette-cta-hover:
    backgroundColor: "{colors.spot-red}"
    textColor: "{colors.paper}"
  feature-panel:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel}"
  cell-hover:
    backgroundColor: "{colors.paper-deep}"
  nav-link:
    textColor: "{colors.muted}"
---

# Design System: Pioneers of MIST

## Overview

**Creative North Star: "The Memorial Gazette"**

The homepage is a front-page broadsheet, not a marketing hero: the two martyrs carry the front page and every tribute is an item of record. The world is print-first — cream paper, ink, hairline and double rules, small-caps labels, and one spot red reserved for emphasis. It asks to be read slowly: no scattered reveals, no gradients, no glass, no glow, no stock icons.

The gazette world governs the homepage and its chrome (the header keyed to `/`, and the colophon that replaces the global footer there). Inner routes (`/blog`, `/tags`, `/about`) still run the incumbent editorial ivory/emerald shadcn system documented below; the gazette is the direction the site is moving, and new surfaces should reach for it first.

**Key Characteristics:**
- Print materials only: paper ground, ink type, rules as structure, one spot red.
- Small-caps, wide-tracked sans labels against serif display and body (Newsreader).
- Flat by doctrine: depth comes from rules and tonal shifts, never shadows.
- Real photographs of the martyrs only; nothing decorative standing in for a person.

## Colors

A two-ground system: warm cream paper in light mode, warm near-black ink-paper in dark mode, with a single spot red as the only saturated accent.

### Primary
- **Spot Red** (#9e2f1f; dark: #e0654a): the one saturated voice — kickers, eyebrows, hover states on CTAs and links, selection background, focus outlines. Its rarity is the point.
- **Brass** (#c9a24b; dark: #d4ae5e): reserved for future ornament; currently unused in shipping markup.

### Neutral
- **Paper** (#f3efe3; dark: #14110d): the page ground; the header on `/` matches it exactly so the masthead reads as one sheet.
- **Paper-Deep / Card** (#ece4d1; dark: #1d1914 / #1f1b15): panel grounds — feature panel, martyr cards; hover deepens to #e9dfc4.
- **Ink** (#17140f; dark: #ede5cf inverted): all display and body type, all rules (1px hairlines, 4px double rules), CTA fills.
- **Muted** (#5c5442; dark: #b3a888): datelines, meta lines, bios, colophon small print — always tinted from the ink hue, never gray.

### Named Rules
**The One Red Rule.** Spot red appears on no more than one element per viewport region at rest; on hover it may transfer to the CTA. A second resting red is a defect.
**The Warm Ground Rule.** Both themes stay warm: no pure white, no blue-black. Paper is #f3efe3-family light, #14110d-family dark.

## Typography

**Display Font:** Newsreader (self-hosted via `next/font/google`, variable `--font-serif`), Georgia fallback.
**Label Font:** Outfit (variable `--font-sans`), system sans fallback.

**Character:** A newspaper's contrast — a heavy news serif for names and headlines, a tracked small-caps sans for everything a typesetter would call furniture.

### Hierarchy
- **Display** (900, clamp(3.4rem–7.25rem), 0.95): the single page thesis ("Remembered.").
- **Headline** (800, clamp(2rem–3.4rem), 1, +0.03em, uppercase): the masthead name; also the wordmark in the header.
- **Title** (800, clamp(1.55rem–2.35rem), 1.12): featured tribute and cell titles.
- **Body** (500, 1rem, 1.5): bios and prose, `text-wrap: pretty`; lede variant is italic serif, centered, max-width 44rem.
- **Label** (700, 0.7–0.82rem, 0.16–0.34em tracking, uppercase): datelines, eyebrows, stat labels, CTAs, colophon.
- Bangla set in the same muted tone at 1.1rem under its English lead line; never translated away or truncated.

### Named Rules
**The Furniture Rule.** Anything structural or metadata — dates, tags, counts, links — is Outfit small-caps; anything spoken — names, titles, prose — is Newsreader. Never cross the two.

## Layout

One measure: `.bp-container` at max-width 72rem with `clamp(1.25rem, 4vw, 3rem)` side padding. Vertical rhythm uses two clamps — `panel` (clamp(1.25rem–2rem)) inside blocks, `band` (clamp(2.5rem–4rem)) between them. The three-cell tribute row is a 3-column grid at 1px gaps painted with the ink background (the gap IS the rule); below 720px it stacks and the martyr cards stack below 860px. Section breaks are double rules with a centered small-caps band title.

## Elevation & Depth

No shadows anywhere on the gazette surface. Depth is expressed as ink: hairlines (1px), double rules (4px double), 2px panel borders, and 1–2px tonal shifts on hover. The only motion is state feedback — 160–180ms ease color transitions and a 2px card lift on hover; no entrance choreography, because the page asks to be read, not performed.

### Named Rules
**The Ink-Is-The-Depth Rule.** If an element needs separation, add a rule or shift the tone; never add a shadow.

## Shapes

Squares and rules everywhere: panels, CTAs, and cells carry 0 radius with 1–2px ink borders. The single circular form is the martyr portrait (pill-clipped photo in a 2px ink ring) and the martyr-tag pill — both mark a person, which is why the circle is reserved for them.

## Components

### Buttons (gazette CTA)
- **Shape:** square, 2px ink border, no radius.
- **Primary:** ink fill, paper text, Outfit 700 0.78rem, 0.18em tracking, uppercase, `0.95rem 1.5rem` padding, arrow glyph trailing.
- **Hover / Focus:** the whole feature panel hover turns the CTA spot-red; focus is a 2px red outline at 3px offset.

### Feature Panel
- Square 2px ink-bordered panel on card ground; tag, serif title, meta, and a ruled stat row (hairline-separated label/value cells); the CTA sits right, vertically centered. Stacks left-aligned below 720px.

### Tribute Cells
- Grid cells on paper ground separated by 1px ink gaps; red small-caps eyebrow, serif title, muted date pinned to the bottom (`margin-top: auto`). Hover shifts to paper-deep.

### Martyr Cards
- 2px ink-bordered card, circular portrait in an ink ring, red pill tag, serif name, muted bio, underlined small-caps link that reddens and widens its gap on hover.

### Navigation (gazette chrome, `/` only)
- Paper ground, single ink hairline below, serif uppercase wordmark, Outfit small-caps links that gain a red underline on hover. The non-home routes keep the incumbent blurred-ivory header.

### Colophon (replaces the global footer on `/`)
- Double-rule top, serif name + small-caps motto + italic dedication on the left; mail/GitHub links and copyright right-aligned; stacks on mobile.

### Browser surfaces
Selection is spot-red on paper (and red-on-ink in the chrome), caret is spot red, focus-visible outlines are 2px red at 3px offset.

## Do's and Don'ts

### Do:
- Do keep every new homepage-adjacent surface on paper/ink/rule/small-caps; reach for the gazette before the ivory system.
- Do reserve the circle for people (portraits, martyr tags) and squares for everything else.
- Do set Bangla beside its English line and let both stand.
- Do use the two spacing clamps (`panel`, `band`) and nothing improvised.

### Don't:
- Don't add shadows, gradients, glass, blur, or glow to the gazette surface.
- Don't introduce a second accent hue; red is the only saturation.
- Don't animate entrances — the page has no scattered reveals.
- Don't set structural furniture in the serif, or spoken copy in the tracked sans.
- Don't let the global ivory footer or header appear stacked above the colophon on `/`.

### Known carry-over (not canonized)
- Inner routes (`/blog`, `/tags`, `/about`) still use the incumbent editorial ivory/emerald shadcn tokens (`--background` ivory, `--primary` emerald, `--accent` saffron) — pre-existing drift from the gazette direction, to be migrated surface by surface.
- The mail link is the placeholder `hello@example.com` from the original footer.