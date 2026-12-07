/**
 * crunchy-plum zero-dependency theme controller.
 * Side-effect-free on import. Each host app supplies its own storageKey.
 *
 * Pre-paint anti-flash snippet for <head> (paste before stylesheets, or load as a same-origin script for strict CSP):
 *   <script>(function(){var t;try{t=localStorage.getItem("crunchy-plum.theme");}catch(e){}if(t!=="light"&&t!=="dark"){try{t=matchMedia("(prefers-color-scheme:light)").matches?"light":"dark";}catch(e){t="dark";}}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?"#f1ecf7":"#251e37");})();</script>
 */

export const THEME_COLORS = Object.freeze({
	dark: "#251e37",
	light: "#f1ecf7",
});

/**
 * Normalize an arbitrary string to "dark" or "light", or null if invalid.
 * @param {unknown} value
 * @returns {"dark" | "light" | null}
 */
export function normalizeTheme(value) {
	return value === "dark" || value === "light" ? value : null;
}

/**
 * Safely retrieve browser localStorage without triggering SSR runtime warnings.
 * @returns {Storage | null}
 */
function getStorage() {
	if (typeof globalThis.window === "undefined") return null;
	try {
		return globalThis.window.localStorage ?? null;
	} catch {
		return null;
	}
}

/**
 * Read persisted or system theme without mutating the DOM.
 * @param {{ storageKey?: string, defaultTheme?: "dark" | "light" | "system" }} [options]
 * @returns {"dark" | "light"}
 */
export function resolveInitialTheme(options = {}) {
	const { storageKey = "crunchy-plum.theme", defaultTheme = "system" } = options;
	try {
		const saved = normalizeTheme(getStorage()?.getItem(storageKey));
		if (saved) return saved;
	} catch {
		// Ignore restricted storage environments.
	}
	if (defaultTheme === "dark" || defaultTheme === "light") {
		return defaultTheme;
	}
	if (typeof globalThis.matchMedia === "function") {
		if (globalThis.matchMedia("(prefers-color-scheme: light)").matches) {
			return "light";
		}
	}
	return "dark";
}

/**
 * Apply a theme to the root element, optional toggle button, and optional theme-color meta tag.
 * Uses a stable accessible name ("Light theme" by default) paired with aria-pressed so screen
 * readers announce the toggle state unambiguously.
 * @param {"dark" | "light"} theme
 * @param {{ root?: HTMLElement, toggleEl?: HTMLElement | null, metaEl?: HTMLMetaElement | null, toggleLabel?: string }} [options]
 * @returns {"dark" | "light"}
 */
export function applyTheme(theme, options = {}) {
	const resolved = normalizeTheme(theme) ?? "dark";
	const root = options.root ?? globalThis.document?.documentElement;
	if (root) {
		root.dataset.theme = resolved;
	}
	const toggleEl = options.toggleEl ?? null;
	if (toggleEl) {
		toggleEl.setAttribute("aria-pressed", String(resolved === "light"));
		toggleEl.setAttribute("aria-label", options.toggleLabel ?? "Light theme");
	}
	const metaEl =
		options.metaEl ??
		globalThis.document?.querySelector?.('meta[name="theme-color"]') ??
		null;
	if (metaEl) {
		metaEl.setAttribute("content", THEME_COLORS[resolved]);
	}
	return resolved;
}

/**
 * Flip the active theme and persist it when storageKey is provided.
 * @param {{ storageKey?: string, root?: HTMLElement, toggleEl?: HTMLElement | null, metaEl?: HTMLMetaElement | null, toggleLabel?: string }} [options]
 * @returns {"dark" | "light"}
 */
export function toggleTheme(options = {}) {
	const root = options.root ?? globalThis.document?.documentElement;
	const current = normalizeTheme(root?.dataset?.theme) ?? "dark";
	const next = current === "dark" ? "light" : "dark";
	applyTheme(next, options);
	if (options.storageKey) {
		try {
			getStorage()?.setItem(options.storageKey, next);
		} catch {
			// Ignore storage write failures.
		}
	}
	return next;
}

/**
 * Initialize the active theme, invoke onChange with the resolved initial theme, and bind a toggle button click handler.
 * When a pre-paint script has already resolved root.dataset.theme, preserves that value unless preserveExisting is false.
 * Returns an object with the active theme and a cleanup function.
 * @param {{ storageKey?: string, defaultTheme?: "dark" | "light" | "system", preserveExisting?: boolean, root?: HTMLElement, toggleEl?: HTMLElement | null, metaEl?: HTMLMetaElement | null, toggleLabel?: string, onChange?: (theme: "dark" | "light") => void }} [options]
 */
export function bindThemeToggle(options = {}) {
	const storageKey = options.storageKey ?? "crunchy-plum.theme";
	const root = options.root ?? globalThis.document?.documentElement;
	const existing = options.preserveExisting === false ? null : normalizeTheme(root?.dataset?.theme);
	const initial =
		existing ??
		resolveInitialTheme({
			storageKey,
			defaultTheme: options.defaultTheme ?? "system",
		});
	applyTheme(initial, options);
	options.onChange?.(initial);

	const onClick = () => {
		const next = toggleTheme({ ...options, storageKey });
		options.onChange?.(next);
	};

	options.toggleEl?.addEventListener("click", onClick);

	return {
		theme: initial,
		destroy() {
			options.toggleEl?.removeEventListener("click", onClick);
		},
	};
}

/**
 * Escape a JSON-serialized string so it is safe to embed inside an HTML <script> element.
 * @param {string} value
 * @returns {string}
 */
function serializeForInlineScript(value) {
	return JSON.stringify(value)
		.replace(/</g, "\\u003c")
		.replace(/\u2028/g, "\\u2028")
		.replace(/\u2029/g, "\\u2029");
}

/**
 * Return a minimal synchronous pre-paint inline script body for SSR or static HTML <head>.
 * Escapes `<`, U+2028, and U+2029 so arbitrary storage keys cannot terminate an enclosing <script> tag.
 * Catches storage failures independently from prefers-color-scheme and syncs meta[name="theme-color"].
 * @param {string} [storageKey]
 * @returns {string}
 */
export function getPrePaintSnippet(storageKey = "crunchy-plum.theme") {
	const key = serializeForInlineScript(String(storageKey));
	return `(function(){var t;try{t=localStorage.getItem(${key});}catch(e){}if(t!=="light"&&t!=="dark"){try{t=matchMedia("(prefers-color-scheme:light)").matches?"light":"dark";}catch(e){t="dark";}}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?"${THEME_COLORS.light}":"${THEME_COLORS.dark}");})();`;
}
