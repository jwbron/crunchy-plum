# crunchy-plum Design Language Principles

Crunchy borders belong on things you press. Quiet borders belong on things you read.

**crunchy-plum** unites warm neo-brutalism, Bauhaus geometric clarity, and Kanagawa woodblock color harmony across web apps, slide decks, architecture diagrams, charts, printed artifacts, native mobile apps, and developer terminals.

---

## 1. Core Ethos

The name is the thesis: **soft and squishy meets harsh and sharp.**

- **Soft and squishy**: warm plum-ink (`#251e37`) and lavender-paper (`#f1ecf7`) surfaces, powdery Kanagawa pastels, generous pill curves, organic felt-tip highlights, and rubbery squash-and-stretch spring motion.
- **Harsh and sharp**: crisp `2.5px` high-contrast ink borders (`--line-c`), zero-blur hard offset drop shadows (`3px 3px 0`), instant snap-collapse press physics, and sharp `4px` corners set directly against sweeping curves.
- **Joyful precision**: Bauhaus primary forms (circle, diamond, triangle) and spring-physics lift and press transitions give every control an unmistakable physical click without disturbing calm reading ergonomics.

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
2. **`--<accent>-text`**: the foreground text color used for colored labels, links, inline highlights, and icons sitting directly on `--bg`, `--bg-2`, or `--card`. In dark mode it reuses the luminous pastel (**5.69:1 to 11.12:1**). In light mode it shifts to a deeply saturated woodblock ink tuned for **4.85:1 to 7.03:1** across every light surface.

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

Neo-brutalism breaks down when every nested box screams at maximum stroke weight. **crunchy-plum** scales all three border tiers from one base stroke `S` so web, slides, native apps, and print stay visually identical.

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

## 4. Geometric Mark Rules

The signature **crunchy-plum** mark is a horizontal Bauhaus triad of three equal-weight shapes, always ordered left to right:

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

## 5. Typography, Syntax, and Motion

### Type Stack

- **Display (`--font-display`)**: `Unbounded` (weights 500, 700, 800) with `-0.02em` tracking. Used for brand lockups, hero titles, section headings, and display numerals. Keep display strings concise so wide geometric letterforms breathe.
- **Body (`--font-body`)**: `Schibsted Grotesk` (weights 400, 500, 600, 700) at `16px` base size and `1.5` to `1.65` line height for editorial prose and UI labels.
- **Monospace (`--font-mono`)**: `Monaspace Neon` with `MonaspiceNe Nerd Font Mono` and `ui-monospace` fallbacks, enabling OpenType features `"calt" 1, "liga" 1, "cv11" 1` across code blocks, diffs, inline code, keycaps, and mono pills.

### Two Palettes: Pastels vs Kanagawa Syntax

Pastels are for fills you can touch. Kanagawa inks are for type on the code recess.

Code blocks use an AA-verified `kanagawa-vivid` palette on `#1d182b` in dark mode (`comment #918f87` at 5.32:1, `keyword #957fb8`, `function #7e9cd8`, `string #98bb6c`, `number #d27e99`, `type #7aa89f`, `operator #9cabca`, `property #7fb4ca`) and AA-tuned print inks on `#f4effa` in light mode (`comment #6e6a7a`, `keyword #6f42c1`, `function #2c58b8`, `string #2a6b31`, `number #b03060`, `type #1d7569`, `operator #56607d`, `property #1f6282`).

### Motion and Material Feel: Hard Surface, Soft Touch

**Hard surface, soft touch.** Think of surfaces with the quiet, matte warmth of **unglazed ceramic, eggshell paint, heavy cotton paper, and soft textiles** (never glossy chrome or frosted glass), paired with the **weighted, long-travel actuation of a precision-machined button**: tactile, firm, and crisp, yet with a cushioned give from its tolerance (never a twitchy micro-switch and never a mushy rubber dome). Motion mirrors **crunchy-plum**'s **soft and squishy meets harsh and sharp** polarity through a two-speed grammar:

- **Mechanical interactions (press, toggle, dismiss)**: **firm and tactile** (`--duration-press: 110ms`). Under `@media (prefers-reduced-motion: no-preference)`, Loud controls travel smoothly down `(2px, 2px)` into their `1px 1px 0 var(--line-c)` collapsed shadow so you feel real weight and travel rather than a harsh teleport.
- **Content arrivals, slides, hover lifts, and sheets**: **soft, squishy, and unhurried** (`220 ms` hover lifts via `--duration-hover`, `320 ms` arrivals via `--duration-enter` and `--duration-sheet`). Entrances and floating sheets pair with a gentle overshoot curve `--ease-arrive: cubic-bezier(0.22, 1.25, 0.36, 1)` alongside `--ease-spring: cubic-bezier(0.34, 1.35, 0.64, 1)` for weighted hover lifts (`(-1.5px, -1.5px)` with `4.5px 4.5px 0 var(--line-c)` shadow under `@media (hover: hover)`), so prompts glide up and cards settle without feeling harsh or frantic.
- **Idle and working choreography**: calm breathing rhythm (`2.4–3.6 s` wave). The hero geometric mark hops once on load (`3.6s`, add `.is-looping` to loop) and live badge dots breathe gently across `2.4s` twice (`4.8s`, honoring the WCAG 2.2.2 5-second cap). Infinite loops are reserved for `.working-indicator` busy states, which also support `.is-paused`.
- **Minimum touch target**: every interactive control honors `--hit: 44px` in both axes.
- **Reduced motion (`@media (prefers-reduced-motion: reduce)`)**: all spatial hops, hover lifts, press translations, half-disc hover rotations, slides, sheets, and transitions halt completely. Only `.working-shape` keeps a calm, non-moving opacity step cadence (`0.35` to `1.0` across `1.8s`, staggered by `0.6s` per shape).

---

## 6. Cross-Medium Guidance and Drop-In Themes

**crunchy-plum** ships concrete non-web artifacts alongside `tokens.json` so slides, diagrams, charts, print, native apps, and terminals stay locked to the same visual system.

### Slide Decks (1920x1080)

- Default to dark plum (`#251e37`) for dimly lit talks and switch to light lavender (`#f1ecf7`) for bright rooms or printed handouts.
- Use `S = 4px` from the ratio table: one focal Loud card per slide (`4px` `--line-c` stroke, `5px 5px 0` shadow), with supporting material in Quiet cards (`2.5px` `--line-muted`, no shadow) and Hairline dividers (`1.5px`).
- **Slide type scale**: `Unbounded` Bold at `64px` for slide titles (`36px` section subheads), `Schibsted Grotesk` at `28px` for body text (`20px` captions), `Monaspace Neon` at `22px` for code.
- **Title slide mark placement**: place the Bauhaus triad at the bottom-left with at least `0.5x` circle-diameter clearspace from both edges.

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
- Pair the `80ms` press collapse with light impact haptic feedback (`UIImpactFeedbackGenerator(.light)` or `HapticFeedbackConstants.KEYBOARD_TAP`) and honor `UIAccessibility.isReduceMotionEnabled` / `Settings.Global.ANIMATOR_DURATION_SCALE` by swapping spatial bounces for the stepped opacity pulse.

### CLI and Terminal Themes

- `tokens.json` defines all 16 ANSI slots for both dark and light modes under `color.ansi.dark` and `color.ansi.light`, every foreground slot verified at WCAG AA (>= 4.5:1) against `#251e37` (dark) and `#f1ecf7` (light).
- Ready-to-use Ghostty themes ship in [themes/ghostty-dark](./themes/ghostty-dark) and [themes/ghostty-light](./themes/ghostty-light).
- Pair with `Monaspace Neon` and `calt`, `liga`, `cv11` font features so terminal output, diffs, and web code blocks share one continuous visual vocabulary.

---

## 7. Optional Expressive Motifs (`css/motifs.css`)

**crunchy-plum** ships a small, opt-in printmaking and editorial layer in `css/motifs.css` (exported as `crunchy-plum/motifs.css` inside `@layer cp.motifs`). It stays out of `css/components.css` and `dist/bundle.css` so dense web apps, dashboards, and terminals remain lean, while essays, landing pages, release notes, and slide-like feature blocks can borrow warm printmaking accents without inventing ad-hoc styles.

### Restraint Rules

1. **Use sparingly**: reserve motifs for editorial focal points, feature cards, pullouts, and announcements. Keep dense app chrome, navigation rails, forms, logs, and data tables on the core Loud, Quiet, and Hairline primitives.
2. **One motif per surface**: never stack multiple structural motifs on the same container. Do not combine diagonal stripes, polka-dot fields, asymmetric sweeping corners, and ticket notches on one card.
3. **Preserve two-token contrast and calm motion**: every motif honors the exact same WCAG AA contrast floors (`>= 4.5:1` text, `>= 3.0:1` UI accents) and `prefers-reduced-motion` discipline as core components.

### Curated Motif Vocabulary

| Motif | Classes | Craft and Contrast Guarantee |
| :--- | :--- | :--- |
| **Asymmetric corners** | `.corner-sweep-tr`, `.corner-sweep-tl`, `.corner-sweep-br`, `.corner-sweep-bl` | Mixes crisp `4px` (`--motif-crisp`) corners with one sweeping `32px` (`--motif-sweep`) corner on editorial or feature cards. |
| **Expressive links** | `.link-expressive` | Primary `--ink` copy with a permanent `2px` `--cobalt` underline (`>= 4.16:1` dark, `>= 4.56:1` light) that flips to `--coral-text` (`>= 5.02:1` in both themes) on hover and focus. Shifts downward on pointer hover only when `prefers-reduced-motion: no-preference`. |
| **Organic highlighter** | `.highlight`, `.highlight[data-tone="mint"]` | Felt-tip `0.2em 0.6em 0.2em 0.6em` corners in `--butter-fill` (11.16:1) or `--mint-fill` (9.77:1) under `#261d38` (`--on-accent`) ink with `box-decoration-break: clone` for clean multi-line wrapping. |
| **Geometric list markers** | `.list-geometric` with `role="list"` (optional `data-leaf="sakura"`) | Cycles four ink-outlined Bauhaus shapes via `4n + 1..4`: coral circle, tilted butter square, mint arch, and peri (or sakura) leaf. Include `role="list"` on the `<ul>` so Safari preserves list semantics when `list-style: none` is set. |
| **Diagonal stripe edge** | `.accent-stripe-edge` (optional `data-tone`) | Subtle `12px` left hatched print band separated by a hairline. Never sits behind body text. Toned bands use `--<accent>-text` on `--bg-2` (`>= 4.85:1` in both themes). |
| **Polka-dot patch** | `.accent-dots` | Pure-CSS half-drop risograph dot grid in `--line-subtle` (`#42375f` dark, `#d6cde6` light) that preserves container `background-color`. Both `--ink` (8.51:1 dark, 10.44:1 light) and `--ink-2` (5.18:1 dark, 4.66:1 light) pass WCAG AA directly over the dot pigment. |
| **Perforated ticket CTA** | `.ticket`, `.ticket-main`, `.ticket-stub` (optional `data-tone`) | Tier 1 Loud card split by a dashed perforation seam with pure-CSS semicircular inked notches (`--motif-ticket-cutout`, defaults to `--bg`). Default stubs hold 11.37:1 / 12.24:1 ink contrast on `--bg-2`, and toned pastel stubs enforce `--on-accent` for copy, muted labels, and `:focus-visible` outlines (`>= 6.79:1`). |

