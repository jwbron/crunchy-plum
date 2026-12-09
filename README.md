<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg">
    <img src="./assets/hero-dark.svg" alt="crunchy-plum: Press loud. Read quiet. Scan hairline." width="960">
  </picture>
</p>

# crunchy-plum

> Crunchy borders belong on things you press. Quiet borders belong on things you read.

**crunchy-plum** is a design language of matte pastel surfaces, crisp 2.5px ink edges, and hard zero-blur shadows. Its lineage is restrained Memphis with a light, modernized nod to 1990s Nickelodeon: Memphis on the things you touch, Swiss calm on the things you read. (The design rationale imagines precision porcelain, see [PRINCIPLES.md](./PRINCIPLES.md).) It is built from five rules:

- **Press loud. Read quiet. Scan hairline.** Primary actions and focal cards get thick ink borders and hard offset shadows. Reading cards get muted strokes with zero shadow. Dense tables get hairlines and zero shadow.
- **Fills take plum ink. Text takes its own token.** Every pastel splits into `--<accent>-fill` (always under `#261d38` plum ink) and `--<accent>-text` (adaptive ink, WCAG AA in both themes at 4.85:1 minimum).
- **Shadows are solid edges, never fog.** The hard zero-blur offset in `--line-c` always falls down and to the right. It belongs strictly to the Loud tier and collapses on press (`--duration-press`, 110ms). Quiet and Hairline stay completely shadow-free.
- **No border, no fill.** A pastel fill never floats naked without an ink contour.
- **The form may be odd. The fit is always perfect.** Composition, silhouette, corner cuts, placement, and rotation may go asymmetric. Stroke weight, gap tolerances, alignment within a component, contrast, and shadow direction never do.

## Portfolio

<p align="center"><a href="https://jwbron.github.io/crunchy-plum/portfolio/"><strong>Open the live catalogue of works</strong></a> · <a href="https://jwbron.github.io/crunchy-plum/preview/">Component specimen</a></p>

Twelve plates, one language, all for a fictional deploy tool called Dispatch. Each plate is labeled with the asymmetry it spends, and the whole catalogue spends exactly one Level 3 provocation. Screenshots follow your GitHub theme. The live catalogue has a dark and light toggle.

### 01 · Landing page · Level 2 Accent

<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-01"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-01-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-01-light.png"><img src="./docs/portfolio/plate-01-dark.png" alt="Dispatch landing page: big Unbounded headline, a cobalt primary button beside a speckled secondary button, and a release card with one coral sticker"></picture></a>

Big type does the talking. A single coral sticker on the release card is the one accent. Copy and controls stay on calm, square-set ground.

### 02 · Deploys dashboard · Level 1 Signature

<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-02"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-02-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-02-light.png"><img src="./docs/portfolio/plate-02-dark.png" alt="Dispatch deploys dashboard: status badges, an instrument panel bar chart with a Daily counts disclosure, Quiet stat cards and a hairline table"></picture></a>

The app spends nothing beyond Level 1. One Loud instrument panel, speckled controls, Quiet stat cards, and a hairline table.

### 03 · Essay and 04 · Title slide

<p>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-03"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-03-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-03-light.png"><img src="./docs/portfolio/plate-03-dark.png" alt="Essay The case for boring deploys: a plain reading column with one sweep-corner pull quote" width="49%"></picture></a>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-04"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-04-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-04-light.png"><img src="./docs/portfolio/plate-04-dark.png" alt="16:9 title slide Deploys in 40 seconds, with one focal Loud card reading 38.4 s and the triad bottom-left" width="49%"></picture></a>
</p>

Swiss calm for the reading column, with the sweep-corner pull quote as its one accent (Level 2). The slide carries one focal Loud card and a lot of air (Level 1).

### 05 · Mobile release and 06 · Poster

<p>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-05"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-05-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-05-light.png"><img src="./docs/portfolio/plate-05-dark.png" alt="Dispatch mobile release screen in a phone frame with a speckled banner and a promote button" width="49%"></picture></a>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-06"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-06-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-06-light.png"><img src="./docs/portfolio/plate-06-dark.png" alt="Poster Boring Ops: a coral circle bleeds off the top-right corner and the title runs into it on paper plates" width="49%"></picture></a>
</p>

The handset is a Loud frame with the signature cut, set square on the mat (Level 1). The poster is the catalogue's only Level 3: a coral circle bleeds off the corner and the title runs into it, each word on a paper plate so the type keeps full contrast.

### 07 · Terminal and 08 · Stationery

<p>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-07"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-07-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-07-light.png"><img src="./docs/portfolio/plate-07-dark.png" alt="Ghostty terminal window running dispatch deploy, using all 16 crunchy-plum ANSI slots" width="49%"></picture></a>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-08"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-08-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-08-light.png"><img src="./docs/portfolio/plate-08-dark.png" alt="Business card with the signature cut beside a perforated ticket for the Boring Ops meetup" width="49%"></picture></a>
</p>

Every terminal swatch and colored word is a slot from `tokens.json` `color.ansi` (Level 1). The business card is a Level 1 tile, and the meetup ticket is its one accent (Level 2).

### Deadpan series, plates 09 to 12

A playful, almost child-friendly frame around dead-serious content. Every number is exact and is the most precise thing on its plate. Each plate gets exactly one kid-coded element, and everything else stays Level 1.

<p>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-09"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-09-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-09-light.png"><img src="./docs/portfolio/plate-09-dark.png" alt="Plan Facts label for the Dispatch Team plan in the Nutrition Facts format, with a tilted new plan sticker" width="49%"></picture></a>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-10"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-10-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-10-light.png"><img src="./docs/portfolio/plate-10-dark.png" alt="Incident postmortem for deploy failures in eu-west-2 with second-precise UTC timestamps and chunky geometric timeline markers" width="49%"></picture></a>
</p>

**09 Plan facts.** The real label structure with a % Daily Value column of exact plan quotas. One tilted sticker. **10 Incident postmortem.** Timestamps to the second, durations, rates, and owners. Chunky geometric markers on the timeline.

<p>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-11"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-11-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-11-light.png"><img src="./docs/portfolio/plate-11-dark.png" alt="On-call sticker chart: a month of days with gold stars for zero-incident days above an exact error budget readout" width="49%"></picture></a>
<a href="https://jwbron.github.io/crunchy-plum/portfolio/#plate-12"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/portfolio/plate-12-dark.png"><source media="(prefers-color-scheme: light)" srcset="./docs/portfolio/plate-12-light.png"><img src="./docs/portfolio/plate-12-dark.png" alt="Cloud spend dashboard: spend by service to the cent with the month-to-date total set in toy blocks" width="49%"></picture></a>
</p>

**11 On-call sticker chart.** An SLO error budget as a reward chart, with every figure also in text. Gold stars. **12 Cloud spend.** Budget against actual to the cent with a visible data table. The month-to-date total in toy blocks.

### Component specimen

<p align="center">
  <a href="https://jwbron.github.io/crunchy-plum/preview/"><img src="./assets/specimen-preview.svg" alt="crunchy-plum dark plum and light lavender component specimen" width="960"></a>
</p>

Both pages run from the repo with zero build. Clone it and serve the folder (`npx serve .`), then visit `/portfolio/` or `/preview/`. Serve over http for interactivity. Opened straight from disk the layout and pre-painted theme still render, but browsers block the ES module, so the theme toggle stays hidden.

## Surface and Motion

<p align="center">
  <a href="https://jwbron.github.io/crunchy-plum/preview/#motion"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/motion-dark.svg"><source media="(prefers-color-scheme: light)" srcset="./assets/motion-light.svg"><img src="./assets/motion-dark.svg" alt="Animated motion specimen: restrained Loud tile hover lift and socket press, viscous pill arrival, unified tab strip with glaze tab entry and horizontal scroll-edge cushion, and cushioned spring landing" width="960"></picture></a>
</p>

**Top-left:** Loud tile restrained hover lift and `110ms` weighted socket press (`ease-out`, no scale squash). **Top-right:** `.enter-squish` viscous pill arrival. **Bottom-left:** `.tab-strip` with live `.tab-dot`, glaze tab entry (`cp-tab-pop`), horizontal scroll-edge cushion (`data-scroll-bounce`), butter waiting pulse, and crisp static armed close pill. **Bottom-right:** `.is-spring-landing` (`380ms`) cushioned scroll settle. All animations halt automatically under `prefers-reduced-motion: reduce`. [Try them live in the specimen.](https://jwbron.github.io/crunchy-plum/preview/#motion)

### Restrained on hover and click, viscous in movement and scroll

Surfaces are matte (never glossy, chrome, or frosted glass). Filled controls and status banners carry a faint speckled glaze because they are the surfaces you touch. Quiet and Hairline surfaces stay flat. Motion sits somewhere between dense studio rubber, thick ink or paint, and a potter working with gloop glazes: weighty, cohesive, viscous, and damped rather than whippy plastic springs or twitchy overshoot:

- **Hover and click interactions (press, toggle, dismiss)**: **restrained, crisp, and tactile** (`--duration-press: 110ms`, `--duration-hover: 220ms`) with clean `ease-out` and `ease` timing as Loud tiles lift slightly and seat into their socket. Hover and click never use `scale()` squash-and-stretch or armed-close pops (`cp-arm-pop` is removed).
- **Content arrivals, slides, and sheets**: **unhurried and damped** (`320 ms` arrivals via `--duration-enter` and `--duration-sheet`) pairing `--ease-arrive: cubic-bezier(0.22, 1.25, 0.36, 1)` with `--ease-spring`, so prompts glide up and sheets settle with real mass.
- **Viscous movement and scroll (strictly in transit)**: volume-preserving deformation belongs exclusively to movement and scroll: FLIP tab reordering, tab entry (`cp-tab-pop`), horizontal scroll-edge cushions (`tab-scroll-cushion-left` and `tab-scroll-cushion-right` on `data-scroll-bounce`, paired with `.scroll-fade` edge masks), floating pills (`.enter-squish`), and cushioned landings (`.is-spring-landing`, `--duration-land: 380ms`), driven by `--ease-squish: cubic-bezier(0.28, 1.32, 0.42, 1)` and `--duration-squish: 340ms`.
- **Idle and working choreography**: `.working-shape` elements anchor at `transform-origin: 50% 85%` so they pool outward on takeoff and landing like thick glaze via a single cohesive `@keyframes working-wave` (`1.84s linear`, staggered `0s` / `0.2s` / `0.4s`), honoring `.is-paused` and falling back to a calm non-moving stepped opacity cadence (`cp-working-reduced-step`) under `prefers-reduced-motion: reduce`.

### Asymmetry levels

Asymmetry comes in three levels with fixed budgets:

- **Level 1 Signature** (core CSS, always on): the signature cut (`14px 22px 14px 8px`) on Loud containers and the speckled texture on filled controls and banners, AA-verified by `npm run check`.
- **Level 2 Accent** (`css/motifs.css`, at most one per view): tilt, sticker, squiggle rule, corner sweeps, highlight, and the other motifs.
- **Level 3 Provocation** (`css/motifs.css`, at most one per page, landing and editorial surfaces only): the stacked tile and the bleed shape.

The full rules, including where each level is banned, live in [PRINCIPLES.md](./PRINCIPLES.md#4-form-and-asymmetry).

Zero runtime dependencies. Verified WCAG AA contrast across every pastel fill, adaptive text ink, syntax token, and composited diff line in both dark plum and light lavender themes.

## Quick Start

### 1. Drop-In Web (Zero Build)

```html
<link rel="stylesheet" href="./node_modules/crunchy-plum/dist/bundle.css">
<!-- Optional: Level 2 and Level 3 asymmetry motifs (opt-in, excluded from bundle.css) -->
<link rel="stylesheet" href="./node_modules/crunchy-plum/css/motifs.css">
<button type="button" class="btn btn-primary">Deploy</button>
<button type="button" class="btn btn-approve">Approve</button>
```

Load `Unbounded`, `Schibsted Grotesk`, and `Monaspace Neon` (or let the system fallbacks take over):

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700&family=Unbounded:wght@500;700;800&display=swap">
```

#### No Flash on Load (and Strict CSP)

To prevent a theme flash before stylesheets paint, load a small synchronous script in `<head>` ahead of CSS using the same `storageKey` as `bindThemeToggle`, then bind your toggle button via `crunchy-plum/theme`. If you enforce a strict Content Security Policy (`script-src 'self'`), generate that same-origin file with `getPrePaintSnippet("app.theme")` (matching the `storageKey` below, whereas `preview/prepaint.js` uses `"crunchy-plum.preview.theme"` for the specimen) and allow `https://fonts.googleapis.com` in `style-src` plus `https://fonts.gstatic.com` in `font-src`, or self-host the font files for pure `'self'`.

```bash
node -e 'import("crunchy-plum/theme").then(m => console.log(m.getPrePaintSnippet("app.theme")))' > public/prepaint.js
```

```html
<meta name="theme-color" content="#251e37">
<script src="./prepaint.js"></script>
```

```js
import { bindThemeToggle } from "crunchy-plum/theme";

bindThemeToggle({
	storageKey: "app.theme",
	toggleEl: document.getElementById("theme-toggle"),
});
```

For SSR templates that render an inline `<script>` in `<head>`, call `getPrePaintSnippet("app.theme")` from `crunchy-plum/theme`. It escapes `<`, `U+2028`, and `U+2029` automatically, catches storage errors separately from `prefers-color-scheme`, and syncs `<meta name="theme-color">`.

### 2. Tailwind v4 and React

Declare the cascade layer order before importing Tailwind so `cp.*` layers sit beneath Tailwind `utilities`. That way utility classes like `bg-mint-fill` override `.btn` cleanly.

```css
@layer theme, base, cp.tokens, cp.base, cp.components, cp.syntax, cp.motion, cp.motifs, components, utilities;

@import "tailwindcss";
@import "crunchy-plum/tokens.css";
@import "crunchy-plum/tailwind.css";
@import "crunchy-plum/syntax.css";
@import "crunchy-plum/motion.css";
/* Optional: include raw .btn, .badge, .card, .sheet, .drawer classes */
@import "crunchy-plum/components.css";
/* Optional: Level 2 and Level 3 asymmetry motifs (@layer cp.motifs) */
@import "crunchy-plum/motifs.css";
```

Tailwind exposes explicit `*-fill` and `*-text` color utilities (never ambiguous bare pastel names) plus `border-loud`, `border-quiet`, `border-hairline`, and `shadow-loud`:

```tsx
export function ReleaseCard() {
	return (
		<section className="rounded-loud border-loud bg-card p-5 shadow-loud">
			<h2 className="font-display text-lg font-bold text-ink">Release Gate</h2>
			<p className="mt-1 text-sm text-peri-text">All contrast checks passed in both themes.</p>
			<div className="mt-4 flex gap-3">
				<button className="rounded-loud-sm border-loud bg-mint-fill px-4 py-2 font-bold text-on-accent shadow-loud">
					Approve
				</button>
				<button className="rounded-loud-sm border-loud bg-coral-fill px-4 py-2 font-bold text-on-accent shadow-loud">
					Deny
				</button>
			</div>
		</section>
	);
}
```

### 3. Beyond the Web (Slides, Diagrams, Print, Native, Terminal)

Every color, border ratio, font stack, and 16-color ANSI palette lives in W3C-formatted [tokens.json](./tokens.json), and the full cross-medium rules live in [PRINCIPLES.md](./PRINCIPLES.md):

- **Slides and charts**: base stroke `S = 4px` at 1920x1080 (Loud `4px` + `5px` shadow, Quiet `2.5px`, Hairline `1.5px`), `Unbounded` 64px titles, `Schibsted Grotesk` 28px body, and pastel chart bars outlined in ink.
- **Diagrams**: drop-in dark and light Mermaid variables in [themes/mermaid.json](./themes/mermaid.json).
- **Terminals**: ready-to-use Ghostty themes in [themes/ghostty-dark](./themes/ghostty-dark) and [themes/ghostty-light](./themes/ghostty-light), backed by `color.ansi.{dark,light}` in `tokens.json`.
- **Print and native apps**: `S = 1pt` on uncoated lavender paper for print, `S = 2.5pt`/`2.5dp` with duplicate offset shapes and light haptics on iOS and Android.

## Package Exports

All core CSS ships inside explicit `@layer cp.tokens, cp.base, cp.components, cp.syntax, cp.motion` cascade layers so your own unlayered rules override cleanly without specificity fights. The optional `crunchy-plum/motifs.css` stylesheet stays out of `dist/bundle.css` to keep the core bundle lean and declares `@layer cp.motifs` immediately after `cp.motion`.

| Export | File | Purpose |
| :--- | :--- | :--- |
| `crunchy-plum/tokens.json` | `tokens.json` | Canonical W3C Design Tokens (surfaces, inks, pastels, syntax, 16-slot ANSI) |
| `crunchy-plum/tokens.css` | `css/tokens.css` | Dark/light custom properties, two-token pastels, three border tiers |
| `crunchy-plum/base.css` | `css/base.css` | Reset, surface defaults, focus ring, text and border helpers |
| `crunchy-plum/components.css` | `css/components.css` | Topbar recipes (`.topbar`, `.nav-link`, `.brand`, `.search-field`), buttons, secondary pills, cards, `.instrument-panel`, `.tab-strip`, `.scroll-fade`, inputs, banners, toasts, modal drawer/sheet, marks |
| `crunchy-plum/syntax.css` | `css/syntax.css` | `.prose` markdown, shadow-free fenced code, `kanagawa-vivid` syntax, diffs |
| `crunchy-plum/motion.css` | `css/motion.css` | Restrained hover/click, viscous movement and scroll physics (`--ease-squish`, `.enter-squish`, `.is-spring-landing`, `.tab-strip` FLIP/scroll-cushion, `working-wave`), mark hops, reduced-motion cadence |
| `crunchy-plum/motifs.css` | `css/motifs.css` | Opt-in Level 2 Accent and Level 3 Provocation motifs (`@layer cp.motifs`, excluded from `bundle.css`) |
| `crunchy-plum/tailwind.css` | `css/tailwind.css` | Tailwind v4 `@theme inline` tokens and `border-loud`/`quiet`/`hairline` utilities |
| `crunchy-plum/bundle.css` | `dist/bundle.css` | Single-file core bundle (`tokens + base + components + syntax + motion`, excludes opt-in `motifs.css`) |
| `crunchy-plum/theme` | `js/theme.js` | Zero-dep theme controller and HTML-safe pre-paint snippet helper |
| `crunchy-plum/marks` | `js/marks.js` | Pure DOM `createElementNS` builders for inline, working, and hero marks |
| `crunchy-plum/assets/*` | `assets/*` | Outlined vector `hero-dark.svg`, `hero-light.svg`, `specimen-preview.svg`, `mark-icon.svg`, `mark-inline.svg` |
| `crunchy-plum/themes/*` | `themes/*` | Drop-in `ghostty-dark`, `ghostty-light`, and `mermaid.json` themes |

## Development and Verification

Requires Node.js 20 or newer with zero external packages to install.

```bash
npm run build   # Concatenates css/* into dist/bundle.css
npm run check   # Verifies tokens, scope-aware CSS, WCAG AA contrast, syntax/diffs, pre-paint escaping, and bundle freshness
```

## License

MIT. See [LICENSE](./LICENSE).
