# Design System — "Observability Console"

The site is designed as what its owner operates: a mission-control console.
Anchored in the `web-design-engineer` skill's recipe library — a Bloomberg
Terminal × Linear hybrid.

## Design Read

- **Audience:** SRE / DevOps / cloud engineers and hiring managers
- **Mode:** Redesign · Overhaul (new visual language; anchors, nav, content,
  SEO, and accessibility contracts preserved)
- **Dials:** visual-variance 8 · motion-intensity 6 · information-density 7 ·
  asset-dependence 3 · brand-fidelity 8

## Tokens (`app/globals.css`)

| Role | Value | Usage |
|---|---|---|
| Ground | `#0a0908` warm near-black | body, only gold+teal ambient washes |
| Signature accent | `--gold #c9a56a` / `--gold-2 #e0c48a` | < 5% of pixels: kickers, key data, CTAs, focus |
| Status: operational | `--teal #2dd4bf` | status strip, pipeline "done", current role |
| Status: degraded | `--amber #fbbf24` | uptime bars |
| Status: alert | `--coral #fb7185` | terminal chrome dot only |
| Hairline | `--line rgba(233,226,214,0.09)` | every border; neutral, never gold-tinted |
| Text | `--bone` / `--bone-dim` / `--mute` | primary / secondary / labels |

**Palette discipline:** one signature accent plus *semantic* status colors.
Violet/blue/coral section-rainbow retired.

## Typography

- Display (h1/h2, metrics): Cormorant Garamond — brand continuity
- Labels, kickers, data, chips: JetBrains Mono, uppercase, wide tracking
- Body: Outfit
- Numbers: `metric-num` / `tabular` lining + tabular numerals

## Components

- **Elevation:** no colored glows. Hover = hairline brightens to
  `rgba(201,165,106,0.4)` + 2px lift, 150ms ease-out.
- **Radius:** ≤ 2px everywhere (terminals don't round).
- **Motion:** 150ms ease-out hovers; 500–700ms `ease-out` reveals;
  blink/pulse for live state. All honor `prefers-reduced-motion`.

## Signature Moves

1. Typed terminal hero (`whoami`, `kubectl get platform -A`)
2. Status-page uptime strip under the hero
3. Scrollytelling CI/CD pipeline — running stage glows gold, passed stages
   turn teal with a check (CI state language)
4. Infinite tool marquee, edge-faded, pause on hover
5. Numbered mono kickers (`01 — Impact`) as the section language

## Protected Contracts

Section anchors (`#impact` … `#contact`), nav labels, all content data in
`lib/content.ts`, SEO metadata files, JSON-LD, focus/skip-link a11y,
HS monogram identity.