# Mesa design guide

Source: the [Stitch design](https://stitch.google.com/preview/6647888166090535440?node-id=f4a63ed2f17443d9b9958252d9087306). Follow it 1:1: colors, icons, images and each screen's own navigation bar.

- **Colors:** `theme/tokens.js`, light and dark.
- **Radius:** `lg` 32, `xl` 48, `2xl` 16, as in the design's config.
- **Type:** Noto Serif for headings, Inter for body. One family per weight (`font-serif-bold`, `font-sans-semibold`).
- **Icons:** `components/ui/symbol.tsx`.

Deliberate differences from the design:

- One brand name, "Mesa".
- One rating scale, out of 5.
- Official Google and Apple marks.
- Floating and docked buttons never cover content.
- A darker welcome card so white text reads.

Recipe detail, comments, search and settings have no design yet; they are drafts.
