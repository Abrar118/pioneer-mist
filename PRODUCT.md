# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary: MIST students, alumni, and classmates of the deceased — above all the 2021 CSE classmates of Shykh Aashhabul Yamin (martyred 2024-07-18) and the ME-11 alumni circle around Md. Rakibul Hussein (martyred 2024-07-20, confirmed by the site owner) — who read tributes, poems, and journals and share them with the community. (Inferred from content/blog copy; not independently confirmed by the site owner.)
- Audience scene: grieving, commemorative; reading in a community space; content is shared within batch/club circles.

## Product Purpose

A memorial tribute blog platform for MIST students: a living archive of tributes, poems, journals, and memories for MIST students who died (notably the July/August 2024 student-movement martyrs), replacing a static memorial with an open, readable, shareable site. The site is live at pioneers.mist.ac.bd (config/site.ts).

Success = an interested visitor finds a tribute, feels the loss and the person, and can find their way through the site to more of it.

## Positioning

A community-kept memorial in the students' own words (Bangla and English, first person, unmediated) — not a corporate or institutional obituary page.

## Operating Context

Content is MDX authored by classmates/friends, published via Velite at build time; posts carry frontmatter (slug, title, description, date, published, tags). Rendered through a Next.js static site with dark mode.

## Capabilities and Constraints

- Content: `content/blog/*.mdx`, only `published: true` posts appear; aliased import `#site/content`.
- Routes: `/`, `/blog/[...slug]`, `/tags/[tag]`, `/about`, `/api/og` (edge OG image).
- Static assets in `public/`; images referenced by filename (e.g. /SY_MIC.jpg, /SR_profile.png).
- Content is bilingual (Bangla/English); tone is informal, personal, lyrical, sometimes condensable yet raw (poems, first-person grief). Do not fabricate quotes or claims.

## Brand Commitments

- Name: "Pioneers of MIST"; author line "Pioneers of MIST@2024" (config/site.ts).
- Martyred individuals must be treated with respect; no triumphalist or sensationalizing imagery.
- Visual identity is currently light editorial ivory/emerald/saffron themes with dark mode (app/globals.css) — incumbent, treated as anti-reference for redesign.

## Evidence on Hand

- Real tribute content: content/blog/ (7 published posts, including Bangla-language tributes and "Yamin's Appreciation for My Game Development").
- Real photos of the memorialized individuals and classes: public/SY_profile.jpg, SR_profile.png, SY_MIC.jpg, SY_MISTDS.jpg, sr1.jpg, p1.jpeg, rub1.jpg, rub2.jpg, etc.
- No testimonials, benchmarks, or commercial proof exist. None may be invented.

## Product Principles

1. Honor the remembered — respect, dignity, and craft over spectacle.
2. First-person, own-words storytelling.
3. Readable, shareable, fast.

## Accessibility & Inclusion

- Semantic HTML, keyboard-focusable links, reduced-motion-safe motion.
- Bilingual content (Bangla/English) — do not strip or translate content.

<!-- Inference note: PRODUCT.md was written without an interactive interview (no structured question tool available). Users, scene, and positioning are inferred from repo content; the user should confirm or correct. -->
