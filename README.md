<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg">
    <img src="./assets/hero-dark.svg" alt="crunchy-plum: Press loud. Read quiet. Scan hairline." width="960">
  </picture>
</p>

# crunchy-plum

> Crunchy borders belong on things you press. Quiet borders belong on things you read.

<p align="center">
  <a href="https://jwbron.github.io/crunchy-plum/portfolio/"><strong>Live Portfolio</strong></a> ·
  <a href="https://jwbron.github.io/crunchy-plum/preview/"><strong>Component Specimen</strong></a> ·
  <a href="./PRINCIPLES.md"><strong>Design Principles</strong></a> ·
  <a href="./tokens.json"><strong>W3C Tokens</strong></a>
</p>

**crunchy-plum** is a zero-dependency design language where **precision-porcelain structural discipline** (Teenage Engineering build quality) meets joyful **Areaware and restrained Memphis-pop** craft: flat matte color blocks, crisp `2.5px` ink-cut borders, hard zero-blur slab shadows, and tactile studio-rubber spring motion. Memphis belongs on the things you touch. Swiss calm belongs on the things you read.

Five rules govern every pixel across web apps, terminals, slide decks, diagrams, native apps, and print:

- **Press loud. Read quiet. Scan hairline.** Primary actions and focal containers take thick ink borders and hard offset slab shadows. Reading cards take quiet strokes with zero shadow. Dense tables and metadata take hairlines with zero shadow.
- **Fills take plum ink. Text takes its own token.** Every pastel splits into `--<accent>-fill` (always paired with `#261d38` ink and an ink contour) and `--<accent>-text` (adaptive WCAG AA ink in both dark and light themes at 4.62:1 minimum).
- **Shadows are solid slab edges, never fog.** Hard zero-blur offsets in `--line-c` always fall down and to the right, belong strictly to the Loud tier, and collapse into their socket on press (`110ms`).
- **No border, no fill.** Flat matte pastel blocks never float naked without an ink edge, and surfaces stay completely free of speckle, gloss, chrome, or frosted glass.
- **The form may be odd. The fit is always perfect.** Silhouettes, corner cuts, stickers, and accents may go asymmetric. Stroke weight, gap tolerances, alignment, contrast, and shadow direction never do.

## Surface and Line Contrast Ladder

Deep plum-ink (`#1e1830`) and cool lavender paper (`#eae2f5`) anchor a high-contrast surface ladder designed for crisp figure-ground separation between canvas, chrome, interactive cards, and recessed code blocks.

| Role | Token | Dark Theme | Light Theme | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Canvas | `--bg` | `#1e1830` | `#eae2f5` | Primary page, app, or slide canvas |
| Chrome | `--bg-2` | `#2a2240` | `#e2d8f0` | Topbars, drawers, sheets, quiet containers |
| Card | `--card` | `#362c52` | `#fcf9ff` | Interactive controls, Loud cards, inputs |
| Code recess | `--code-bg` | `#1d182b` | `#f4effa` | Fenced code blocks, diffs, `.instrument-panel` |
| Primary ink | `--ink` | `#f4ecda` | `#261d38` | Headlines, body prose, primary icons |
| Secondary ink | `--ink-2` | `#b9afcb` | `#5d5373` | Captions, metadata, timestamps, muted labels |
| On-accent ink | `--on-accent` | `#261d38` | `#261d38` | Text, icons, and dots on every pastel fill |
| Primary action | `--cobalt` | `#6f86ff` | `#3a52e6` | Primary CTA fill and `3px` keyboard focus ring |
| On-primary ink | `--contrast-fg` | `#261d38` | `#ffffff` | Foreground ink on `--cobalt` |
| Loud border | `--line-c` | `#ece4cd` | `#261d38` | Tier 1 ink-cut contour and hard slab shadow |
| Quiet border | `--line-muted` | `#8375a8` | `#766894` | Tier 2 static reading containers and code blocks |
| Hairline | `--line-subtle` | `#554878` | `#bfb2d8` | Tier 3 table grids, dense rows, thin scrollbars |

## Two-Token WCAG AA Pastel Contrast System

Soft pastels glow on dark plum yet fail legibility on light paper. **crunchy-plum** eliminates contrast drift permanently by splitting every accent into two explicit tokens verified by `npm run check`:

1. **`--<accent>-fill`**: theme-invariant flat matte pastel fill for buttons, badges, flags, banners, and marks. Always paired with `--on-accent` (`#261d38`) ink and a crisp border (**6.79:1 to 11.16:1** in both themes).
2. **`--<accent>-text`**: adaptive foreground ink for colored headings, links, icons, and inline code sitting directly on `--bg`, `--bg-2`, or `--card` (**5.45:1 to 11.94:1** dark, **4.62:1 to 7.03:1** light).

| Accent | `--<accent>-fill` | Dark `--<accent>-text` | Light `--<accent>-text` | Semantic Role |
| :--- | :--- | :--- | :--- | :--- |
| **mint** | `#9fd6c0` | `#9fd6c0` | `#1a6b60` | Success, ready, approved, done |
| **butter** | `#f2d58c` | `#f2d58c` | `#7a5a00` | Warning, pending, caution, your turn |
| **coral** | `#f2a28c` | `#f2a28c` | `#a8361c` | Error, danger, deny, risk |
| **peri** | `#93a6ee` | `#93a6ee` | `#2c4cc4` | Info, running, live, architecture |
| **violet** | `#b8a1e0` | `#b8a1e0` | `#6941a8` | Starting, input requested, staging |
| **sakura** | `#efb0c7` | `#efb0c7` | `#9d2758` | Inline code, editorial highlights, stopped |

## Three-Tier Border Restraint and Asymmetry

A tactile language breaks down when every nested box shouts at full stroke weight. All strokes scale from a single base unit `S` (`2.5px` on web, `4px` on 1080p slides, `2.5pt`/`2.5dp` on native mobile, `1pt` in print):

| Tier | Stroke | Color | Shadow | Use For |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1: Loud** | `2.5px` (`1.0S`) | `--line-c` | `3px 3px 0` rest, `4.5px` hover, `1px` press, `5px` floating sheet | Primary buttons, icon buttons, toggles, hero cards, banners, drawers, sheets, instrument panels |
| **Tier 2: Quiet** | `1.5px` (`0.6S`) | `--line-muted` | None, ever | Reading cards, collapsible disclosures, fenced code blocks (`2px` stroke), side panels |
| **Tier 3: Hairline** | `1px` (`0.4S`) | `--line-subtle` | None, ever | Table grids, list dividers, inline code chips, section rules, card footers |

Key restraint invariants:

- **Nesting**: never nest a Loud container inside another Loud container unless the child is an actionable button or input.
- **Secondary pills and keycaps**: `.pill-secondary`, `[data-tone="neutral"]`, and `.kbd` use `1.5px solid var(--line-c)` with zero shadow so small labels read crisp without visual mud.
- **Inputs and search fields**: `.text-input`, `.textarea`, `.select`, and `.search-field` keep a Loud `2.5px solid var(--line-c)` border with `box-shadow: none` and show keyboard focus exclusively via the outer `3px solid var(--cobalt)` ring (`outline-offset: 2px`), stepping up to `16px` font-size on mobile and coarse pointers to prevent browser auto-zoom.
- **Three asymmetry levels**: **Level 1 Signature** (`14px 22px 14px 8px` signature cut on Loud containers) ships in core CSS. **Level 2 Accent** (tilt, sticker, squiggle rule, corner sweeps, highlight, ticket, geometric markers, at most one per view) and **Level 3 Provocation** (stacked tile, bleed shape, at most one per editorial or landing page) live in opt-in `css/motifs.css`. Full rules live in [PRINCIPLES.md](./PRINCIPLES.md#4-form-and-asymmetry).

## Surface and Motion

<p align="center">
  <a href="https://jwbron.github.io/crunchy-plum/preview/#motion"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/motion-dark.svg"><source media="(prefers-color-scheme: light)" srcset="./assets/motion-light.svg"><img src="./assets/motion-dark.svg" alt="Animated motion specimen: restrained Loud tile hover lift and socket press, viscous pill arrival, unified tab strip with glaze tab entry, and cushioned spring landing" width="960"></picture></a>
</p>

Surfaces stay flat matte porcelain at rest and reveal tactile weight only through motion. Physics sit between dense studio rubber and thick ceramic glaze: crisp and restrained on hover and click, unhurried on arrival, and viscous only in transit or at scroll limits.

- **Hover and click**: restrained, crisp, and mechanical (`--duration-press: 110ms`, `--duration-hover: 220ms`, `--duration-color: 300ms` graceful color fade-back). Loud tiles lift `(-1.5px, -1.5px)` out of their socket on pointer hover and seat `(2px, 2px)` on press as the slab shadow collapses to `1px`.
- **Arrivals, drawers, and sheets**: damped and weighty (`--duration-enter: 320ms`, `--duration-sheet: 320ms`) using `--ease-arrive` and `--ease-spring`, plus smooth `220ms` `.drawer[data-closing="true"]` exit slides so overlays settle and depart with real physical mass.
- **Movement and limits**: volume-preserving give belongs strictly to transit and boundaries, driving FLIP tab reorders (`--ease-squish`, `--duration-squish: 340ms`), tab entry (`cp-tab-pop`), floating pills (`.enter-squish`), and cushioned landings (`.is-spring-landing`, `--duration-land: 380ms`).
- **Working wave and reduced motion**: `.working-shape` trios anchor at `50% 85%` for a cohesive rolling `@keyframes working-wave` (`1.84s`, staggered `0s` / `0.2s` / `0.4s`), pause cleanly with `.is-paused`, and switch automatically to a non-moving stepped opacity cadence under `prefers-reduced-motion: reduce`.

## Reusable Primitives

All core primitives live inside `@layer cp.components`, `@layer cp.syntax`, and `@layer cp.motion` with zero runtime dependencies and strict CSP compatibility (zero inline styles required).

### Actions and Toy-Hardware Controls

| Primitive | Highlights |
| :--- | :--- |
| `.btn`, `.icon-btn` | Tier 1 Loud buttons (`44px` minimum hit target) with semantic fills (`.btn-primary`, `.btn-approve`, `.btn-deny`, `.btn-warn`, `.btn-peri`, `.btn-violet`, `.btn-sakura`) and socket-press physics. |
| `.icon-btn-close` | Editorial dismiss `×` button: rests on `--card` with `--ink`, washes to soft sakura-blush on hover (`--on-accent` ink), and punches to solid `--coral-fill` on press. |
| `.theme-toggle` | Circular Loud day/night morph button housing `.half-disc` (`180deg` flip between themes, `22deg` hover tease) with directional hover and press washes: warm `--butter-fill` in dark mode (to day) and cool `--violet-fill` in light mode (to night). |
| `.tri-hamburger` | Three-bar toy-hardware menu icon colored with the adaptive coral / butter / peri triad (`--tri-c1`, `--tri-c2`, `--tri-c3`). Bars spring outward on hover and swap (top lifts, middle expands, bottom drops, never pinching) while cycling color phases via `data-color-phase="0" \| "1" \| "2"` and `.is-swapping`. |
| `.tri-dots` | Compact three-dot overflow trigger sharing the adaptive triad tokens, with `[data-on-accent="true"]` exact `1px` ink rings on saturated fills and staggered `440ms` vertical swap hops on activation. |

### Indicators and Telemetry

| Primitive | Highlights |
| :--- | :--- |
| `.corner-flag` | Tactile corner index-tab badge anchored at top-right (`2px solid var(--line-c)`, pill radius, `1.5px` slab shadow, mono bold label). Semantic tones via `data-flag-tone` (`error`, `input`, `turn`, `pin`, `queue`, `done`, `live`, `running`) or `data-tone` (`error`, `violet`, `warning`, `success`, `info`). |
| `.ctx-pie`, `.ctx-pie-sm` | Pure-CSS 20-step circular conic-gradient dial (`20px` default, `16px` compact) with zero inline styles. Set `data-step="0"` through `data-step="20"` (`0%` to `100%` in 18-degree increments) for a smooth pastel ramp from mint through butter and peach to coral, plus `[data-surface="accent"]` for high contrast on pastel buttons. |
| `.badge`, `.pill`, `.pill-secondary`, `.kbd` | Bordered pastel status pills with optional `data-live="true"` breathing dot, crisp `1.5px --line-c` neutral pills, and mono keycaps. |
| `.working-indicator` | Animated three-shape mark trio (coral circle, butter diamond, peri triangle) built via `crunchy-plum/marks` pure `createElementNS` helpers. |

### Containers, Overlays, and Scroll

| Primitive | Highlights |
| :--- | :--- |
| `.card-loud`, `.card-quiet`, `.card-hairline` | Three-tier card family. `.card-loud` applies the Level 1 signature cut (`14px 22px 14px 8px`) and slab shadow. |
| `.instrument-panel` | Theme-following Loud frame locking its interior canvas to `#1d182b` so multi-pastel charts, graphs, and diagrams hold **7.33:1 to 12.05:1** contrast in both dark and light modes. |
| `.drawer`, `.scrim`, `.sheet`, `.lightbox` | Slide-over `.drawer` with coordinated `data-closing="true"` exit (`220ms`) and `.scrim[data-closing="true"]` fade, alongside `.sheet` and `.lightbox` modal dialogs. |
| `.tab-strip` | Unified tab strip with Quiet idle pills, Loud active tab, butter waiting attention state, live `.tab-dot` status pulses, and two-step armed close pill. |
| `.scroll-thin`, `.scroll-fade` | `.scroll-thin` enables standard `scrollbar-width: thin` with `--line-subtle` and sleek `6px` translucent `--line-muted` WebKit pill thumbs for vertical panels and transcripts. `.scroll-fade` hides bare scrollbars behind `data-fade-left` / `data-fade-right` edge masks for horizontal strips. |

### Editorial Prose and Code

| Primitive | Highlights |
| :--- | :--- |
| `.prose` | Clean editorial markdown column with AA-verified headings, links, blockquotes, and inline code chips. |
| `.md-code` | Quiet fenced code container with `overflow: hidden` clipping and matched inner top-corner radii on `.md-code-bar` so headers never bleed past rounded corners. Pairs `.md-code-lang` with a tactile `.md-copy` button (`data-copied="true" \| "error"`). |
| `.tok-*`, `.code`, `.ln-*` | AA-verified `kanagawa-vivid` syntax highlighting, composited diff backgrounds, and Hairline `.md-table-wrap` tables. |

## Quick Start and Vendoring

### 1. Drop-In Web or Single-File Vendoring (`dist/bundle.css`)

`dist/bundle.css` concatenates all five core layers (`tokens + base + components + syntax + motion`) into one deterministic stylesheet with zero build tools and zero runtime dependencies. Reference it from `node_modules` or copy `dist/bundle.css` directly into your app as a vendored stylesheet (for example `vendor/crunchy-plum.css`) and layer your app overrides on top:

```html
<link rel="stylesheet" href="./vendor/crunchy-plum.css">
<!-- Optional: Level 2 and Level 3 asymmetry motifs (opt-in, excluded from dist/bundle.css) -->
<link rel="stylesheet" href="./node_modules/crunchy-plum/css/motifs.css">
```

Load `Unbounded`, `Schibsted Grotesk`, and `Monaspace Neon` (or let the built-in system fallbacks take over):

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700&family=Unbounded:wght@500;700;800&display=swap">
```

#### No Flash on Load (and Strict CSP)

To prevent a theme flash before CSS paints, load a synchronous pre-paint script in `<head>` using the same `storageKey` as `bindThemeToggle`. For strict `script-src 'self'` CSP, emit a same-origin file via `getPrePaintSnippet`:

```bash
node -e 'import("crunchy-plum/theme").then(m => console.log(m.getPrePaintSnippet("app.theme")))' > public/prepaint.js
```

```html
<meta name="theme-color" content="#1e1830">
<script src="./prepaint.js"></script>
```

```js
import { bindThemeToggle } from "crunchy-plum/theme";

bindThemeToggle({
	storageKey: "app.theme",
	toggleEl: document.getElementById("theme-toggle"),
});
```

### 2. Tailwind v4 and React

Declare cascade layer order before importing Tailwind so `cp.*` layers sit cleanly beneath Tailwind `utilities`:

```css
@layer theme, base, cp.tokens, cp.base, cp.components, cp.syntax, cp.motion, cp.motifs, components, utilities;

@import "tailwindcss";
@import "crunchy-plum/tokens.css";
@import "crunchy-plum/tailwind.css";
@import "crunchy-plum/syntax.css";
@import "crunchy-plum/motion.css";
/* Optional: core UI primitives (.btn, .card-loud, .drawer, .ctx-pie, .corner-flag) */
@import "crunchy-plum/components.css";
/* Optional: Level 2 and Level 3 asymmetry motifs (@layer cp.motifs) */
@import "crunchy-plum/motifs.css";
```

### 3. Beyond the Web (Slides, Diagrams, Print, Native, Terminal)

Every color, border ratio, font stack, and 16-color ANSI palette lives in W3C-formatted [tokens.json](./tokens.json), with cross-medium specifications in [PRINCIPLES.md](./PRINCIPLES.md):

- **Slides and charts**: base stroke `S = 4px` at 1920x1080 (Loud `4px` + `5px` shadow, Quiet `2.5px`, Hairline `1.5px`), `Unbounded` 64px titles, `Schibsted Grotesk` 28px body, and ink-outlined pastel bars.
- **Diagrams**: drop-in dark and light Mermaid configurations in [themes/mermaid.json](./themes/mermaid.json).
- **Terminals**: ready-to-use Ghostty themes in [themes/ghostty-dark](./themes/ghostty-dark) and [themes/ghostty-light](./themes/ghostty-light), backed by `color.ansi.{dark,light}` in `tokens.json`.
- **Print and native apps**: `S = 1pt` on uncoated lavender paper for print, `S = 2.5pt`/`2.5dp` with duplicate offset shapes and light haptics on iOS and Android.

## Package Exports

All core CSS ships in explicit `@layer cp.tokens, cp.base, cp.components, cp.syntax, cp.motion` cascade layers so unlayered app CSS overrides cleanly without specificity battles. Opt-in `crunchy-plum/motifs.css` stays out of `dist/bundle.css` and declares `@layer cp.motifs` after `cp.motion`.

| Export | File | Purpose |
| :--- | :--- | :--- |
| `crunchy-plum/tokens.json` | `tokens.json` | Canonical W3C Design Tokens (surfaces, inks, pastels, syntax, 16-slot ANSI, motion) |
| `crunchy-plum/tokens.css` | `css/tokens.css` | Dark/light custom properties, two-token pastels, three border tiers, triad tokens |
| `crunchy-plum/base.css` | `css/base.css` | Reset, surface defaults, focus ring, `.scroll-thin`, text and border helpers |
| `crunchy-plum/components.css` | `css/components.css` | Topbars, buttons, `.icon-btn-close`, `.theme-toggle`, `.tri-hamburger`, `.tri-dots`, `.corner-flag`, `.ctx-pie`, cards, `.instrument-panel`, `.tab-strip`, `.scroll-fade`, inputs, banners, toasts, `.drawer`, `.sheet`, marks |
| `crunchy-plum/syntax.css` | `css/syntax.css` | `.prose`, clipped `.md-code`, `kanagawa-vivid` syntax, composited diffs, Hairline tables |
| `crunchy-plum/motion.css` | `css/motion.css` | Socket hover/press physics, drawer exit, outward hamburger spring, dot swap, viscous tab/pill transit, `working-wave`, reduced-motion cadence |
| `crunchy-plum/motifs.css` | `css/motifs.css` | Opt-in Level 2 Accent and Level 3 Provocation motifs (`@layer cp.motifs`, excluded from `bundle.css`) |
| `crunchy-plum/tailwind.css` | `css/tailwind.css` | Tailwind v4 `@theme inline` tokens and `border-loud` / `border-quiet` / `border-hairline` utilities |
| `crunchy-plum/bundle.css` | `dist/bundle.css` | Single-file core bundle (`tokens + base + components + syntax + motion`) ideal for drop-in use or vendoring |
| `crunchy-plum/theme` | `js/theme.js` | Zero-dep theme controller and HTML-safe pre-paint snippet helper |
| `crunchy-plum/marks` | `js/marks.js` | Pure DOM `createElementNS` builders for inline, working, and hero marks |
| `crunchy-plum/assets/*` | `assets/*` | Outlined vector `hero-dark.svg`, `hero-light.svg`, `motion-dark.svg`, `motion-light.svg`, `specimen-preview.svg`, `mark-icon.svg`, `mark-inline.svg`, `squiggle.svg` |
| `crunchy-plum/themes/*` | `themes/*` | Drop-in `ghostty-dark`, `ghostty-light`, and `mermaid.json` themes |

## Development and Verification

Requires Node.js 20 or newer with zero external packages to install.

```bash
npm run build   # Deterministically composes css/* into dist/bundle.css
npm run check   # Verifies tokens, scope-aware CSS, WCAG AA contrast, syntax/diffs, CSP/HTML sinks, docs hygiene, and bundle freshness
```

Both the Portfolio and Component Specimen run straight from the repository with zero build step. Serve the root folder (`npx serve .`) and open `/portfolio/` or `/preview/` over HTTP for full theme toggling and interactive demos.

## Portfolio and Component Specimen

<p align="center">
  <a href="https://jwbron.github.io/crunchy-plum/preview/"><img src="./assets/specimen-preview.svg" alt="crunchy-plum dark plum and light lavender component specimen" width="960"></a>
</p>

Twelve plates, one language, built for a fictional deploy tool called Dispatch. Each plate documents the asymmetry budget it spends, and the entire catalogue spends one Level 3 provocation. Screenshots adapt automatically to your GitHub theme. [Open the live catalogue.](https://jwbron.github.io/crunchy-plum/portfolio/)

### 01 · Landing page · Level 2 Accent

<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-01"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-01-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-01-light.png"><img src="./docs/portfolio/plate-01-dark.png" alt="Dispatch landing page: big Unbounded headline, a cobalt primary button beside a flat matte secondary button, and a release card with one coral sticker"></picture></a>

Big type does the talking. One coral sticker on the release card is the single accent, keeping copy and controls on calm square-set ground.

### 02 · Deploys dashboard · Level 1 Signature

<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-02"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-02-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-02-light.png"><img src="./docs/portfolio/plate-02-dark.png" alt="Dispatch deploys dashboard: status badges, an instrument panel bar chart with a Daily counts disclosure, Quiet stat cards and a hairline table"></picture></a>

The dashboard stays strictly at Level 1: one Loud instrument panel, flat matte controls, Quiet stat cards, and a Hairline table.

### 03 · Essay and 04 · Title slide

<p>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-03"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-03-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-03-light.png"><img src="./docs/portfolio/plate-03-dark.png" alt="Essay The case for boring deploys: a plain reading column with one sweep-corner pull quote" width="49%"></picture></a>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-04"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-04-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-04-light.png"><img src="./docs/portfolio/plate-04-dark.png" alt="16:9 title slide Deploys in 40 seconds, with one focal Loud card reading 38.4 s and the triad bottom-left" width="49%"></picture></a>
</p>

Swiss calm for the reading column with one sweep-corner pull quote (Level 2). The title slide carries one focal Loud card and generous air (Level 1).

### 05 · Mobile release and 06 · Poster

<p>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-05"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-05-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-05-light.png"><img src="./docs/portfolio/plate-05-dark.png" alt="Dispatch mobile release screen in a phone frame with a matte banner and a promote button" width="49%"></picture></a>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-06"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-06-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-06-light.png"><img src="./docs/portfolio/plate-06-dark.png" alt="Poster Boring Ops: a coral circle bleeds off the top-right corner and the title runs into it on paper plates" width="49%"></picture></a>
</p>

The handset uses a Loud signature-cut frame set square on the mat (Level 1). The poster spends the catalogue's only Level 3 provocation: a coral bleed circle cropped by the frame with `.bleed-label` plates preserving full contrast.

### 07 · Terminal and 08 · Stationery

<p>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-07"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-07-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-07-light.png"><img src="./docs/portfolio/plate-07-dark.png" alt="Ghostty terminal window running dispatch deploy, using all 16 crunchy-plum ANSI slots" width="49%"></picture></a>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-08"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-08-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-08-light.png"><img src="./docs/portfolio/plate-08-dark.png" alt="Business card with the signature cut beside a perforated ticket for the Boring Ops meetup" width="49%"></picture></a>
</p>

Every terminal swatch maps directly to `tokens.json` `color.ansi` (Level 1). The business card is a Level 1 tile beside a perforated Level 2 meetup ticket.

### Deadpan series, plates 09 to 12

A playful frame around dead-serious operational numbers. Every plate spends one kid-coded element while the data stays strictly Level 1.

<p>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-09"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-09-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-09-light.png"><img src="./docs/portfolio/plate-09-dark.png" alt="Plan Facts label for the Dispatch Team plan in the Nutrition Facts format, with a tilted new plan sticker" width="49%"></picture></a>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-10"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-10-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-10-light.png"><img src="./docs/portfolio/plate-10-dark.png" alt="Incident postmortem for deploy failures in eu-west-2 with second-precise UTC timestamps and chunky geometric timeline markers" width="49%"></picture></a>
</p>

**09 Plan facts.** Exact plan quotas in a Nutrition Facts layout with one tilted sticker. **10 Incident postmortem.** Second-precise UTC timestamps, durations, rates, and owners with chunky geometric timeline markers.

<p>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-11"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-11-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-11-light.png"><img src="./docs/portfolio/plate-11-dark.png" alt="On-call sticker chart: a month of days with gold stars for zero-incident days above an exact error budget readout" width="49%"></picture></a>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-12"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-12-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-12-light.png"><img src="./docs/portfolio/plate-12-dark.png" alt="Cloud spend dashboard: spend by service to the cent with the month-to-date total set in toy blocks" width="49%"></picture></a>
</p>

**11 On-call sticker chart.** An SLO error budget rendered as a reward chart with exact text readouts. **12 Cloud spend.** Budget versus actual to the cent with a visible data table and a month-to-date total set in toy blocks.

## License

MIT. See [LICENSE](./LICENSE).
