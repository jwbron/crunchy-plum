# crunchy-plum Design Language Principles

Crunchy borders belong on things you press. Quiet borders belong on things you read.

**crunchy-plum** is an imaginary ideal of scientific porcelain: laser-cut tiles with a perfect fit, finished in matte speckled glazes, arranged with restrained Memphis asymmetry. One language covers web apps, slide decks, architecture diagrams, charts, printed artifacts, native mobile apps, and developer terminals.

---

## 1. Core Ethos

### The Material: Precision Porcelain

Every surface is a tile cut from an imaginary scientific porcelain. The tiles are laser-cut, so every edge is exact and every tile fits its neighbor and its socket with no gap and no slop. Fills are finished in artisan **matte** glazes with a subtle speckle, like a speckled stoneware glaze. The material is never glossy, never chrome, never frosted glass, and never toy plastic.

- **The ink is the cut.** Crisp `2.5px` ink borders (`--line-c`) trace the laser cut around every Loud tile.
- **The shadow is the slab edge.** The hard zero-blur offset (`3px 3px 0 var(--line-c)`) is not a drop shadow. It is the visible side wall of a cut porcelain slab, its thickness, seen from one fixed angle. That is why it never blurs, always points down and to the right, and collapses on press: the tile seats into its socket.
- **Glazed surfaces are the ones you touch.** Filled controls and status banners carry the speckled glaze (`--glaze`). Quiet and Hairline surfaces stay flat, like unglazed bisque.

### Lineage: Restrained Memphis

The lineage is Memphis, held back. Ettore Sottsass, who founded Memphis, worked in ceramics his whole career, so the porcelain and the postmodern forms share a root. On top of that sits a light, modernized nod to 1990s Nickelodeon irreverence: pastel tiles, a squiggle rule, a sticker that overhangs its card. Postmodern asymmetry is there to wake the viewer up. It can be borderline, but it is never off-putting.

**Thesis: Memphis on the things you touch, Swiss calm on the things you read.** The three border tiers (Loud, Quiet, Hairline, see section 3) are the restraint mechanism. Loud tiles get the signature cut and the slab edge, and filled controls get the glaze. Quiet and Hairline surfaces stay flat and aligned so long reading never fights the decoration.

### The Core Rule

**The form may be odd. The fit is always perfect.**

- **May be asymmetric**: composition, silhouette, corner cuts, placement, and rotation.
- **Never asymmetric**: stroke weight, gap tolerances, alignment within a component, contrast, and shadow direction.

Section 4 sets the three asymmetry levels and how often each may appear.

### Soft and Squishy Meets Harsh and Sharp

The name still carries the polarity.

- **Soft and squishy**: warm plum-ink (`#251e37`) and lavender (`#f1ecf7`) surfaces, powdery pastel glazes, generous pill curves, felt-tip highlights, and spring motion that settles with a cushioned give.
- **Harsh and sharp**: crisp `2.5px` high-contrast ink borders (`--line-c`), zero-blur slab-edge shadows (`3px 3px 0`), firm press travel, and tighter `8px` corners set against wider `22px` curves.
- **Joyful precision**: the three-shape mark (circle, diamond, triangle) and spring-physics lift and press transitions give every control an unmistakable physical click without disturbing calm reading ergonomics.

### Surface and Ink Ladder

| Role | Token | Dark Value | Light Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Canvas | `--bg` | `#251e37` | `#f1ecf7` | Primary page or slide background |
| Chrome | `--bg-2` | `#2d2542` | `#e6def2` | Top bars, drawers, sheets, quiet containers |
| Card | `--card` | `#322a4b` | `#fcf9ff` | Interactive controls, loud cards, inputs |
| Code recess | `--code-bg` | `#1d182b` | `#f4effa` | Fenced code blocks, logs, and diff gutters |
| Primary ink | `--ink` | `#ece4cd` | `#261d38` | Headlines, body prose, primary icons |
| Secondary ink | `--ink-2` | `#b9afcb` | `#5d5373` | Captions, metadata, timestamps, muted labels |
| On-accent ink | `--on-accent` | `#261d38` | `#261d38` | Text and dots sitting on any pastel `--<accent>-fill` |
| Primary action | `--cobalt` | `#6f86ff` | `#3a52e6` | Primary CTA fill and `3px` keyboard focus ring |
| On-primary ink | `--contrast-fg` | `#261d38` | `#ffffff` | Foreground ink on `--cobalt` (4.96:1 dark, 5.95:1 light) |

---

## 2. Two-Token WCAG AA Pastel Contrast System

Pastels glow on dark plum surfaces, yet raw pastels fail WCAG AA text contrast on light paper. **crunchy-plum** solves this permanently by splitting every accent into two explicit tokens:

1. **`--<accent>-fill`**: the theme-invariant soft pastel used as a filled background (badges, pills, status buttons, banners, geometric marks). It is **always** paired with `#261d38` (`--on-accent`) ink and a crisp border so it holds **6.79:1 to 11.16:1** in both themes.
2. **`--<accent>-text`**: the foreground text color used for colored labels, links, inline highlights, and icons sitting directly on `--bg`, `--bg-2`, or `--card`. In dark mode it reuses the luminous pastel (**5.69:1 to 11.12:1**). In light mode it shifts to a deeply saturated ink tuned for **4.85:1 to 7.03:1** across every light surface.

Never set raw `--<accent>-fill` as foreground text on a light surface, and never set white text on a pastel fill.

### Semantic Color Map

Every component (buttons, badges, banners, toasts, and slide callouts) obeys one shared semantic mapping:

| Accent | Semantic Role | Examples |
| :--- | :--- | :--- |
| **mint** | Success, ready, approved | `.btn-approve`, `.btn-success`, `data-tone="success"`, ready status |
| **butter** | Warning, pending, caution | `.btn-warn`, `data-tone="warning"`, pending callouts |
| **coral** | Error, danger, deny, risk | `.btn-deny`, `.btn-danger`, `data-tone="error"`, risk callouts |
| **peri** | Info, running, architecture | `data-tone="info"`, active processes, system diagrams |
| **violet** | Starting, staging, secondary accent | Starting badges, secondary flows |
| **sakura** | Decorative highlight, stopped, neutral accent | Editorial highlights, stopped state |

### Verified Accent Matrix (WCAG 2.1 AA >= 4.5:1)

| Accent | `--<accent>-fill` | Fill vs `#261d38` | Dark `--<accent>-text` | Dark Contrast (`bg` / `bg-2` / `card`) | Light `--<accent>-text` | Light Contrast (`bg` / `bg-2` / `card`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **coral** | `#f2a28c` | 7.85:1 | `#f2a28c` | 7.82 / 7.09 / 6.58 | `#a8361c` | 5.63 / 5.02 / 6.27 |
| **butter** | `#f2d58c` | 11.16:1 | `#f2d58c` | 11.12 / 10.08 / 9.35 | `#7a5a00` | 5.50 / 4.89 / 6.12 |
| **mint** | `#9fd6c0` | 9.77:1 | `#9fd6c0` | 9.74 / 8.84 / 8.20 | `#1a6b60` | 5.45 / 4.85 / 6.07 |
| **sakura** | `#efb0c7` | 8.90:1 | `#efb0c7` | 8.87 / 8.05 / 7.46 | `#9d2758` | 6.31 / 5.62 / 7.03 |
| **peri** | `#93a6ee` | 6.79:1 | `#93a6ee` | 6.77 / 6.14 / 5.69 | `#2c4cc4` | 6.15 / 5.48 / 6.85 |
| **violet** | `#b8a1e0` | 7.00:1 | `#b8a1e0` | 6.98 / 6.33 / 5.87 | `#6941a8` | 6.19 / 5.51 / 6.89 |

Run `npm run check` at any time to recompute and enforce every contrast ratio in `tokens.json` and `css/tokens.css`.

---

## 3. Three-Tier Border Restraint

A loud language breaks down when every nested box screams at maximum stroke weight. The three tiers are the restraint mechanism: Loud tiles take the Memphis energy, Quiet and Hairline surfaces keep the Swiss calm. **crunchy-plum** scales all three border tiers from one base stroke `S` so web, slides, native apps, and print stay visually identical.

### Ratio Definition (Base Stroke `S`)

| Tier | Stroke | Color | Shadow | Use For |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1: Loud** | `1.0S` | `--line-c` | `1.2S` rest, `1.8S` hover, `0.4S` press, `2.0S` floating sheet, `2.0S 0 0` edge drawer | Primary buttons, icon buttons, theme toggle, hero cards, modal dialogs, banners, instrument panels |
| **Tier 2: Quiet** | `0.6S` | `--line-muted` | None, ever | Reading cards, collapsible disclosures, fenced code blocks, side panels |
| **Tier 3: Hairline** | `0.4S` | `--line-subtle` | None, ever | Table gridlines, dense list separators, inline code chips, section rules, card footers |

### Base Stroke `S` by Medium

| Medium | Base `S` | Loud (`1.0S` + `1.2S` rest / `2.0S` float) | Quiet (`0.6S`) | Hairline (`0.4S`) |
| :--- | :--- | :--- | :--- | :--- |
| **Web (CSS)** | `2.5px` | `2.5px` + `3px 3px 0` (hover `4.5px`, press `1px`, sheet `5px 5px 0`, edge drawer `5px 0 0`) | `1.5px` (`2px` stroke on fenced code, zero shadow) | `1px` |
| **Slides (1920x1080)** | `4px` | `4px` + `5px 5px 0` (`8px` focal float) | `2.5px` | `1.5px` |
| **Native iOS / Android** | `2.5pt` / `2.5dp` | `2.5pt/dp` + `3pt/dp` duplicate offset shape | `1.5pt/dp` | `1pt/dp` |
| **Print (300 DPI)** | `1pt` | `1pt` + `1.2pt` hard offset | `0.6pt` | `0.4pt` |

**Nesting rule**: never nest a Tier 1 Loud container inside another Tier 1 Loud container unless the inner element is an actionable button or input. Quiet containers sit comfortably inside Loud containers, and Hairline dividers live inside Quiet containers.

### Loud Budget, Secondary Pills, and Input Focus

- **Loud budget**: hard offset shadows belong strictly to Tier 1 Loud elements (primary focal cards, topbar actions, primary buttons, banners, instrument panels, and floating overlays). Keep Quiet and Hairline elements completely shadow-free, and never attach muted offset shadows to metadata strips, directory rows, secondary nav links, fenced code blocks, keycaps, or small tags so Loud shadows stay crisp and never look muddy.
- **Secondary and directory pills**: style neutral tags, directory chips, and keycaps with `1.5px solid var(--line-c)` and zero shadow (`.pill-secondary`, `[data-tone="neutral"]`, `.kbd`). That keeps small labels crisp in ink without muddy muted shadows or washed-out 1px subtle borders.
- **Text inputs and search fields**: `.text-input`, `.textarea`, `.select`, and `.search-field` take a Loud `2.5px solid var(--line-c)` border with `box-shadow: none`, keep `border-color: var(--line-c)` on `:focus` and `:focus-visible`, and rely solely on the outer `3px solid var(--cobalt)` focus ring (`outline-offset: 2px`). Never add an offset shadow to a text input or swap its border color to `--cobalt`: `outline-offset` wraps the border box rather than the offset shadow (making focus outlines look lopsided on the bottom and right), and swapping border color creates a double-ring clash.

---

## 4. Form and Asymmetry

**The form may be odd. The fit is always perfect.** Asymmetry comes in three levels. Each level is louder than the one before, has a tighter budget, and is allowed in fewer places.

| Level | Budget | Ships in | Allowed on | Never on |
| :--- | :--- | :--- | :--- | :--- |
| **Level 1: Signature** | Always on | Core (`css/tokens.css`, `css/components.css`, `dist/bundle.css`) | Loud containers, filled controls, status banners | Quiet and Hairline surfaces, reading prose |
| **Level 2: Accent** | At most one per view | `css/motifs.css` (opt-in) | One focal badge, card, figure, divider, pullout, or announcement | Form fields, table rows, navigation rails, logs, dense app chrome |
| **Level 3: Provocation** | At most one per page | `css/motifs.css` (opt-in) | Landing pages and editorial surfaces (heroes, essays, posters, slides) | App chrome, forms, tables, body copy |

### Level 1: Signature (core, always on)

- **Signature cut**: Loud containers (`.card-loud`, `.sheet`, `.lightbox`, `.instrument-panel`) use `border-radius: var(--shape-signature, var(--radius) var(--radius-cut) var(--radius) var(--radius-crisp))`. With the default tokens that is `14px 22px 14px 8px`: a wider top-right corner and a tighter bottom-left corner. The difference is meant to be felt more than seen. The value resolves on each element, so a scoped `--radius` override still applies. Set `--shape-signature` on an element to replace the whole shape. Never set `--shape-signature` on `:root`, because it would freeze `--radius` before scoped overrides can apply (`npm run check` fails if it is).
- **Speckled glaze**: filled controls and status banners carry `--glaze`. That covers every `.btn` variant except `.btn-primary`, plus `.icon-btn`, `.theme-toggle`, and `.banner`. The glaze is three coprime dot grids (`7px 7px`, `11px 13px`, `17px 19px`) painted in `--glaze-speck`, plum ink `#261d38` at 6%. The Level 2 sticker and the Level 3 stacked tile reuse the same glaze.
- **Cobalt stays unglazed**: `.btn-primary` keeps a flat cobalt fill. Its dark-theme label contrast is 4.96:1, which leaves no headroom for speckle.

### Glaze Contrast Guarantee

Glaze is texture, never information, and it never sits under reading prose. The worst case is three specks stacked on one pixel: `1 - 0.94^3`, about 16.9% plum ink. `npm run check` composites both the single 6% speck and the 16.9% stack over every pastel fill against `--on-accent` ink, and over `--card` against `--ink`, in both themes, and fails anything under 4.5:1.

| Accent | Worst stacked glaze vs `--on-accent` |
| :--- | :--- |
| **coral** | 5.81:1 |
| **butter** | 8.09:1 |
| **mint** | 7.18:1 |
| **sakura** | 6.57:1 |
| **peri** | 5.14:1 (worst case) |
| **violet** | 5.30:1 |

Under `prefers-contrast: more`, `--glaze` resolves to `none` and every glazed surface falls back to its flat fill.

### Level 2: Accent (`css/motifs.css`, at most one per view)

One accent per view, on a focal element. The new accents are:

- **Tilt** (`.tilt`): a static `-2.5deg` rotation on one badge, card, or figure. `data-tilt="right"` turns it `2.5deg`, `data-tilt="slight"` turns it `-1.25deg`. Rotation is static, not motion, so it holds under reduced motion. Never tilt form fields or table rows.
- **Sticker** (`.sticker` inside `.has-sticker`): a glazed Loud pastel seal that overhangs the top-right edge of its parent at `6deg`. `data-tone` picks the pastel (butter by default), `data-side="left"` moves it to the top-left at `-6deg`. Decorative or a short label only.
- **Squiggle rule** (`.squiggle`): a laser-cut wave divider masked from the same-origin `assets/squiggle.svg`, so it survives `img-src 'self'`. Without mask support, and in forced colors, it falls back to a plain `2.5px` rule. `data-tone` takes `coral`, `peri`, `mint`, or `muted`, and `data-length="short"` cuts it to `96px`. Decorative: use it on `<hr>` or with `aria-hidden="true"`.

The existing motifs (corner sweeps, highlight, geometric list markers, stripe edge, polka dots, and ticket) also count as Level 2 accents. Section 8 lists them all.

### Level 3: Provocation (`css/motifs.css`, at most one per page)

Landing and editorial surfaces only. Never in app chrome, forms, tables, or body copy.

- **Stacked tile** (`.stack-tile` wrapper): seats a second glazed pastel tile behind its child card. The tile pivots on the card's bottom-left corner, so it slips out to the right and down only, never left or up. The wrapper reserves `16px` (`12px` under `600px`) so the slip never causes horizontal scrolling. The tilt is `2deg` (`1.25deg` under `600px`). `data-tone` picks the pastel (peri by default), and `data-tilt="left"` mirrors it. The tile edge is inked and casts no shadow, so there is still only one shadow direction.
- **Bleed** (`.bleed` container): an oversized inked circle (coral by default) cropped by its container edge. It is painted as a gradient on a decoration layer that clips itself, so the container never needs `overflow: hidden` and child Loud shadows and focus outlines stay intact. `data-shape="half"` drops it to a half disc on the bottom edge, and `data-tone` picks the pastel.
- **Bleed label** (`.bleed-label`): any text that overlaps a bleed shape **must** sit in `.bleed-label`, an opaque `--bg` plate with `--ink` type, so it holds AA over the shape.

Both Level 3 decorations are hidden under `prefers-contrast: more`.

### Never Asymmetric

Whatever the level, these stay exact:

- **Stroke weight**: every tier keeps its exact stroke (section 3), on tilted, stickered, and stacked elements alike.
- **Gap tolerances**: spacing between tiles, and between a tile and its socket, stays on the spacing tokens.
- **Alignment within a component**: labels, icons, and actions inside one component line up. Only the component itself may tilt or overhang.
- **Contrast**: every text pairing holds WCAG AA in both themes, whatever the shape behind it.
- **Shadow direction**: every slab edge falls down and to the right. Decorative layers cast no shadow of their own.

---

## 5. Geometric Mark Rules

The signature **crunchy-plum** mark is the three-shape mark (the triad): three equal-weight shapes in a horizontal row, always ordered left to right:

1. **Coral circle** (`#f2a28c`)
2. **Butter diamond** (`#f2d58c`, a square rotated 45 degrees)
3. **Periwinkle triangle** (`#93a6ee`, upright isosceles)

### Canonical Coordinates and Proportions

| Variant | ViewBox | Stroke | Shadow Offset | Coordinates |
| :--- | :--- | :--- | :--- | :--- |
| **App icon** (`assets/mark-icon.svg`) | `0 0 512 512` | `12px` `#ece4cd`, `stroke-linejoin="round"` | `translate(9 9)` fill `#ece4cd` | Circle `cx=118 cy=256 r=50`, diamond `rect x=217 y=211 90x90 rotate(45 262 256)`, triangle `M338 302 L386 210 L434 302 Z` |
| **Inline lockup** (`assets/mark-inline.svg`) | `0 0 64 24` | `2px` `var(--line-c)` | None (sits beside display type) | Circle `cx=10 cy=12 r=7`, diamond `32,3.5 40.5,12 32,20.5 23.5,12`, triangle `M47 18.5 L54 5.5 L61 18.5 Z` |
| **Working trio** (`js/marks.js`) | `0 0 64 28` | `2px` `var(--line-c)` | None (leaves vertical headroom for hops) | Circle `cx=10 cy=17 r=6`, diamond `32,10 39,17 32,24 25,17`, triangle `54,11 60.5,23 47.5,23` |
| **Hero stage** (`js/marks.js`) | `0 0 184 88` | `3px` `var(--line-c)` | `translate(5 5)` fill `var(--line-c)` | Circle `cx=36 cy=50 r=18`, diamond `92,28 114,50 92,72 70,50`, triangle `148,31 167,67 129,67` |

### Clearspace and Theme Usage

- **Clearspace**: maintain at least `0.5x` the circle diameter around all four sides of the triad before placing text, borders, or viewport edges.
- **Dark and light adaptation**: shape fills remain the three canonical pastels in both themes. Only the outer stroke and hard shadow switch with `--line-c` (`#ece4cd` on dark plum, `#261d38` on light lavender).
- **Do not**: recolor the shapes out of order, apply blur shadows, remove the ink stroke, or compress the horizontal aspect ratio.

---

## 6. Typography, Syntax, and Motion

### Type Stack

- **Display (`--font-display`)**: `Unbounded` (weights 500, 700, 800) with `-0.02em` tracking. Used for brand lockups, hero titles, section headings, and display numerals. Keep display strings concise so wide geometric letterforms breathe.
- **Body (`--font-body`)**: `Schibsted Grotesk` (weights 400, 500, 600, 700) at `16px` base size and `1.5` to `1.65` line height for editorial prose and UI labels.
- **Monospace (`--font-mono`)**: `Monaspace Neon` with `MonaspiceNe Nerd Font Mono` and `ui-monospace` fallbacks, enabling OpenType features `"calt" 1, "liga" 1, "cv11" 1` across code blocks, diffs, inline code, keycaps, and mono pills.

### Two Palettes: Pastels vs `kanagawa-vivid` Syntax

Pastels are for glazed fills you can touch. The `kanagawa-vivid` syntax inks are for type on the code recess.

Code blocks use an AA-verified `kanagawa-vivid` palette on `#1d182b` in dark mode (`comment #918f87` at 5.32:1, `keyword #957fb8`, `function #7e9cd8`, `string #98bb6c`, `number #d27e99`, `type #7aa89f`, `operator #9cabca`, `property #7fb4ca`) and AA-tuned print inks on `#f4effa` in light mode (`comment #6e6a7a`, `keyword #6f42c1`, `function #2c58b8`, `string #2a6b31`, `number #b03060`, `type #1d7569`, `operator #56607d`, `property #1f6282`).

### Motion and Material Feel: Hard Surface, Soft Touch

**Hard surface, soft touch.** Surfaces stay flat matte porcelain tiles finished in a **matte speckled glaze**, like speckled stoneware, with no glossy sheen, no chrome, no frosted glass, and no textural gloop additions. The hard offset shadow is the **slab edge**: the tile's own side wall, seen from one fixed angle, so it never blurs and always falls down and to the right. Each Loud tile sits in a socket cut to its exact size. Pressing it seats the tile with a short, tangible travel that stops firmly. Viscous, funky give is reserved strictly for hitting limits (scroll edges) or moving elements (entry, FLIP reorder), where motion feels weighted and damped rather than whippy or twitchy.

- **Hover and click interactions (press, toggle, dismiss)**: **crisp, tangible, and restrained** (`--duration-press: 110ms`, `--duration-hover: 220ms`) driven by clean `ease-out` and `ease` curves. Under `@media (prefers-reduced-motion: no-preference)`, Loud controls rise slightly out of their socket on `@media (hover: hover)` (`(-1.5px, -1.5px)`, showing a `4.5px 4.5px 0 var(--line-c)` slab edge) and travel smoothly down `(2px, 2px)` on press as the slab edge collapses to `1px 1px 0 var(--line-c)`. Hover and click **never** use `scale()` squash-and-stretch deformation or armed-close pops.
- **Content arrivals, slides, and sheets**: **unhurried and damped** (`320 ms` via `--duration-enter` and `--duration-sheet`). Entrances and floating sheets pair `--ease-arrive: cubic-bezier(0.22, 1.25, 0.36, 1)` with `--ease-spring: cubic-bezier(0.34, 1.35, 0.64, 1)` so drawers, sheets, and cards glide in with real mass and settle cleanly without feeling frantic.
- **Viscous give (strictly on hitting limits or moving elements)**: bouncy, volume-preserving deformation belongs **strictly to hitting limits (scroll edges) or moving elements (entry, FLIP reorder)**, never on hover, click, or idle surfaces. Tiles stay flat matte porcelain at rest and yield only when in transit or pulling against a boundary: FLIP tab reordering (`--ease-squish: cubic-bezier(0.28, 1.32, 0.42, 1)`, `--duration-squish: 340ms`), tab entry (`.tab-item[data-entering="true"]`, `@keyframes cp-tab-pop`), gradual non-uniform per-tab scroll-edge stretch (the 4 tabs nearest a hit boundary pull into a distance-attenuated, `+28ms` time-staggered stretch and relax over `540ms`), floating pill entry (`.enter-squish`, `@keyframes cp-pill-pop`), and cushioned scroll or panel landings (`.is-spring-landing`, `@keyframes cp-spring-land`, `--duration-land: 380ms`). Horizontal strips hide bare scrollbars behind `.scroll-fade` edge-fade masks (`data-fade-left`, `data-fade-right`).
- **Idle, status dots, and working choreography**: calm, weighty rhythm (`2.4–3.6 s` wave). The hero geometric mark hops once on load (`3.6s`, add `.is-looping` to loop) and live badge dots breathe gently across `2.4s` twice (`4.8s`, honoring the WCAG 2.2.2 5-second cap). Tab status dots use calm uniform radial pulses (single-axis `scale()` + subtle ring halo with `ease-in-out`, never side-to-side `scale(x, y)` wobble): `@keyframes cp-attention-squish` runs for two cycles (`4.8s <= 5s`) on waiting tabs, and `@keyframes cp-dot-live` pulses running (`2s`) and starting (`1.4s`) dots. Infinite loops are reserved for `.working-indicator` busy states and live `.tab-dot` indicators, both of which support `.is-paused`. Each `.working-shape` is anchored at `transform-origin: 50% 85%` so shapes pool outward on takeoff and landing, running a single cohesive `@keyframes working-wave` (`1.84s linear`, staggered `0s` / `0.2s` / `0.4s` with zero-slope per-keyframe easing).
- **Minimum touch target**: every interactive control honors `--hit: 44px` in both axes.
- **Reduced motion (`@media (prefers-reduced-motion: reduce)`)**: all spatial hops, hover lifts, press translations, half-disc hover rotations, viscous entry pops, scroll-edge stretches, spring landings, slides, sheets, and transitions halt completely. Only `.working-shape` keeps a calm, non-moving stepped opacity cadence (`cp-working-reduced-step`, `0.35` to `1.0` across `1.8s`, staggered by `0.6s` per shape).

---

## 7. Cross-Medium Guidance and Drop-In Themes

**crunchy-plum** ships concrete non-web artifacts alongside `tokens.json` so slides, diagrams, charts, print, native apps, and terminals stay locked to the same visual system.

### Slide Decks (1920x1080)

- Default to dark plum (`#251e37`) for dimly lit talks and switch to light lavender (`#f1ecf7`) for bright rooms or printed handouts.
- Use `S = 4px` from the ratio table: one focal Loud card per slide (`4px` `--line-c` stroke, `5px 5px 0` shadow), with supporting material in Quiet cards (`2.5px` `--line-muted`, no shadow) and Hairline dividers (`1.5px`).
- **Slide type scale**: `Unbounded` Bold at `64px` for slide titles (`36px` section subheads), `Schibsted Grotesk` at `28px` for body text (`20px` captions), `Monaspace Neon` at `22px` for code.
- **Title slide mark placement**: place the three-shape mark at the bottom-left with at least `0.5x` circle-diameter clearspace from both edges.

### Charts and Data Visualization

- Draw bars, slices, and area blocks with pastel fills and a crisp Loud ink outline (`--line-c`), never soft gradient fades or borderless flat bars.
- Use a fixed categorical series order across every deck and dashboard: **1. peri** (`#93a6ee`), **2. mint** (`#9fd6c0`), **3. butter** (`#f2d58c`), **4. coral** (`#f2a28c`), **5. violet** (`#b8a1e0`), **6. sakura** (`#efb0c7`).
- Gridlines and axis ticks use Hairline strokes (`--line-subtle`), zero-line rules use Quiet strokes (`--line-muted`), and data labels use `--ink` or `--<accent>-text`.

### Instrument Panels (`.instrument-panel`)

When a diagram, map, network graph, or multi-series chart needs all six pastels simultaneously as luminous strokes, nodes, or plotted paths, switching its interior canvas to light lavender paper washes out raw pastel strokes. Use `.instrument-panel` to lock the interior canvas to the deep plum recess (`#1d182b`) while its outer frame follows the active theme's Loud border (`--border-loud`) and hard offset shadow (`--shadow`).

- All six pastel strokes hold **7.33:1 to 12.05:1** directly against `#1d182b`, with `#ece4cd` primary labels at **13.59:1** and `#b9afcb` muted annotations at **8.26:1**.
- `.instrument-panel` scopes interior `--ink`, `--ink-2`, `--line-muted`, `--line-subtle`, and `--<accent>-text` to dark-canvas constants without overriding `--line-c`, so the outer border and shadow still switch seamlessly between dark plum and light lavender themes.

### Architecture Diagrams (Mermaid, Excalidraw, Draw.io, SVG)

- Set the diagram canvas to `#251e37` (dark) or `#f1ecf7` (light) with optional `16px` dot grids (`#3a3056` dark, `#d6cde6` light).
- Draw system boundaries with Tier 2 Quiet strokes (`0.6S`) and `14px` corner radius. Reserve Tier 1 Loud strokes (`1.0S` + `1.2S` hard shadow) for primary actors, gateways, or the active flow step.
- Drop-in dark and light Mermaid configurations ship in [themes/mermaid.json](./themes/mermaid.json). Paste the init block directly into any Markdown Mermaid fence:

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'background': '#251e37', 'primaryColor': '#322a4b', 'primaryTextColor': '#ece4cd', 'primaryBorderColor': '#ece4cd', 'secondaryColor': '#2d2542', 'secondaryBorderColor': '#6c618a', 'lineColor': '#6c618a', 'textColor': '#ece4cd', 'fontFamily': 'Schibsted Grotesk, system-ui, sans-serif'}}}%%
flowchart LR
  User([Caller]) --> Gate[Loud Gateway]
  Gate --> Store[(Quiet Store)]
```

### Print and Stationery (Posters, Zines, Stickers, Business Cards)

- Use uncoated warm off-white or lavender-tinted stock (`#fcf9ff` to `#f1ecf7`) with rich deep plum ink (`#261d38`, approximate CMYK `76, 86, 36, 48`) instead of flat 100% K black.
- Use `S = 1pt` from the ratio table (Loud `1pt` + `1.2pt` offset, Quiet `0.6pt`, Hairline `0.4pt`).
- Print accent text exclusively with the light-mode `--<accent>-text` ink set (`#a8361c`, `#7a5a00`, `#1a6b60`, `#9d2758`, `#2c4cc4`, `#6941a8`). Use pastel fills only as solid color blocks bordered in `#261d38`.

### Native iOS and Android

- Map `tokens.json` directly into SwiftUI `Color` assets or Jetpack Compose `ColorScheme` values with `S = 2.5pt` / `2.5dp`.
- Express Loud borders with `2.5pt` / `2.5dp` strokes and an explicit offset duplicate shape drawn behind the button (avoid platform Gaussian elevation shadows, which blur the edge).
- Pair the `110ms` press collapse (`--duration-press`) with light impact haptic feedback (`UIImpactFeedbackGenerator(.light)` or `HapticFeedbackConstants.KEYBOARD_TAP`) and honor `UIAccessibility.isReduceMotionEnabled` / `Settings.Global.ANIMATOR_DURATION_SCALE` by swapping spatial bounces for the stepped opacity pulse.

### CLI and Terminal Themes

- `tokens.json` defines all 16 ANSI slots for both dark and light modes under `color.ansi.dark` and `color.ansi.light`, every foreground slot verified at WCAG AA (>= 4.5:1) against `#251e37` (dark) and `#f1ecf7` (light).
- Ready-to-use Ghostty themes ship in [themes/ghostty-dark](./themes/ghostty-dark) and [themes/ghostty-light](./themes/ghostty-light).
- Pair with `Monaspace Neon` and `calt`, `liga`, `cv11` font features so terminal output, diffs, and web code blocks share one continuous visual vocabulary.

---

## 8. Optional Asymmetry Motifs (`css/motifs.css`)

**crunchy-plum** ships the Level 2 Accent and Level 3 Provocation layers (section 4) as an opt-in stylesheet, `css/motifs.css` (exported as `crunchy-plum/motifs.css` inside `@layer cp.motifs`). It stays out of `css/components.css` and `dist/bundle.css` so dense web apps, dashboards, and terminals remain lean, while essays, landing pages, release notes, and slide-like feature blocks can borrow accents without inventing ad-hoc styles.

### Restraint Rules

1. **Respect the budgets**: at most one Level 2 accent per view and at most one Level 3 provocation per page, and Level 3 only on landing and editorial surfaces. Keep dense app chrome, navigation rails, forms, logs, and data tables on the core Loud, Quiet, and Hairline primitives.
2. **One motif per surface**: never stack multiple structural motifs on the same container. Do not combine diagonal stripes, polka-dot fields, asymmetric sweeping corners, and ticket notches on one card.
3. **Preserve two-token contrast and calm motion**: every motif honors the exact same WCAG AA contrast floors (`>= 4.5:1` text, `>= 3.0:1` UI accents) and `prefers-reduced-motion` discipline as core components.

### Curated Motif Vocabulary

| Motif | Level | Classes | Craft and Contrast Guarantee |
| :--- | :--- | :--- | :--- |
| **Tilt** | 2 Accent | `.tilt` (optional `data-tilt="right"` or `data-tilt="slight"`) | Static `-2.5deg` rotation (`2.5deg` right, `-1.25deg` slight) on one badge, card, or figure. Not motion, so it holds under reduced motion. Never on form fields or table rows. |
| **Sticker** | 2 Accent | `.sticker` inside `.has-sticker` (optional `data-tone`, `data-side="left"`) | Glazed Loud pastel seal overhanging the parent's top-right corner at `6deg` (`-6deg` top-left with `data-side="left"`). `--on-accent` ink on every pastel fill, covered by the glaze contrast check. |
| **Squiggle rule** | 2 Accent | `.squiggle` (optional `data-tone="coral"`, `"peri"`, `"mint"`, `"muted"`, `data-length="short"`) | Laser-cut wave masked from same-origin `assets/squiggle.svg`. Falls back to a plain `2.5px` rule without mask support and in forced colors. Decorative only. |
| **Stacked tile** | 3 Provocation | `.stack-tile` wrapper (optional `data-tone`, `data-tilt="left"`) | Glazed pastel tile seated behind the child card, pivoted on its bottom-left corner so it slips right and down only. Reserves `16px`, tilts `2deg` (`1.25deg` under `600px`). Inked edge, no shadow. Hidden under `prefers-contrast: more`. |
| **Bleed** | 3 Provocation | `.bleed` container (optional `data-shape="half"`, `data-tone`), `.bleed-label` | Oversized inked circle painted as a self-clipped gradient layer, no overflow clipping. Text over the shape must sit in `.bleed-label` (opaque `--bg` plate, `--ink` type) to hold AA. Hidden under `prefers-contrast: more`. |
| **Asymmetric corners** | 2 Accent | `.corner-sweep-tr`, `.corner-sweep-tl`, `.corner-sweep-br`, `.corner-sweep-bl` | Mixes crisp `4px` (`--motif-crisp`) corners with one sweeping `32px` (`--motif-sweep`) corner on editorial or feature cards. |
| **Expressive links** | Not counted (link style, no asymmetry) | `.link-expressive` | Primary `--ink` copy with a permanent `2px` `--cobalt` underline (`>= 4.16:1` dark, `>= 4.56:1` light) that flips to `--coral-text` (`>= 5.02:1` in both themes) on hover and focus. Shifts downward on pointer hover only when `prefers-reduced-motion: no-preference`. |
| **Organic highlighter** | 2 Accent | `.highlight`, `.highlight[data-tone="mint"]` | Felt-tip `0.2em 0.6em 0.2em 0.6em` corners in `--butter-fill` (11.16:1) or `--mint-fill` (9.77:1) under `#261d38` (`--on-accent`) ink with `box-decoration-break: clone` for clean multi-line wrapping. |
| **Geometric list markers** | 2 Accent | `.list-geometric` with `role="list"` (optional `data-leaf="sakura"`) | Cycles four ink-outlined geometric shapes via `4n + 1..4`: coral circle, tilted butter square, mint arch, and peri (or sakura) leaf. Include `role="list"` on the `<ul>` so Safari preserves list semantics when `list-style: none` is set. |
| **Diagonal stripe edge** | 2 Accent | `.accent-stripe-edge` (optional `data-tone`) | Subtle `12px` left hatched print band separated by a hairline. Never sits behind body text. Toned bands use `--<accent>-text` on `--bg-2` (`>= 4.85:1` in both themes). |
| **Polka-dot patch** | 2 Accent | `.accent-dots` | Pure-CSS half-drop risograph dot grid in `--line-subtle` (`#42375f` dark, `#d6cde6` light) that preserves container `background-color`. Both `--ink` (8.51:1 dark, 10.44:1 light) and `--ink-2` (5.18:1 dark, 4.66:1 light) pass WCAG AA directly over the dot pigment. |
| **Perforated ticket CTA** | 2 Accent | `.ticket`, `.ticket-main`, `.ticket-stub` (optional `data-tone`) | Tier 1 Loud card split by a dashed perforation seam with pure-CSS semicircular inked notches (`--motif-ticket-cutout`, defaults to `--bg`). Default stubs hold 11.37:1 / 12.24:1 ink contrast on `--bg-2`, and toned pastel stubs enforce `--on-accent` for copy, muted labels, and `:focus-visible` outlines (`>= 6.79:1`). |

