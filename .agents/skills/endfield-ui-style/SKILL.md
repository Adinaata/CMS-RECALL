---
name: endfield-ui-style
description: >-
  Applies the industrial-tactical editorial UI design system extracted from
  Arknights: Endfield (endfield.gryphline.com/en-us#operator) using Playwright.
  Use when designing or building operator/character showcases, landing pages,
  or sharp high-contrast tech/gaming interfaces with stark white canvases,
  electric safety-yellow accents (#FFFA00), obsidian ink (#191919), blueprint
  motifs, bracketed typography, and split-rail responsive layouts.
---

# Endfield UI Design System Skill

Use this skill to reproduce or adapt the visual language of **Arknights: Endfield — Operator View** in React, Vite, CSS, or CMS templates.

## Core Aesthetic Principles

1. **Industrial-Tactical Contrast**: Pair a clean stark-white canvas (`#FFFFFF` / `#FAFAFA`) with high-impact obsidian blocks (`#000000` / `#191919`) and **safety yellow (`#FFFA00`)** accents used sparingly for focus states, hero slabs, and voice/CTA highlights.
2. **Blueprint & Telemetry Details**: Use subtle dot grids, diagonal-hatch tracks, thin technical hairlines (`#D9D9D9`–`#E6E6E6`), bracketed display titles (`[ Name ]`), micro-telemetry tags (`[ REC ]`, `01 / 37`), and sharp 0–2px corner radii (pills only for avatars and toggles).
3. **Editorial Split Hero**: Separate metadata/typography cleanly from overflowing full-bleed character artwork anchored by a vertical accent block.
4. **Fluid Scale**: The original site uses viewport-scaled base typography (`9px` at `1440px`). In standard web apps, map ratios using `clamp()` or CSS variables while keeping crisp hierarchy.

## Layout Patterns

### Desktop (`>= 1024px`)
- **Left Icon Rail**: Fixed narrow sidebar (`56px–64px`) with brand mark top, stacked section icons (solid dark tile for active), utility icons bottom, and a vertical black CTA button (`Go to Game`).
- **Selector Rail**: Vertical column of circular avatar thumbnails inside a subtle diagonal-hatched track, flanked by up/down chevron buttons and a dark pill button (`All Operators`). Active avatar gets a `#FFFA00` dotted ring.
- **Info Column**:
  - Top row: `[ REC ]` badge + counter (`1 / 37`) + geometric star rarity row.
  - Title row: element/class square chips + bracketed operator name `[ Name ]` + thin chromatic accent rule (yellow → cyan → magenta).
  - Metadata row: split sharp key-value badges (dark label `#191919` + light value `#F2F2F2`) for `Faction`, `Race`, etc.
  - Voice chip: compact `#FFFA00` horizontal pill with mic icon and actor name.
  - Copy block: short quote followed by concise biography.
- **Hero Art Column**: Full-height vertical `#FFFA00` slab behind overflowing 2D/3D artwork, with a floating pill mode toggle (`2D` / `3D`).

### Mobile (`< 768px`)
- **Top Bar**: Brand logo left; audio toggle, dark CTA button, and hamburger menu right.
- **Stacked Hero**: Full-width artwork top with floating `2D` toggle (bottom-left) and zoom button (bottom-right).
- **Compact Title Strip**: Element icons + `[ Name ]` + rarity stars on one compact horizontal band.
- **Horizontal Carousel**: Avatar thumbnails with left/right arrows, `01 / 37` pill centered, and `All Operators` button right-aligned.

## Reference Files

- Exact color tokens, typography, fonts, keyframes, and media stats extracted via Playwright:
  [tokens.md](./references/tokens.md)
- Reusable Playwright script to inspect UI tokens & capture desktop/mobile screenshots of any URL:
  [analyze-ui.mjs](./scripts/analyze-ui.mjs)

## Implementation Checklist

1. Start from CSS variables in [tokens.md](./references/tokens.md).
2. Keep border-radius tight (`0px–2px`) on panels, cards, badges, and buttons; reserve `9999px` for avatar frames and pill toggles.
3. Limit `#FFFA00` to primary focal accents so contrast stays crisp and intentional.
4. Add subtle micro-motion (breathing indicator, hover flash, horizontal ticker) without slowing interaction.
5. Verify desktop (`1440×900`) and mobile (`390×844`) layouts using Playwright via [analyze-ui.mjs](./scripts/analyze-ui.mjs).
