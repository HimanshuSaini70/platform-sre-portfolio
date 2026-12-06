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

## v2 — Dark mode + colour pass

- **Themes:** `:root` (light) and `.dark` token sets in `globals.css`. An inline
  script in `layout.tsx` applies the saved choice (or OS preference) before paint,
  so there is no flash. `components/theme-toggle.tsx` flips the `dark` class on `<html>` and saves it to `localStorage`.
- **Accent palette:** blue, violet, cyan, orange, pink, green (brighter variants in
  dark). Every section and card gets one accent through the `--tile` CSS variable,
  which drives the `.tile` icon squares, the `.accent-card` top bar, and its hover glow.
- **Icons:** Lucide (`react-icons/lu`) for concepts, brand Simple Icons for tools
  (`lib/tool-icons.tsx`, which covers GitOps, Cloud Armor, IAM, SOC2, OWASP and more). Tool chips are tinted with each brand's colour.
- **Texture:** dot-grid backgrounds plus blurred colour glows in the hero and contact sections, and a
  scrolling brand-tool band under the hero (pauses on hover, static with reduced motion).

## v3: Interactive and AI features (zero running cost)

Patterns borrowed from well-known developer portfolios: a command palette, an
interactive terminal, and an "ask me" assistant.

- **Assistant** (`components/ai-assistant.tsx`, `lib/assistant.ts`): a floating
  chat grounded only in `lib/content.ts`. It is fully client-side, with no API keys and no
  server. If Chrome's built-in on-device Gemini Nano (`LanguageModel`) is already
  available, it is used (`lib/on-device-ai.ts`). Otherwise a keyword or intent
  engine answers, with streamed typing and follow-up chips.
- **Command palette** (`components/command-palette.tsx`): opens with ⌘K / Ctrl K or the header
  Search button. It jumps to sections, toggles the theme, copies the email, downloads the résumé, and
  sends anything that doesn't match to the assistant.
- **Terminal** (`components/terminal.tsx`) in the `#ai` section, with commands like
  `help`, `whoami`, `kubectl get pods`, `ask <q>` and `sudo hire-me`. It supports Tab completion and
  ↑/↓ history.
- **AI in operations** section, grounded in the MCP / read-only LLM work at WizCommerce.

The site is still fully static (`○` routes only), so Netlify serves it without functions.

Rollback: tag `v2-pre-ai` marks the last deploy before these features.
