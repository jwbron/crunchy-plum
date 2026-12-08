import { bindThemeToggle } from "../js/theme.js";

const STORAGE_KEY = "crunchy-plum.portfolio.theme";

bindThemeToggle({
	storageKey: STORAGE_KEY,
	toggleEl: document.getElementById("theme-toggle"),
	metaEl: document.querySelector('meta[name="theme-color"]'),
});

// Mark the plate index link for the plate crossing the middle band of the viewport.
const indexLinks = new Map(
	[...document.querySelectorAll('.pf-index a[href^="#plate-"]')].map((link) => [link.getAttribute("href").slice(1), link]),
);

function markCurrentPlate(id) {
	for (const [plateId, link] of indexLinks) {
		if (plateId === id) link.setAttribute("aria-current", "location");
		else link.removeAttribute("aria-current");
	}
}

if ("IntersectionObserver" in globalThis) {
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) markCurrentPlate(entry.target.id);
			}
		},
		{ rootMargin: "-45% 0px -50% 0px" },
	);
	// The intro has no index link, so reaching it clears the current marker.
	for (const id of ["intro", ...indexLinks.keys()]) {
		const section = document.getElementById(id);
		if (section) observer.observe(section);
	}
}
