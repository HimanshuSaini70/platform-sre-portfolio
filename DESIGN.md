# Design System — "Quiet production"

Redesigned following Anthropic's open-source `frontend-design` skill
(github.com/anthropics/skills). The previous "observability console" pass hit
most of the skill's list of generated-page tells (near-black ground with one
accent, tracked all-caps mono eyebrows, `01 — Label` numbering, middle-dot meta
strings, a single italic accent phrase, fade-up on every section). This pass
removes them and spends the boldness in one place.

## Brief

- **Subject:** a DevOps / SRE engineer whose job is making production boring.
- **Audience:** hiring managers and teams looking for a platform consultant.
- **Primary job:** make him easy to contact or hire.

## Tokens (`app/globals.css`)

| Name | Hex | Role |
|---|---|---|
| Paper | `#f4f6f7` | page ground (cool, not cream) |
| Card | `#ffffff` | raised surfaces |
| Ink | `#0e1a24` | text, primary buttons, contact block |
| Slate | `#52616d` | secondary text (AA on paper) |
| Rule | `#d5dce1` | borders and dividers |
| OK green | `#0a7a52` | "operational": stats, live dots, focus ring, hover |
| Incident | `#d9480f` | only where something went wrong (the chart spike) |

## Type

- **Bricolage Grotesque** (variable `opsz` + `wdth`) for everything. Display is
  700 weight, `wdth 90`, tight tracking. The headline does the work.
- **JetBrains Mono** only for real machine data: chart timestamps and the SLO line.
- Sentence case throughout. No all-caps labels and no eyebrows.

## Layout

- Left-aligned, max width 6xl. Each section has a big heading on the left and a short intro on the right.
- Numbers are used only where the content is a real sequence (the four-step process, the experience timeline).
- Rhythm alternates paper, paper-2, and card bands. Contact is the only dark (ink) block.

## Signature moment

The hero's **incident chart**: a p99 latency trace for one night on call. It is
noisy, spikes at 02:14, gets rolled back at 02:31, then stays quiet. It draws in
once on load (clip reveal) with timed annotations. That is the only
non-interactive motion on the page, and `prefers-reduced-motion` turns it off.

## Contracts kept

Section anchors `#impact #craft #work #stack #services #about #contact`, all
content in `lib/content.ts`, SEO metadata, JSON-LD, skip link, visible focus,
résumé download.
