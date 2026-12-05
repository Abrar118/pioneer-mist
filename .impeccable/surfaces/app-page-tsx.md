---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Surface brief — app/page.tsx

Scope: the homepage `/` (hero + the martyrs band + latest posts). Visitor mode: tribute readers arriving via the hero, scrolling toward tributes, and the two martyrs' stories. Bilingual copy (Bangla + English), first person.

Audience, job, action/task, proof/content, constraints: students, classmates and families remembering Shykh Aashhabul Yamin (CSE-21, martyred 2024-07-18) and Md. Rakibul Hussein (ME-11, martyred 2024-07-20, confirmed by the site owner); the page teaches who these boys were and links to the tributes; content is static MDX via velite, only `published: true` posts, routes `/` and `/blog/[...slug]` unchanged; Bangla copy is memorial-grade and must not be truncated into unreadability.

## Direction contract

THESIS: A memorial gazette, not a marketing hero — the two martyrs carry the front page; every tribute is an item of record. Category-default arrangements refused: a generic hero that leads with a CTA above the person, a card grid that reads as a portfolio.

OWN-WORLD: Archival broadsheet — cream paper (#f3efe3) ground, ink (#17140f) serif headline, one spot red (#9e2f1f), hairline rules and double rules, small-caps kickers, italic serif lede, a dateline band, and one featured tribute panel with a ruled stat row for the two martyrs. One fixed measure; everything inside is ink, rule and small caps. No gradients, no glass, no glow, no stock icons.

STORY: Visitor learns in the first viewport who the two martyrs are, then meets the tributes in a newspaper order — one featured first, three ruled cells after. The first viewport shows the page's whole argument: these boys were remembered on paper, not archived as a team.

FIRST VIEWPORT: A thin masthead band (name + language marker + est. dateline, double-ruled), then a large serif kicker (small caps, tracking), a 96–118px headline line ("Remembered.", ink; the two boys' names typeset large beneath or beside it), an italic serif subline carrying the two names and dates, one featured-tribute panel with a martyr stat block on the left third and a "Read the tribute" action on the right, then a three-column ruled row of the three most recent tributes. Bilingual: English lead line with a Bangla secondary line.

FORM: Front-page broadsheet (assigned direction) — masthead, giant headline, feature panel, three-cell row. seed:d08cb1404ab66273. Signature interaction: the martyr stat row settles in on first paint — no scattered reveals; the page asks to be read slowly, not to be animated.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

Unresolved: none — content, copy, routes, and bilingual treatment are pinned to the repo and must not be invented.
