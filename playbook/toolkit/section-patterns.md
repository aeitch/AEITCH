# Section patterns (aeitch.com)

Reuse these for every new section. Don't invent new spacing, colors or header styles.

## Service colors
```ts
import { ACCENTS } from '../../data/about'; // amber, teal, coral, blue, neutral
```
| Key | Service | Value |
|---|---|---|
| `amber` | AI Automation | `rgb(247, 192, 89)` |
| `teal` | Product Development | `rgb(118, 227, 220)` |
| `coral` | DevOps & Cloud | `rgb(255, 156, 170)` |
| `blue` | Custom Software | `rgb(116, 200, 252)` |
| `neutral` | Non-engineering roles | `rgb(212, 212, 216)` |

Tint helper: `` `${hex}22` `` only works with hex. With `rgb()` values, use `withAlpha(color, 0.15)` from `src/components/about/SectionHeader.tsx`.

## Section wrapper
```tsx
<section id="team" className="relative z-10 w-full py-16 sm:py-20 desktop:py-28 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
  <div className="w-full max-w-[1440px] mx-auto"> ... </div>
</section>
```

## Section header (eyebrow pill + title + lead)
`<SectionHeader eyebrow="Our Story" accent={ACCENTS.coral} title="..." lead="..." />`
from `src/components/about/SectionHeader.tsx` (same eyebrow pill as `ProcessSection`).

## Glow card
Card base: `rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/20`,
hover radial glow `radial-gradient(500px circle at top left, <accent @ 0.12>, transparent 70%)`,
`whileHover={{ y: -4 }}`. Used by Values, Team, Life cards.

## Scroll reveal
`<Reveal delay={i * 0.08}>` from `SectionHeader.tsx` — `whileInView`, once, fade + 24px rise. SSR-safe.

## Typography
- Titles: `font-sans font-normal tracking-tight text-white`
- Body: `font-poppins text-white/65 leading-relaxed`
- Labels/eyebrows/meta: `font-mono text-[11-12px] tracking-widest uppercase`
