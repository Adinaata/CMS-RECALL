# Arknights: Endfield (`#operator`) — Extracted UI Tokens

Source: `https://endfield.gryphline.com/en-us#operator`  
Viewport captured: `1440×900` (desktop) & `390×844` (mobile)  
Captured via: Playwright Chromium

## Color Palette

```css
:root {
  /* Neutrals */
  --ef-bg-white: #ffffff;
  --ef-bg-surface: #fafafa;
  --ef-bg-muted: #f2f2f2;
  --ef-bg-rail: #e6e6e6;
  --ef-border-light: #d9d9d9;
  --ef-border-subtle: #e6e6e6;
  --ef-border-mid: #8f8f8f;

  /* Dark Ink */
  --ef-ink-black: #000000;
  --ef-ink-primary: #191919;
  --ef-ink-heading: #141414;
  --ef-ink-dark-btn: #383838;
  --ef-ink-charcoal: #414348;

  /* Text Grays */
  --ef-text-muted: #7c7c7c;
  --ef-text-secondary: #808080;
  --ef-text-subtle: #999999;
  --ef-text-dim: #b3b3b3;
  --ef-text-disabled: #666666;
  --ef-text-on-dark: #eeeeee;

  /* Signature Accent */
  --ef-accent-yellow: #fffa00; /* rgb(255, 250, 0) */
  --ef-swiper-blue: #007aff;

  /* Overlays */
  --ef-overlay-white: rgba(255, 255, 255, 0.5);
  --ef-overlay-dark: rgba(0, 0, 0, 0.5);
  --ef-overlay-gray: rgba(109, 109, 109, 0.5);
}
```

## Typography

### Loaded Webfonts Detected
- **Display / Technical Headings**: `Novecentosanswide-Bold`, `Novecentosanswide-DemiBold`, `Novecentosanswide-Medium`, `SansBold`, `SansBlack`
- **UI / Body / Metadata**: `SansMedium`, `SansRegular`, `SDK-Sans-Regular`, `Gilroy-Medium`, `Gilroy-Light`, `SpaceGrotesk`

### Practical Google Fonts Equivalents (for new projects)
- Display / Headings: `Space Grotesk`, `Rajdhani`, or `Chakra Petch`
- Body / UI: `Inter` or `IBM Plex Sans`
- Monospace / Telemetry (`[ REC ]`, `01 / 37`): `JetBrains Mono`

### Observed Type Scale (at 1440px, base `1rem = 9px`)
| Role | Observed Size | Suggested Standard Scale |
| :--- | :--- | :--- |
| Micro / Root | `9px` | `11px–12px` |
| Metadata / Caption | `10.125px–12.375px` | `12px–13px` |
| Body / UI | `13.5px–15.75px` | `14px–16px` |
| Section Label | `18px–22.5px` | `20px–24px` |
| Section Heading (`h2`) | `27px` (`uppercase`) | `28px–36px` |
| Hero / Display | `30.375px–54px` | `40px–64px` |

## Component Measurements
- **Standard CTA Button**: `180px × 41px`, `border-radius: 2px`, solid dark (`#383838`) or light (`#FFFFFF`), `0px` border.
- **Disabled Button**: `#888888` background, `#666666` text.
- **Avatar Thumbnail**: Circular (`border-radius: 9999px`) inside vertical diagonal-hatched track; active state ringed with dotted `#FFFA00` halo.
- **Split Metadata Badge**: Sharp `0px–2px` box — left label `#191919` with white text, right value `#F2F2F2` with dark text.
- **Voice Actor Chip**: `#FFFA00` background, dark mic icon on left, actor name in `#191919`.

## Detected Motion Keyframes & Stack Signals
- **Framework**: Next.js (`_next/static`), CSS Modules, Swiper carousel
- **Media Counts (snapshot)**: `1` canvas, `138` inline SVGs, `2` videos, `30` images
- **Keyframes**:
  - `RollingContent_carousel` (ticker/marquee)
  - `flashing` (telemetry/indicator pulse)
  - `scrollTipMove` & `scrollBreathing` (scroll prompt motion)
  - `downloadBgBreath` (subtle background glow/breathing)
  - `fadeIn` (entrance loading transition)
