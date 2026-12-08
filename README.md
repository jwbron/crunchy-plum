<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg">
    <img src="./assets/hero-dark.svg" alt="crunchy-plum: Press loud. Read quiet. Scan hairline." width="960">
  </picture>
</p>

# crunchy-plum

> Crunchy borders belong on things you press. Quiet borders belong on things you read.

**crunchy-plum** is an imaginary ideal of scientific porcelain: laser-cut tiles with a perfect fit, finished in matte speckled glazes, inked at the cut with crisp 2.5px borders, and standing on a hard slab-edge shadow. Its lineage is restrained Memphis with a light, modernized nod to 1990s Nickelodeon. Memphis on the things you touch, Swiss calm on the things you read. It is built from five rules:

- **Press loud. Read quiet. Scan hairline.** Primary actions and focal cards get thick ink borders and hard offset shadows. Reading cards get muted strokes with zero shadow. Dense tables get hairlines and zero shadow.
- **Fills take plum ink. Text takes its own token.** Every pastel splits into `--<accent>-fill` (always under `#261d38` plum ink) and `--<accent>-text` (adaptive ink, WCAG AA in both themes at 4.85:1 minimum).
- **Shadows are slab edges, never fog.** The hard zero-blur offset in `--line-c` is the side wall of a cut porcelain tile seen from one fixed angle, so it never blurs and always falls down and to the right. It belongs strictly to the Loud tier and collapses on press as the tile seats into its socket (`--duration-press`, 110ms). Quiet and Hairline stay completely shadow-free.
- **No border, no fill.** A pastel fill never floats naked without an ink contour.
- **The form may be odd. The fit is always perfect.** Composition, silhouette, corner cuts, placement, and rotation may go asymmetric. Stroke weight, gap tolerances, alignment within a component, contrast, and shadow direction never do.

<p align="center">
  <img src="./assets/specimen-preview.svg" alt="crunchy-plum dark plum and light lavender component specimen" width="960">
</p>

## Material and Motion

### Precision porcelain, soft touch (fast to click, soft to arrive)

**Precision porcelain, soft touch.** Laser-cut porcelain tiles in a **matte speckled glaze**, like speckled stoneware (never glossy, never chrome, never frosted glass, never toy plastic). Filled controls and status banners carry the glaze because they are the surfaces you touch. Quiet and Hairline surfaces stay flat like unglazed bisque. Each Loud tile sits in a socket cut to its exact size, and pressing it seats the tile with a short, weighted travel and the cushioned give of a perfect tolerance fit. Motion mirrors **crunchy-plum**'s **soft and squishy meets harsh and sharp** polarity through a two-speed grammar:

- **Mechanical interactions (press, toggle, dismiss)**: **firm and tactile** (`--duration-press: 110ms`) with weighted travel as the tile seats and its slab edge collapses, rather than a harsh teleport.
- **Content arrivals, slides, hover lifts, and sheets**: **soft, squishy, and unhurried** (`220 ms` hover lifts via `--duration-hover`, `320 ms` arrivals via `--duration-enter` and `--duration-sheet`) using a gentle overshoot curve `--ease-arrive: cubic-bezier(0.22, 1.25, 0.36, 1)` alongside `--ease-spring`, so prompts glide up and cards settle without feeling harsh or frantic.
- **Idle and working choreography**: calm breathing rhythm (`2.4–3.6 s` wave) that halts all spatial movement under `prefers-reduced-motion: reduce` while keeping a non-moving opacity cadence on `.working-indicator`.

### Asymmetry levels

Asymmetry comes in three levels with fixed budgets:

- **Level 1 Signature** (core CSS, always on): the signature cut (`14px 28px 14px 4px`) on Loud containers and the speckled glaze on filled controls and banners, AA-verified by `npm run check`.
- **Level 2 Accent** (`css/motifs.css`, at most one per view): tilt, sticker, squiggle rule, corner sweeps, highlight, and the other motifs.
- **Level 3 Provocation** (`css/motifs.css`, at most one per page, landing and editorial surfaces only): the stacked tile and the bleed shape.

The full rules, including where each level is banned, live in [PRINCIPLES.md](./PRINCIPLES.md#4-form-and-asymmetry).

Zero runtime dependencies. Verified WCAG AA contrast across every pastel fill, adaptive text ink, syntax token, and composited diff line in both dark plum and light lavender themes.

To explore the interactive specimen locally (live dark/light toggle, modal drawer and dialog sheet, contrast matrix, and animated marks), clone the repo and open `preview/index.html` in a browser or serve the folder with `npx serve .` and visit `/preview/`.

## Portfolio

`portfolio/index.html` is a catalogue of plates that shows the language applied: a landing page, an app dashboard, an essay, a slide, a mobile screen, a poster, a terminal, and stationery. Each plate is labeled with its asymmetry level. Open it the same way as the preview: clone the repo and open `portfolio/index.html` in a browser, or serve the folder with `npx serve .` and visit `/portfolio/`.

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
| `crunchy-plum/components.css` | `css/components.css` | Topbar recipes (`.topbar`, `.nav-link`, `.brand`, `.search-field`), buttons, secondary pills, cards, `.instrument-panel`, inputs, banners, toasts, modal drawer/sheet, marks |
| `crunchy-plum/syntax.css` | `css/syntax.css` | `.prose` markdown, shadow-free fenced code, `kanagawa-vivid` syntax, diffs |
| `crunchy-plum/motion.css` | `css/motion.css` | Two-speed "fast to click, soft to arrive" physics, mark hops, reduced-motion cadence |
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
