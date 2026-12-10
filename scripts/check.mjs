import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { bindThemeToggle, getPrePaintSnippet, THEME_COLORS } from "../js/theme.js";
import { composeBundle, ROOT } from "./build.mjs";

const ACCENTS = ["coral", "butter", "mint", "sakura", "peri", "violet"];
const SYNTAX_ROLES = ["comment", "keyword", "function", "string", "number", "type", "operator", "property"];
const MARKDOWN_ROLES = ["heading", "link", "code", "bullet", "quote"];
const ANSI_SLOTS = [
	"black",
	"red",
	"green",
	"yellow",
	"blue",
	"magenta",
	"cyan",
	"white",
	"brightBlack",
	"brightRed",
	"brightGreen",
	"brightYellow",
	"brightBlue",
	"brightMagenta",
	"brightCyan",
	"brightWhite",
];
const WCAG_AA = 4.5;
const HEX_RE = /^#[0-9a-fA-F]{6}$/;

const failures = [];

function fail(message) {
	failures.push(message);
}

function relativeLuminance(hex) {
	const [r, g, b] = hex
		.slice(1)
		.match(/../g)
		.map((pair) => {
			const c = parseInt(pair, 16) / 255;
			return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
		});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
	const l1 = relativeLuminance(hexA);
	const l2 = relativeLuminance(hexB);
	return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function compositeSrgb(fgHex, pct, bgHex) {
	const fg = fgHex
		.slice(1)
		.match(/../g)
		.map((pair) => parseInt(pair, 16));
	const bg = bgHex
		.slice(1)
		.match(/../g)
		.map((pair) => parseInt(pair, 16));
	const weight = pct / 100;
	const mixed = fg.map((channel, i) => Math.round(channel * weight + bg[i] * (1 - weight)));
	return `#${mixed.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function checkContrast(label, fg, bg, minRatio = WCAG_AA) {
	if (!HEX_RE.test(fg) || !HEX_RE.test(bg)) {
		fail(`${label}: invalid hex value (${fg} vs ${bg})`);
		return null;
	}
	const ratio = contrastRatio(fg, bg);
	if (ratio < minRatio) {
		fail(`${label}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1 (requires >= ${minRatio}:1)`);
	}
	return ratio;
}

/**
 * Extract custom property declarations from a CSS block body.
 * @param {string} blockBody
 * @returns {Map<string, string>}
 */
function parseDeclarations(blockBody) {
	const map = new Map();
	const stripped = blockBody.replace(/\/\*[\s\S]*?\*\//g, "");
	const re = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
	let match;
	while ((match = re.exec(stripped)) !== null) {
		map.set(match[1].toLowerCase(), match[2].trim().toLowerCase());
	}
	return map;
}

/**
 * Extract the three scoped theme blocks from css/tokens.css:
 * dark (:root), auto-light (@media prefers-color-scheme: light), and explicit light (:root[data-theme="light"]).
 */
function extractThemeScopes(tokensCss) {
	const darkMatch = tokensCss.match(/:root\s*\{([\s\S]*?)\n\t\}/);
	const autoLightMatch = tokensCss.match(
		/@media\s*\(prefers-color-scheme:\s*light\)\s*\{\s*:root:not\(\[data-theme="dark"\]\)\s*\{([\s\S]*?)\n\t\t\}\s*\n\t\}/,
	);
	const explicitLightMatch = tokensCss.match(/:root\[data-theme="light"\]\s*\{([\s\S]*?)\n\t\}/);

	if (!darkMatch) fail("css/tokens.css missing :root dark scope");
	if (!autoLightMatch) fail('css/tokens.css missing @media (prefers-color-scheme: light) :root:not([data-theme="dark"]) scope');
	if (!explicitLightMatch) fail('css/tokens.css missing :root[data-theme="light"] scope');

	return {
		dark: darkMatch ? parseDeclarations(darkMatch[1]) : new Map(),
		autoLight: autoLightMatch ? parseDeclarations(autoLightMatch[1]) : new Map(),
		explicitLight: explicitLightMatch ? parseDeclarations(explicitLightMatch[1]) : new Map(),
	};
}

function assertScopeDecl(scopeName, scopeMap, prop, expectedHex) {
	const actual = scopeMap.get(prop);
	const want = expectedHex.toLowerCase();
	if (actual !== want) {
		fail(`css/tokens.css (${scopeName}) expected ${prop}: ${want}, got ${actual ?? "missing"}`);
	}
}

function checkTokens() {
	const tokensPath = join(ROOT, "tokens.json");
	if (!existsSync(tokensPath)) {
		fail("tokens.json is missing");
		return null;
	}
	let tokens;
	try {
		tokens = JSON.parse(readFileSync(tokensPath, "utf8"));
	} catch (err) {
		fail(`tokens.json failed to parse: ${err.message}`);
		return null;
	}

	const requiredGroups = ["color", "border", "shadow", "typography", "radius", "spacing", "motion"];
	for (const group of requiredGroups) {
		if (!tokens[group] || typeof tokens[group] !== "object") {
			fail(`tokens.json missing top-level group: ${group}`);
		}
	}

	for (const accent of ACCENTS) {
		const entry = tokens.color?.accent?.[accent];
		if (!entry) {
			fail(`tokens.json missing color.accent.${accent}`);
			continue;
		}
		for (const [sub, node] of [
			["fill", entry.fill],
			["text.dark", entry.text?.dark],
			["text.light", entry.text?.light],
		]) {
			if (!node || node.$type !== "color" || !HEX_RE.test(node.$value ?? "")) {
				fail(`tokens.json invalid color.accent.${accent}.${sub}`);
			}
		}
	}

	for (const mode of ["dark", "light"]) {
		for (const slot of ANSI_SLOTS) {
			const node = tokens.color?.ansi?.[mode]?.[slot];
			if (!node || node.$type !== "color" || !HEX_RE.test(node.$value ?? "")) {
				fail(`tokens.json invalid color.ansi.${mode}.${slot}`);
			}
		}
	}

	// Scope-aware verification of css/tokens.css against tokens.json
	const tokensCss = readFileSync(join(ROOT, "css", "tokens.css"), "utf8");
	const scopes = extractThemeScopes(tokensCss);

	const checkThemeScope = (scopeName, scopeMap, mode) => {
		const surf = tokens.color.surface[mode];
		const ink = tokens.color.ink[mode];
		const border = tokens.color.border[mode];
		const syn = tokens.color.syntax[mode];
		const md = tokens.color.markdown[mode];
		const diff = tokens.color.diff[mode];

		for (const key of ["bg", "bg-2", "card", "code-bg", "inline-code-bg", "pending-bg", "error-bg"]) {
			assertScopeDecl(scopeName, scopeMap, `--${key}`, surf[key].$value);
		}
		assertScopeDecl(scopeName, scopeMap, "--ink", ink.primary.$value);
		assertScopeDecl(scopeName, scopeMap, "--ink-2", ink.secondary.$value);
		assertScopeDecl(scopeName, scopeMap, "--on-accent", ink["on-accent"].$value);
		assertScopeDecl(scopeName, scopeMap, "--cobalt", ink.cobalt.$value);
		assertScopeDecl(scopeName, scopeMap, "--contrast-fg", ink["contrast-fg"].$value);
		assertScopeDecl(scopeName, scopeMap, "--warning", ink.warning.$value);

		assertScopeDecl(scopeName, scopeMap, "--line-c", border.loud.$value);
		assertScopeDecl(scopeName, scopeMap, "--line-muted", border.quiet.$value);
		assertScopeDecl(scopeName, scopeMap, "--line-subtle", border.hairline.$value);

		for (const accent of ACCENTS) {
			if (mode === "dark") {
				assertScopeDecl(scopeName, scopeMap, `--${accent}-fill`, tokens.color.accent[accent].fill.$value);
			}
			assertScopeDecl(scopeName, scopeMap, `--${accent}-text`, tokens.color.accent[accent].text[mode].$value);
		}

		for (const role of SYNTAX_ROLES) {
			assertScopeDecl(scopeName, scopeMap, `--syn-${role}`, syn[role].$value);
		}
		for (const role of MARKDOWN_ROLES) {
			assertScopeDecl(scopeName, scopeMap, `--md-${role}`, md[role].$value);
		}
		assertScopeDecl(scopeName, scopeMap, "--diff-add", diff.add.$value);
		assertScopeDecl(scopeName, scopeMap, "--diff-del", diff.del.$value);
	};

	checkThemeScope("dark :root", scopes.dark, "dark");
	checkThemeScope("light @media", scopes.autoLight, "light");
	checkThemeScope('light [data-theme="light"]', scopes.explicitLight, "light");

	// Sync mono font stack between tokens.json and css/tokens.css
	const monoList = tokens.typography?.fontFamily?.mono?.$value;
	if (!Array.isArray(monoList) || !monoList.includes("MonaspiceNe Nerd Font Mono")) {
		fail('tokens.json typography.fontFamily.mono missing "MonaspiceNe Nerd Font Mono"');
	}
	const cssMono = scopes.dark.get("--font-mono") ?? "";
	if (Array.isArray(monoList)) {
		const cssMonoNames = cssMono.split(",").map((part) => part.trim().replace(/^["']|["']$/g, ""));
		const jsonMonoNames = monoList.map((name) => name.toLowerCase());
		if (JSON.stringify(cssMonoNames) !== JSON.stringify(jsonMonoNames)) {
			fail(`css/tokens.css --font-mono (${cssMonoNames.join(", ")}) does not match tokens.json (${jsonMonoNames.join(", ")})`);
		}
	}

	// Motion tokens ("Fast to click, soft to arrive, bouncy in movement")
	const formatBezier = (arr) => (Array.isArray(arr) && arr.length === 4 ? `cubic-bezier(${arr.join(", ")})` : "");
	assertScopeDecl("dark :root", scopes.dark, "--ease-spring", formatBezier(tokens.motion?.easeSpring?.$value));
	assertScopeDecl("dark :root", scopes.dark, "--ease-squish", formatBezier(tokens.motion?.easeSquish?.$value));
	assertScopeDecl("dark :root", scopes.dark, "--ease-arrive", formatBezier(tokens.motion?.easeArrive?.$value));
	assertScopeDecl("dark :root", scopes.dark, "--duration-press", tokens.motion?.durationPress?.$value ?? "");
	assertScopeDecl("dark :root", scopes.dark, "--duration-hover", tokens.motion?.durationHover?.$value ?? "");
	assertScopeDecl("dark :root", scopes.dark, "--duration-squish", tokens.motion?.durationSquish?.$value ?? "");
	assertScopeDecl("dark :root", scopes.dark, "--duration-land", tokens.motion?.durationLand?.$value ?? "");
	assertScopeDecl("dark :root", scopes.dark, "--duration-enter", tokens.motion?.durationEnter?.$value ?? "");
	assertScopeDecl("dark :root", scopes.dark, "--duration-sheet", tokens.motion?.durationSheet?.$value ?? "");

	// Loud-only shadow invariant: Quiet tier must stay completely shadow-free
	if (tokens.border?.tier?.quiet?.shadowOffset?.$value !== "0px") {
		fail("tokens.json border.tier.quiet.shadowOffset must be 0px (shadows belong to Loud tier only)");
	}
	if (tokens.shadow?.quiet) {
		fail("tokens.json shadow.quiet must be removed (shadows belong to Loud tier only)");
	}
	if (scopes.dark.has("--shadow-quiet")) {
		fail("css/tokens.css must not define --shadow-quiet (Quiet tier is shadow-free)");
	}

	return { tokens, scopes };
}

function checkTailwindAliases() {
	const twCss = readFileSync(join(ROOT, "css", "tailwind.css"), "utf8");
	if (/--shadow-quiet\s*:/i.test(twCss)) {
		fail("css/tailwind.css must not expose --shadow-quiet (Quiet tier is shadow-free)");
	}
	for (const prop of [
		"--ease-spring:",
		"--ease-squish:",
		"--ease-arrive:",
		"--duration-press:",
		"--duration-hover:",
		"--duration-squish:",
		"--duration-land:",
		"--duration-enter:",
		"--duration-sheet:",
	]) {
		if (!twCss.includes(prop)) {
			fail(`css/tailwind.css missing motion token ${prop.slice(0, -1)}`);
		}
	}
	for (const accent of ACCENTS) {
		const bareRe = new RegExp(`--color-${accent}\\s*:`, "i");
		if (bareRe.test(twCss)) {
			fail(`css/tailwind.css exposes ambiguous bare color alias --color-${accent} (use -fill and -text only)`);
		}
		if (!twCss.includes(`--color-${accent}-fill:`)) {
			fail(`css/tailwind.css missing --color-${accent}-fill`);
		}
		if (!twCss.includes(`--color-${accent}-text:`)) {
			fail(`css/tailwind.css missing --color-${accent}-text`);
		}
	}
}

function checkBundleFreshness() {
	const bundlePath = join(ROOT, "dist", "bundle.css");
	if (!existsSync(bundlePath)) {
		fail("dist/bundle.css is missing (run npm run build)");
		return;
	}
	const actual = readFileSync(bundlePath, "utf8");
	const { css: expected } = composeBundle(ROOT);
	if (actual !== expected) {
		fail("dist/bundle.css is stale compared to css/* sources (run npm run build)");
	}
}

function checkExports() {
	const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
	if (pkg.exports?.["./motifs.css"] !== "./css/motifs.css") {
		fail('package.json missing expected "./motifs.css": "./css/motifs.css" export');
	}
	for (const [subpath, target] of Object.entries(pkg.exports ?? {})) {
		if (typeof target !== "string") continue;
		if (target.includes("*")) {
			const dir = join(ROOT, target.replace(/\*.*$/, ""));
			if (!existsSync(dir) || readdirSync(dir).length === 0) {
				fail(`package.json export ${subpath} -> ${target} directory is missing or empty`);
			}
		} else if (!existsSync(join(ROOT, target))) {
			fail(`package.json export ${subpath} -> ${target} does not exist`);
		}
	}
}

function checkNoStaticDotHtmlSinks() {
	const forbidden = [
		{ name: "innerHTML", re: /\.innerHTML\b/ },
		{ name: "outerHTML", re: /\.outerHTML\b/ },
		{ name: "insertAdjacentHTML", re: /\.insertAdjacentHTML\b/ },
		{ name: "document.write", re: /\bdocument\.write\s*\(/ },
	];

	const filesToScan = [];
	for (const dir of ["js", "preview", "portfolio"]) {
		const full = join(ROOT, dir);
		if (!existsSync(full)) continue;
		for (const file of readdirSync(full)) {
			if (file.endsWith(".js") || file.endsWith(".mjs") || file.endsWith(".html")) {
				filesToScan.push(join(dir, file));
			}
		}
	}

	for (const rel of filesToScan) {
		const content = readFileSync(join(ROOT, rel), "utf8");
		for (const rule of forbidden) {
			if (rule.re.test(content)) {
				fail(`${rel} contains forbidden static dot-access HTML sink: ${rule.name}`);
			}
		}
	}
}

function checkHtmlCsp(rel) {
	const html = readFileSync(join(ROOT, rel), "utf8");
	const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
	for (const match of scripts) {
		const attrs = match[1];
		const body = match[2].trim();
		if (!/\bsrc\s*=/.test(attrs) || body.length > 0) {
			fail(`${rel} contains an inline <script> (breaks strict CSP script-src 'self')`);
		}
	}
	if (/<style\b/i.test(html)) {
		fail(`${rel} contains an inline <style> block (breaks strict CSP style-src 'self')`);
	}
	if (/\sstyle\s*=/i.test(html)) {
		fail(`${rel} contains an inline style= attribute (breaks strict CSP style-src 'self')`);
	}
	if (/<html[^>]*data-theme=/i.test(html)) {
		fail(`${rel} hard-codes data-theme on <html> (suppresses CSS prefers-color-scheme fallback)`);
	}
	if (html.includes("\u2014")) {
		fail(`${rel} contains an em dash`);
	}
}

function checkPreviewCspAndAssets() {
	checkHtmlCsp("preview/index.html");
	if (existsSync(join(ROOT, "portfolio", "index.html"))) {
		checkHtmlCsp("portfolio/index.html");
	}

	const assetsDir = join(ROOT, "assets");
	for (const file of readdirSync(assetsDir)) {
		if (!file.endsWith(".svg")) continue;
		const content = readFileSync(join(assetsDir, file), "utf8");
		const comments = [...content.matchAll(/<!--([\s\S]*?)-->/g)];
		for (const c of comments) {
			if (c[1].includes("--")) {
				fail(`assets/${file} contains invalid XML double-hyphen inside comment`);
			}
		}
		if ((file.startsWith("hero") || file.startsWith("motion") || file === "specimen-preview.svg") && /<text\b/i.test(content)) {
			fail(`assets/${file} contains <text> elements that degrade under GitHub <img> rendering`);
		}
	}
}

function checkThemeRuntimeRegressions() {
	// 1. P0 regression: script breakout and line separator escaping in getPrePaintSnippet
	const hostileKey = '</script><script>alert(1)</script>\u2028\u2029';
	const snippet = getPrePaintSnippet(hostileKey);
	if (snippet.includes("<")) {
		fail("js/theme.js getPrePaintSnippet() leaves raw '<' unescaped");
	}
	if (snippet.includes("\u2028") || snippet.includes("\u2029")) {
		fail("js/theme.js getPrePaintSnippet() leaves U+2028 or U+2029 unescaped");
	}
	if (!snippet.includes("\\u003c")) {
		fail("js/theme.js getPrePaintSnippet() did not escape '<' as \\u003c");
	}
	try {
		new Function(snippet);
	} catch (err) {
		fail(`js/theme.js getPrePaintSnippet() generated invalid JS: ${err.message}`);
	}

	// 2. P1 regression: storage throw on light system still resolves light and syncs meta[name="theme-color"]
	const safeSnippet = getPrePaintSnippet("cp.test.key");
	let metaContent = THEME_COLORS.dark;
	const mockDoc = {
		documentElement: { dataset: {} },
		querySelector(selector) {
			if (selector === 'meta[name="theme-color"]') {
				return {
					setAttribute(name, value) {
						if (name === "content") metaContent = value;
					},
				};
			}
			return null;
		},
	};
	const throwingStorage = {
		getItem() {
			throw new Error("SecurityError: storage blocked");
		},
	};
	const lightMatchMedia = () => ({ matches: true });
	const runPrepaint = new Function("localStorage", "matchMedia", "document", safeSnippet);
	runPrepaint(throwingStorage, lightMatchMedia, mockDoc);
	if (mockDoc.documentElement.dataset.theme !== "light") {
		fail(`getPrePaintSnippet() failed light system fallback on storage throw (got ${mockDoc.documentElement.dataset.theme})`);
	}
	if (metaContent !== THEME_COLORS.light) {
		fail(`getPrePaintSnippet() failed to sync meta theme-color to ${THEME_COLORS.light} (got ${metaContent})`);
	}

	// 3. P1 & P2 regression: bindThemeToggle calls onChange on init and keeps stable toggle accessible name
	const attrs = new Map();
	let clickHandler = null;
	const mockToggle = {
		setAttribute(k, v) {
			attrs.set(k, v);
		},
		addEventListener(type, fn) {
			if (type === "click") clickHandler = fn;
		},
		removeEventListener() {
			clickHandler = null;
		},
	};
	const mockMeta = {
		content: THEME_COLORS.dark,
		setAttribute(k, v) {
			if (k === "content") this.content = v;
		},
	};
	const observed = [];
	const bound = bindThemeToggle({
		storageKey: "cp.test.key",
		root: mockDoc.documentElement,
		toggleEl: mockToggle,
		metaEl: mockMeta,
		onChange(theme) {
			observed.push(theme);
		},
	});
	if (bound.theme !== "light" || observed[0] !== "light") {
		fail("bindThemeToggle() did not preserve pre-painted theme or invoke onChange on init");
	}
	if (attrs.get("aria-label") !== "Light theme" || attrs.get("aria-pressed") !== "true") {
		fail(`bindThemeToggle() wrong initial toggle semantics: label=${attrs.get("aria-label")} pressed=${attrs.get("aria-pressed")}`);
	}
	clickHandler?.();
	if (observed[1] !== "dark" || attrs.get("aria-label") !== "Light theme" || attrs.get("aria-pressed") !== "false") {
		fail("bindThemeToggle() toggle click did not keep stable label and flip aria-pressed");
	}
	if (mockMeta.content !== THEME_COLORS.dark) {
		fail("bindThemeToggle() toggle click did not sync meta theme-color");
	}
	bound.destroy();
}

function checkDiffMixInScope(scopeName, scopeMap, mode, tokens) {
	const codeBg = tokens.color.surface[mode]["code-bg"].$value;
	const ink = tokens.color.ink[mode].primary.$value;
	const diffAdd = tokens.color.diff[mode].add.$value;
	const diffDel = tokens.color.diff[mode].del.$value;

	const mixRe = /^color-mix\(in srgb,\s*(#[0-9a-f]{6})\s+(\d+(?:\.\d+)?)%,\s*var\(--code-bg\)\)$/i;

	for (const [prop, fgHex, label] of [
		["--diff-add-bg", diffAdd, `${scopeName} diff-add`],
		["--diff-del-bg", diffDel, `${scopeName} diff-del`],
	]) {
		const raw = scopeMap.get(prop);
		const m = raw?.match(mixRe);
		if (!m) {
			fail(`${scopeName}: unable to parse ${prop} color-mix declaration (${raw ?? "missing"})`);
			continue;
		}
		const composited = compositeSrgb(m[1], Number(m[2]), codeBg);
		checkContrast(`${label} fg vs composited bg`, fgHex, composited);
		checkContrast(`${label} primary ink vs composited bg`, ink, composited);
	}
}

function checkAllContrasts(tokens, scopes) {
	const darkSurf = tokens.color.surface.dark;
	const lightSurf = tokens.color.surface.light;
	const darkInk = tokens.color.ink.dark;
	const lightInk = tokens.color.ink.light;
	const onAccent = darkInk["on-accent"].$value;

	const summary = [];

	for (const accent of ACCENTS) {
		const spec = tokens.color.accent[accent];
		const fill = spec.fill.$value;
		const darkText = spec.text.dark.$value;
		const lightText = spec.text.light.$value;

		const rFill = checkContrast(`${accent} fill vs on-accent`, onAccent, fill);
		const rDarkBg = checkContrast(`${accent} dark text vs dark bg`, darkText, darkSurf.bg.$value);
		const rDarkBg2 = checkContrast(`${accent} dark text vs dark bg-2`, darkText, darkSurf["bg-2"].$value);
		const rDarkCard = checkContrast(`${accent} dark text vs dark card`, darkText, darkSurf.card.$value);

		const rLightBg = checkContrast(`${accent} light text vs light bg`, lightText, lightSurf.bg.$value);
		const rLightBg2 = checkContrast(`${accent} light text vs light bg-2`, lightText, lightSurf["bg-2"].$value);
		const rLightCard = checkContrast(`${accent} light text vs light card`, lightText, lightSurf.card.$value);

		summary.push(
			`  ${accent.padEnd(7)} fill=${rFill?.toFixed(2)}:1 | dark-text=[${rDarkBg?.toFixed(2)}, ${rDarkBg2?.toFixed(2)}, ${rDarkCard?.toFixed(2)}] | light-text=[${rLightBg?.toFixed(2)}, ${rLightBg2?.toFixed(2)}, ${rLightCard?.toFixed(2)}]`,
		);
	}

	// Primary inks, muted inks, and cobalt primary buttons on all three surfaces
	for (const [mode, surf, ink] of [
		["dark", darkSurf, darkInk],
		["light", lightSurf, lightInk],
	]) {
		for (const sKey of ["bg", "bg-2", "card"]) {
			checkContrast(`${mode} ink vs ${sKey}`, ink.primary.$value, surf[sKey].$value);
			checkContrast(`${mode} ink-2 vs ${sKey}`, ink.secondary.$value, surf[sKey].$value);
		}
		checkContrast(`${mode} cobalt vs contrast-fg`, ink["contrast-fg"].$value, ink.cobalt.$value);

		// All 8 syntax tokens vs code-bg
		for (const role of SYNTAX_ROLES) {
			checkContrast(`${mode} syntax.${role} vs code-bg`, tokens.color.syntax[mode][role].$value, surf["code-bg"].$value);
		}

		// Markdown tokens
		const md = tokens.color.markdown[mode];
		for (const role of ["heading", "link", "bullet", "quote"]) {
			checkContrast(`${mode} markdown.${role} vs bg`, md[role].$value, surf.bg.$value);
			checkContrast(`${mode} markdown.${role} vs card`, md[role].$value, surf.card.$value);
		}
		checkContrast(`${mode} markdown.code vs inline-code-bg`, md.code.$value, surf["inline-code-bg"].$value);

		// 16-slot ANSI foreground contrast against terminal canvas
		const skipSlot = mode === "dark" ? "black" : "brightWhite";
		for (const slot of ANSI_SLOTS) {
			if (slot === skipSlot) continue;
			checkContrast(`${mode} ansi.${slot} vs bg`, tokens.color.ansi[mode][slot].$value, surf.bg.$value);
		}
	}

	// Composited diff contrast across dark and both light CSS branches
	checkDiffMixInScope("dark :root", scopes.dark, "dark", tokens);
	checkDiffMixInScope("light @media", scopes.autoLight, "light", tokens);
	checkDiffMixInScope('light [data-theme="light"]', scopes.explicitLight, "light", tokens);

	// Copy button inset focus ring override check
	const syntaxCss = readFileSync(join(ROOT, "css", "syntax.css"), "utf8");
	if (
		!/\.md-copy\[data-copied="true"\]:focus-visible[\s\S]*?outline-color:\s*var\(--on-accent\)/m.test(syntaxCss) ||
		!/\.md-copy\[data-copied="error"\]:focus-visible[\s\S]*?outline-color:\s*var\(--on-accent\)/m.test(syntaxCss)
	) {
		fail("css/syntax.css missing --on-accent inset focus ring override for .md-copy result states");
	}
	if (syntaxCss.includes("--shadow-quiet")) {
		fail("css/syntax.css must keep Quiet code containers shadow-free (found --shadow-quiet)");
	}
	checkContrast("copy focus ring on mint fill", onAccent, tokens.color.accent.mint.fill.$value);
	checkContrast("copy focus ring on coral fill", onAccent, tokens.color.accent.coral.fill.$value);

	// Instrument panel dark canvas (#1d182b) contrast against all 6 pastel strokes and primary/secondary inks
	const instrumentBg = darkSurf["code-bg"].$value;
	checkContrast("instrument-panel ink vs #1d182b", darkInk.primary.$value, instrumentBg);
	checkContrast("instrument-panel ink-2 vs #1d182b", darkInk.secondary.$value, instrumentBg);
	for (const accent of ACCENTS) {
		checkContrast(`instrument-panel ${accent} stroke vs #1d182b`, tokens.color.accent[accent].fill.$value, instrumentBg);
	}

	return summary;
}

function checkComponentRecipes() {
	const componentsCss = readFileSync(join(ROOT, "css", "components.css"), "utf8");
	for (const sel of [
		".topbar",
		".nav-link",
		'.nav-link[aria-current="page"]',
		".search-field",
		".pill-secondary",
		".instrument-panel",
		".scroll-fade",
		".tab-strip",
		".tab-item",
		".tab-close",
		".tab-add",
	]) {
		if (!componentsCss.includes(sel)) {
			fail(`css/components.css missing canonical recipe selector ${sel}`);
		}
	}
	const motionCss = readFileSync(join(ROOT, "css", "motion.css"), "utf8");
	for (const token of [
		"@keyframes cp-pill-pop",
		"@keyframes cp-spring-land",
		"@keyframes cp-tab-pop",
		"@keyframes working-wave",
		"@keyframes cp-working-reduced-step",
		"@keyframes cp-attention-squish",
		"@keyframes cp-dot-live",
		".enter-squish",
		".is-spring-landing",
	]) {
		if (!motionCss.includes(token)) {
			fail(`css/motion.css missing motion rule ${token}`);
		}
	}
	for (const retired of [
		"cp-arm-pop",
		".is-armed-pop",
		"cp-working-hop-coral",
		"cp-working-hop-butter",
		"cp-working-hop-peri",
		"tab-scroll-cushion-left",
		"tab-scroll-cushion-right",
		".tab-strip-list[data-scroll-bounce",
	]) {
		if (motionCss.includes(retired)) {
			fail(`css/motion.css still references retired motion ${retired}`);
		}
	}

	// Viscous give lives only in movement and limits: entry glaze, per-tab scroll-edge stretch (in JS), and the staggered working wave.
	const motionNoComments = stripCssComments(motionCss);
	const noPref = [...motionNoComments.matchAll(/@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{([\s\S]*?)\n\t\}/g)]
		.map((m) => m[1])
		.join("\n");
	const expectRule = (selector, prop, value, label) => {
		const got = lastDecl(ruleBody(noPref, selector, "\t\t"), prop);
		if (got !== value) {
			fail(`css/motion.css ${label ?? selector} must set ${prop}: ${value} inside prefers-reduced-motion: no-preference (got ${got ?? "missing"})`);
		}
	};
	expectRule('.tab-item[data-entering="true"]', "animation", "cp-tab-pop 360ms linear");
	expectRule('.tab-item[data-attention="waiting"][data-pulse="true"] .tab-dot', "animation", "cp-attention-squish 2.4s ease-in-out 2");
	expectRule('.tab-item:not([data-attention="waiting"]) .tab-dot[data-status="running"]', "animation", "cp-dot-live 2s ease-in-out infinite");
	expectRule('.tab-item:not([data-attention="waiting"]) .tab-dot[data-status="starting"]', "animation", "cp-dot-live 1.4s ease-in-out infinite");
	expectRule(".working-s1", "animation", "working-wave 1.84s linear 0s infinite");
	expectRule(".working-s2", "animation", "working-wave 1.84s linear 0.2s infinite");
	expectRule(".working-s3", "animation", "working-wave 1.84s linear 0.4s infinite");

	// Tab status dot pulses stay calm and uniform (single-axis scale, no side-to-side scale(x, y) wobble).
	for (const kf of ["cp-dot-live", "cp-attention-squish"]) {
		const start = motionNoComments.indexOf(`@keyframes ${kf} {`);
		const end = start === -1 ? -1 : motionNoComments.indexOf("\n\t}\n", start);
		const block = start === -1 || end === -1 ? "" : motionNoComments.slice(start, end);
		if (/scale\([^)]*,/.test(block)) {
			fail(`css/motion.css @keyframes ${kf} must use uniform single-axis scale() instead of scale(x, y)`);
		}
	}

	// Hover and click stay crisp: no scale() squash, --ease-squish overshoot, or keyframe pops on tab controls.
	const tabRuleRe = /\n\t+([^{}@]*\.tab-(?:item|close|add)[^{}@]*)\{([^}]*)\}/g;
	for (const match of motionNoComments.matchAll(tabRuleRe)) {
		const selector = match[1].replace(/\s+/g, " ").trim();
		const body = match[2];
		if (/\.tab-dot\b/.test(selector)) continue;
		const parts = selector.split(",").map((part) => part.trim());
		const interactive = parts.some((part) => /\.tab-(?:item|close|add)\b[^ ]*:(?:hover|active)|:has\([^)]*:active\)/.test(part));
		const baseOrArmed = parts.some((part) => /^\.tab-(?:item|close|add)$/.test(part) || /\.tab-close\[data-armed/.test(part));
		if ((interactive || baseOrArmed) && /\bscale[XY]?\(/.test(body)) {
			fail(`css/motion.css ${selector} must not use scale() (hover and click stay crisp)`);
		}
		if ((interactive || baseOrArmed) && /var\(--ease-squish\)/.test(body)) {
			fail(`css/motion.css ${selector} must not use --ease-squish (overshoot is reserved for movement)`);
		}
		if ((interactive || parts.some((part) => /\.tab-close\[data-armed/.test(part))) && /\banimation\s*:/.test(body) && !/animation\s*:\s*none/.test(body)) {
			fail(`css/motion.css ${selector} must not animate on hover, click, or armed states`);
		}
	}
	const pressSel = ".tab-item:not([data-dragging=\"true\"]):has(.tab-btn:active)";
	if (lastDecl(ruleBody(noPref, pressSel, "\t\t"), "transform") !== "translate(1px, 1px)") {
		fail(`css/motion.css ${pressSel} must press with a crisp translate(1px, 1px)`);
	}

	const reducedMatch = motionCss.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*)\}\s*\n\}/);
	if (!reducedMatch) {
		fail("css/motion.css missing prefers-reduced-motion: reduce block");
	} else {
		for (const sel of [
			".enter-squish",
			".is-spring-landing",
			'.tab-item[data-entering="true"]',
			".tab-item",
			".tab-close",
			".tab-add",
		]) {
			if (!reducedMatch[1].includes(sel)) {
				fail(`css/motion.css prefers-reduced-motion: reduce block missing ${sel}`);
			}
		}
		const reduced = stripCssComments(reducedMatch[1]);
		if (!/\.working-shape\s*\{\s*animation:\s*cp-working-reduced-step 1\.8s/.test(reduced)) {
			fail("css/motion.css prefers-reduced-motion: reduce must keep the calm cp-working-reduced-step 1.8s cadence");
		}
		for (const [n, delay] of [
			[1, "0s"],
			[2, "0.6s"],
			[3, "1.2s"],
		]) {
			if (lastDecl(ruleBody(reduced, `.working-s${n}`, "\t\t"), "animation-delay") !== delay) {
				fail(`css/motion.css prefers-reduced-motion: reduce .working-s${n} must use animation-delay: ${delay}`);
			}
		}
	}
	if (!/\.is-paused \.working-shape\s*\{\s*animation-play-state:\s*paused;/.test(motionCss)) {
		fail("css/motion.css must keep .is-paused .working-shape { animation-play-state: paused; }");
	}
	const workingShape = ruleBody(stripCssComments(componentsCss), ".working-shape");
	if (lastDecl(workingShape, "transform-origin") !== "50% 85%" || lastDecl(workingShape, "transform-box") !== "fill-box") {
		fail("css/components.css .working-shape must use transform-box: fill-box and transform-origin: 50% 85%");
	}
	if (!/\.pill-secondary\s*\{[^}]*border:\s*1\.5px\s+solid\s+var\(--line-c\)/m.test(componentsCss)) {
		fail("css/components.css secondary/directory pills must use 1.5px solid var(--line-c)");
	}
	if (!/\.search-field\s*\{[^}]*box-shadow:\s*none;/m.test(componentsCss)) {
		fail("css/components.css .search-field must set box-shadow: none");
	}
	if (!/\.text-input,\s*\n\t\.textarea,\s*\n\t\.select\s*\{[^}]*box-shadow:\s*none;/m.test(componentsCss)) {
		fail("css/components.css .text-input/.textarea/.select must set box-shadow: none");
	}
	if (/\.instrument-panel\s*\{[^}]*--line-c\s*:/m.test(componentsCss)) {
		fail("css/components.css .instrument-panel must not override --line-c (outer Loud border and shadow follow the active theme)");
	}
}

function checkDocsHygiene() {
	for (const rel of ["README.md", "PRINCIPLES.md"]) {
		const path = join(ROOT, rel);
		if (!existsSync(path)) {
			fail(`${rel} is missing`);
			continue;
		}
		const content = readFileSync(path, "utf8");
		if (content.includes("\u2014")) {
			fail(`${rel} contains an em dash`);
		}
		// Check for semicolons outside fenced and inline code blocks
		const withoutFenced = content.replace(/```[\s\S]*?```/g, "");
		const withoutInline = withoutFenced.replace(/`[^`]*`/g, "");
		if (withoutInline.includes(";")) {
			fail(`${rel} contains a semicolon outside code blocks`);
		}
	}
}

function checkMotifs(tokens) {
	const motifsPath = join(ROOT, "css", "motifs.css");
	if (!existsSync(motifsPath)) {
		fail("css/motifs.css is missing");
		return;
	}
	const motifsCss = readFileSync(motifsPath, "utf8");
	if (motifsCss.includes("\u2014")) {
		fail("css/motifs.css contains an em dash");
	}
	if (!/^@layer\s+cp\.tokens,\s*cp\.base,\s*cp\.components,\s*cp\.syntax,\s*cp\.motion,\s*cp\.motifs;/m.test(motifsCss)) {
		fail("css/motifs.css missing cascade layer order ending in cp.motifs");
	}
	if (!/@layer\s+cp\.motifs\s*\{/.test(motifsCss)) {
		fail("css/motifs.css missing @layer cp.motifs block");
	}

	const requiredSelectors = [
		".corner-sweep-tr",
		".corner-sweep-tl",
		".corner-sweep-br",
		".corner-sweep-bl",
		".link-expressive",
		".highlight",
		".list-geometric",
		".accent-stripe-edge",
		".accent-dots",
		".ticket",
		".ticket-main",
		".ticket-stub",
	];
	for (const sel of requiredSelectors) {
		if (!motifsCss.includes(sel)) {
			fail(`css/motifs.css missing expected motif selector ${sel}`);
		}
	}

	// Keep core components.css and dist/bundle.css lean (motifs remain opt-in)
	const componentsCss = readFileSync(join(ROOT, "css", "components.css"), "utf8");
	for (const sel of [".corner-sweep-tr", ".link-expressive", ".list-geometric", ".accent-stripe-edge", ".accent-dots", ".ticket-stub"]) {
		if (componentsCss.includes(sel)) {
			fail(`css/components.css should not include opt-in motif selector ${sel}`);
		}
	}
	const bundleCss = readFileSync(join(ROOT, "dist", "bundle.css"), "utf8");
	if (/@layer\s+cp\.motifs\b/.test(bundleCss)) {
		fail("dist/bundle.css should stay lean and exclude opt-in @layer cp.motifs");
	}

	// Reduced-motion gating and contrast-safe token usage in css/motifs.css
	if (!/@media\s*\(hover:\s*hover\)\s*and\s*\(prefers-reduced-motion:\s*no-preference\)/.test(motifsCss)) {
		fail("css/motifs.css must gate .link-expressive hover offset shift under hover + prefers-reduced-motion: no-preference");
	}
	if (!/@media\s*\(prefers-reduced-motion:\s*reduce\)/.test(motifsCss)) {
		fail("css/motifs.css missing prefers-reduced-motion: reduce rule");
	}
	if (/\.link-expressive[^{]*\{[^}]*text-decoration-color:\s*var\(--coral(?:-fill)?\)/.test(motifsCss)) {
		fail("css/motifs.css .link-expressive uses raw --coral/--coral-fill instead of AA --coral-text");
	}
	if (!/\.link-expressive:hover\s*\{[^}]*text-decoration-color:\s*var\(--coral-text\)/.test(motifsCss)) {
		fail("css/motifs.css .link-expressive:hover missing AA var(--coral-text) underline flip");
	}
	if (!/\.accent-dots\s*\{[^}]*var\(--line-subtle\)/.test(motifsCss)) {
		fail("css/motifs.css .accent-dots must draw tonal dots with var(--line-subtle) for AA text legibility");
	}
	if (!/\.ticket-stub\s+\.text-muted\s*\{[^}]*color:\s*var\(--on-accent\)/.test(motifsCss)) {
		fail("css/motifs.css missing --on-accent override for .text-muted inside toned .ticket-stub");
	}
	if (!/\.ticket-stub\s+:focus-visible\s*\{[^}]*outline-color:\s*var\(--on-accent\)/.test(motifsCss)) {
		fail("css/motifs.css missing --on-accent :focus-visible override inside toned .ticket-stub");
	}

	// Verify preview loads opt-in motifs.css
	const previewHtml = readFileSync(join(ROOT, "preview", "index.html"), "utf8");
	if (!/<link\s+rel="stylesheet"\s+href="\.\.\/css\/motifs\.css"\s*>/i.test(previewHtml)) {
		fail('preview/index.html missing <link rel="stylesheet" href="../css/motifs.css">');
	}

	if (!tokens) return;

	// WCAG AA contrast verification for all motif pairings in dark and light themes
	const onAccent = tokens.color.ink.dark["on-accent"].$value;
	checkContrast("motif highlight butter vs on-accent", onAccent, tokens.color.accent.butter.fill.$value);
	checkContrast("motif highlight mint vs on-accent", onAccent, tokens.color.accent.mint.fill.$value);

	for (const mode of ["dark", "light"]) {
		const surf = tokens.color.surface[mode];
		const ink = tokens.color.ink[mode];
		const dotPigment = tokens.color.border[mode].hairline.$value;

		// Expressive links: cobalt rest underline (>= 3:1 UI non-text) and coral-text hover underline (>= 4.5:1)
		for (const sKey of ["bg", "bg-2", "card"]) {
			checkContrast(`motif ${mode} link-expressive cobalt underline vs ${sKey}`, ink.cobalt.$value, surf[sKey].$value, 3.0);
			checkContrast(
				`motif ${mode} link-expressive coral-text underline vs ${sKey}`,
				tokens.color.accent.coral.text[mode].$value,
				surf[sKey].$value,
			);
		}

		// Polka-dot patch: primary and secondary ink directly against dot pigment
		checkContrast(`motif ${mode} accent-dots primary ink vs dot pigment`, ink.primary.$value, dotPigment);
		checkContrast(`motif ${mode} accent-dots secondary ink vs dot pigment`, ink.secondary.$value, dotPigment);

		// Diagonal stripe edge toned bands: accent-text vs bg-2
		for (const accent of ACCENTS) {
			checkContrast(
				`motif ${mode} accent-stripe-edge ${accent} vs bg-2`,
				tokens.color.accent[accent].text[mode].$value,
				surf["bg-2"].$value,
			);
		}

		// Ticket main (card) and default stub (bg-2) text contrast
		checkContrast(`motif ${mode} ticket-main primary ink vs card`, ink.primary.$value, surf.card.$value);
		checkContrast(`motif ${mode} ticket-main secondary ink vs card`, ink.secondary.$value, surf.card.$value);
		checkContrast(`motif ${mode} ticket-stub primary ink vs bg-2`, ink.primary.$value, surf["bg-2"].$value);
		checkContrast(`motif ${mode} ticket-stub secondary ink vs bg-2`, ink.secondary.$value, surf["bg-2"].$value);
	}

	// Toned ticket stubs: on-accent copy and focus ring vs all 6 pastel fills
	for (const accent of ACCENTS) {
		checkContrast(`motif ticket-stub ${accent} fill vs on-accent`, onAccent, tokens.color.accent[accent].fill.$value);
	}
}

function checkThemesAligned(tokens) {
	const mermaidPath = join(ROOT, "themes", "mermaid.json");
	try {
		const mermaid = JSON.parse(readFileSync(mermaidPath, "utf8"));
		for (const mode of ["dark", "light"]) {
			if (mermaid[mode]?.themeVariables?.background !== tokens.color.surface[mode].bg.$value) {
				fail(`themes/mermaid.json ${mode}.themeVariables.background does not match tokens.json`);
			}
		}
	} catch (err) {
		fail(`themes/mermaid.json failed to parse: ${err.message}`);
	}

	for (const mode of ["dark", "light"]) {
		const ghosttyPath = join(ROOT, "themes", `ghostty-${mode}`);
		const txt = readFileSync(ghosttyPath, "utf8").toLowerCase();
		ANSI_SLOTS.forEach((slot, idx) => {
			const expected = `palette = ${idx}=${tokens.color.ansi[mode][slot].$value.toLowerCase()}`;
			if (!txt.includes(expected)) {
				fail(`themes/ghostty-${mode} missing expected ${expected}`);
			}
		});
	}
}

const stripCssComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");
const escapeRe = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Return the body of the first top-level-in-layer rule whose selector list is exactly `selector`.
 * Rules inside the cp.* layer are indented with one tab, nested media rules with two.
 */
function ruleBody(css, selector, indent = "\t") {
	const re = new RegExp(`\\n${indent}${escapeRe(selector)}\\s*\\{([^}]*)\\}`);
	return css.match(re)?.[1] ?? null;
}

function lastDecl(body, prop) {
	if (!body) return null;
	const matches = [...body.matchAll(new RegExp(`(?:^|[;{\\s])${escapeRe(prop)}\\s*:\\s*([^;]+);`, "g"))];
	return matches.length ? matches[matches.length - 1][1].replace(/\s+/g, " ").trim() : null;
}

const SIGNATURE_RADIUS = "var(--shape-signature, var(--radius) var(--radius-cut) var(--radius) var(--radius-crisp))";

function checkAsymmetryAndGlaze(tokens, scopes) {
	const dark = scopes.dark;
	assertScopeDecl("dark :root", dark, "--radius-cut", tokens.radius?.cut?.$value ?? "");
	assertScopeDecl("dark :root", dark, "--radius-crisp", tokens.radius?.crisp?.$value ?? "");
	const sig = tokens.radius?.signature?.$value;
	const expectedSig = `${tokens.radius?.base?.$value} ${tokens.radius?.cut?.$value} ${tokens.radius?.base?.$value} ${tokens.radius?.crisp?.$value}`;
	if (sig !== expectedSig) {
		fail(`tokens.json radius.signature (${sig}) must equal base cut base crisp (${expectedSig})`);
	}
	if (dark.has("--shape-signature")) {
		fail("css/tokens.css must not resolve --shape-signature on :root (it would freeze --radius before scoped overrides)");
	}

	// Level 1 signature cut on every Loud container, resolved per element
	const componentsCss = stripCssComments(readFileSync(join(ROOT, "css", "components.css"), "utf8"));
	for (const sel of [".card-loud", ".instrument-panel", ".sheet", ".lightbox"]) {
		const radius = lastDecl(ruleBody(componentsCss, sel), "border-radius");
		if (radius !== SIGNATURE_RADIUS) {
			fail(`css/components.css ${sel} border-radius must be ${SIGNATURE_RADIUS} (Asymmetry Level 1), got ${radius ?? "missing"}`);
		}
	}

	// Glaze: tokens and CSS agree exactly, three speck layers, intended selectors, cobalt excluded, ordered after fills
	const alpha = tokens.texture?.glaze?.speckAlpha?.$value;
	const speck = tokens.texture?.glaze?.speckColor?.$value;
	const gridSizes = tokens.texture?.glaze?.gridSizes?.$value;
	if (typeof alpha !== "number" || !HEX_RE.test(speck ?? "") || typeof gridSizes !== "string") {
		fail("tokens.json texture.glaze.speckAlpha, speckColor and gridSizes are required");
		return null;
	}
	const speckDecl = dark.get("--glaze-speck") ?? "";
	const speckMatch = speckDecl.match(/^color-mix\(in srgb,\s*(#[0-9a-f]{6})\s+(\d+(?:\.\d+)?)%,\s*transparent\)$/);
	if (!speckMatch || speckMatch[1] !== speck.toLowerCase() || Number(speckMatch[2]) / 100 !== alpha) {
		fail(`css/tokens.css --glaze-speck (${speckDecl}) must be color-mix(in srgb, ${speck} ${alpha * 100}%, transparent) exactly`);
	}
	const glazeDecl = dark.get("--glaze") ?? "";
	const layers = glazeDecl.match(/radial-gradient\(/g)?.length ?? 0;
	const speckRefs = glazeDecl.match(/var\(--glaze-speck\)/g)?.length ?? 0;
	if (layers !== 3 || speckRefs !== 3 || /#[0-9a-f]{3,8}|rgba?\(/i.test(glazeDecl)) {
		fail(`css/tokens.css --glaze must be exactly three radial-gradient layers painted only with var(--glaze-speck) (found ${layers} layers, ${speckRefs} refs)`);
	}
	if ((dark.get("--glaze-size") ?? "") !== gridSizes.toLowerCase()) {
		fail(`css/tokens.css --glaze-size must match tokens.json texture.glaze.gridSizes (${gridSizes})`);
	}
	const glazeRule = componentsCss.match(/\n\t:is\(([^)]*)\):not\(\.btn-primary\)\s*\{([^}]*)\}/);
	if (!glazeRule || lastDecl(glazeRule[2], "background-image") !== "var(--glaze)") {
		fail("css/components.css glaze rule must be :is(...):not(.btn-primary) { background-image: var(--glaze) }");
	} else {
		const sels = glazeRule[1].split(",").map((x) => x.trim());
		for (const want of [".btn", ".icon-btn", ".theme-toggle", ".banner", ".banner[data-tone]"]) {
			if (!sels.includes(want)) fail(`css/components.css glaze rule must include ${want}`);
		}
		const lastFill = Math.max(componentsCss.indexOf("\n\t.btn-sakura {"), componentsCss.indexOf('\n\t.banner[data-tone="violet"] {'));
		if (glazeRule.index < lastFill) {
			fail("css/components.css glaze rule must come after every fill rule so background shorthands cannot reset it");
		}
	}
	const tokensCss = stripCssComments(readFileSync(join(ROOT, "css", "tokens.css"), "utf8"));
	if (!/@media\s*\(prefers-contrast:\s*more\)\s*\{\s*:root\s*\{\s*--glaze:\s*none;/.test(tokensCss)) {
		fail("css/tokens.css must set --glaze: none under prefers-contrast: more");
	}

	// Contrast: plain fill and worst case (three specks stacked on one pixel) against each label ink
	const stacked = 1 - (1 - alpha) ** 3;
	const lines = [];
	for (const mode of ["dark", "light"]) {
		const onAccent = tokens.color.ink[mode]["on-accent"].$value;
		for (const accent of ACCENTS) {
			const fill = tokens.color.accent[accent].fill.$value;
			for (const [label, pct] of [["plain", alpha * 100], ["stacked", stacked * 100]]) {
				const r = checkContrast(`glaze ${mode} ${accent} ${label} speck vs on-accent`, onAccent, compositeSrgb(speck, pct, fill));
				if (mode === "dark" && label === "stacked") lines.push(`${accent} ${r?.toFixed(2)}`);
			}
		}
		const card = tokens.color.surface[mode].card.$value;
		for (const [label, pct] of [["plain", alpha * 100], ["stacked", stacked * 100]]) {
			checkContrast(`glaze ${mode} neutral .btn ${label} speck vs ink`, tokens.color.ink[mode].primary.$value, compositeSrgb(speck, pct, card));
		}
	}
	return `  - glaze worst case (${(stacked * 100).toFixed(1)}% stacked speck) vs on-accent: ${lines.join(", ")}`;
}

function checkAsymmetryMotifs(tokens) {
	const motifsCss = stripCssComments(readFileSync(join(ROOT, "css", "motifs.css"), "utf8"));
	const motifRoot = ruleBody(motifsCss, ":root");
	for (const sel of [".tilt", ".sticker", ".has-sticker", ".squiggle", ".stack-tile", ".stack-tile::before", ".bleed", ".bleed::after", ".bleed-label"]) {
		if (!ruleBody(motifsCss, sel)) {
			fail(`css/motifs.css missing asymmetry motif rule ${sel}`);
		}
	}
	for (const [prop, tokenPath, value] of [
		["--motif-tilt", "tilt", tokens?.asymmetry?.tilt?.$value],
		["--motif-sticker-tilt", "stickerTilt", tokens?.asymmetry?.stickerTilt?.$value],
		["--motif-stack-tilt", "stackTilt", tokens?.asymmetry?.stackTilt?.$value],
	]) {
		if (lastDecl(motifRoot, prop) !== value) {
			fail(`css/motifs.css ${prop} (${lastDecl(motifRoot, prop)}) must match tokens.json asymmetry.${tokenPath} (${value})`);
		}
	}
	if (lastDecl(ruleBody(motifsCss, ".stack-tile::before"), "box-shadow")) {
		fail("css/motifs.css .stack-tile::before must not cast a shadow (single ink shadow direction)");
	}
	if (lastDecl(ruleBody(motifsCss, ".stack-tile::before"), "border-radius") !== SIGNATURE_RADIUS) {
		fail("css/motifs.css .stack-tile::before must use the signature radius");
	}
	if (lastDecl(ruleBody(motifsCss, ".bleed"), "overflow")) {
		fail("css/motifs.css .bleed must not set overflow (it would clip child Loud shadows and focus outlines)");
	}
	const label = ruleBody(motifsCss, ".bleed-label");
	if (lastDecl(label, "background") !== "var(--bg)" || lastDecl(label, "color") !== "var(--ink)") {
		fail("css/motifs.css .bleed-label must be an opaque var(--bg) plate with var(--ink) type");
	}
	if (/url\(\s*["']?data:/i.test(motifsCss)) {
		fail("css/motifs.css must not use data: URLs (blocked by img-src 'self'), ship a same-origin asset instead");
	}
	if (!existsSync(join(ROOT, "assets", "squiggle.svg"))) {
		fail("assets/squiggle.svg is missing (used by .squiggle mask)");
	}
	if (!/@media\s*\(forced-colors:\s*active\)\s*\{\s*\.squiggle\s*\{[^}]*mask:\s*none/.test(motifsCss)) {
		fail("css/motifs.css .squiggle needs a forced-colors fallback rule");
	}
	if (!/@media\s*\(prefers-contrast:\s*more\)\s*\{\s*\.bleed::after,\s*\.stack-tile::before\s*\{\s*display:\s*none;/.test(motifsCss)) {
		fail("css/motifs.css must hide Level 3 provocations (.bleed::after, .stack-tile::before) under prefers-contrast: more");
	}
	const componentsCss = stripCssComments(readFileSync(join(ROOT, "css", "components.css"), "utf8"));
	for (const sel of [".tilt", ".sticker", ".squiggle", ".stack-tile", ".bleed"]) {
		if (new RegExp(`${escapeRe(sel)}(?![a-z-])`).test(componentsCss)) {
			fail(`css/components.css should not include opt-in asymmetry motif ${sel}`);
		}
	}
}

const tokenResult = checkTokens();
checkTailwindAliases();
checkBundleFreshness();
checkExports();
checkNoStaticDotHtmlSinks();
checkPreviewCspAndAssets();
checkThemeRuntimeRegressions();
checkDocsHygiene();
checkComponentRecipes();
checkMotifs(tokenResult?.tokens);
if (tokenResult) checkThemesAligned(tokenResult.tokens);
checkAsymmetryMotifs(tokenResult?.tokens);
const contrastLines = tokenResult ? checkAllContrasts(tokenResult.tokens, tokenResult.scopes) : [];
const glazeLine = tokenResult ? checkAsymmetryAndGlaze(tokenResult.tokens, tokenResult.scopes) : null;

if (failures.length > 0) {
	console.error("crunchy-plum check FAILED:");
	for (const msg of failures) {
		console.error(`  - ${msg}`);
	}
	process.exit(1);
}

console.log("crunchy-plum check PASSED:");
console.log("  - tokens.json valid and aligned scope-by-scope with css/tokens.css (dark, auto-light, explicit-light)");
console.log("  - css/tailwind.css exposes explicit -fill and -text tokens only (zero ambiguous bare pastel aliases)");
console.log("  - dist/bundle.css matches fresh build");
console.log("  - package.json subpath exports resolved (including opt-in ./motifs.css)");
console.log("  - css/components.css validated (canonical topbar recipes, 1.5px --line-c secondary pills, shadow-free inputs, and .instrument-panel dark canvas)");
console.log("  - css/motifs.css validated (@layer cp.motifs, opt-in isolation from components.css/bundle.css, reduced motion, and dark/light WCAG AA contrast)");
console.log("  - no static dot-access HTML sinks (.innerHTML/.outerHTML/.insertAdjacentHTML/document.write) in js/ or preview/");
console.log("  - preview/index.html passes strict CSP checks (zero inline scripts, style tags, or style attributes) and SVG assets are valid XML with zero <text> fallback risk");
console.log("  - js/theme.js regressions passed (pre-paint < / U+2028 / U+2029 escaping, storage-throw fallback, theme-color sync, onChange on init, stable toggle label)");
console.log("  - WCAG AA contrast (>= 4.5:1) verified across all 6 pastel pairs, primary/muted inks, cobalt buttons, 16 syntax roles, 10 markdown roles, composited diffs, copy focus rings, and 30 ANSI foreground slots:");
for (const line of contrastLines) {
	console.log(line);
}
console.log("  - Asymmetry Level 1 signature cut resolved per Loud container, Level 2/3 motifs opt-in, Level 3 hidden under prefers-contrast: more");
if (glazeLine) console.log(glazeLine);
