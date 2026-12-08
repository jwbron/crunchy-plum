import { bindThemeToggle } from "../js/theme.js";

const STORAGE_KEY = "crunchy-plum.portfolio.theme";

// The toggle ships hidden so it never shows as a dead button when modules cannot load (for example under file://).
const toggleEl = document.getElementById("theme-toggle");
bindThemeToggle({
	storageKey: STORAGE_KEY,
	toggleEl,
	metaEl: document.querySelector('meta[name="theme-color"]'),
});
toggleEl?.removeAttribute("hidden");

// Plate index: aria-current="location" marks the last plate whose top has reached the landing line, the exact offset where a fragment
// jump puts a plate's top (root scroll-padding-top plus the plate's scroll-margin-top), plus 8px. Because jumps land
// on the line by construction, there is no pinned state to get stuck: back and forward navigation, re-activating the
// same link, smooth scrolling and short viewports all reduce to position. Plates 05/06 and 09/10 can share a row, so
// ties go to the fragment target, then DOM order. At the very bottom, where short final plates cannot reach the line,
// the fragment target wins if it is on screen, otherwise the last plate on screen.
const indexLinks = new Map(
	[...document.querySelectorAll('.pf-index a[href^="#plate-"]')].map((link) => [link.getAttribute("href").slice(1), link]),
);
const plates = [...indexLinks.keys()].map((id) => document.getElementById(id)).filter(Boolean);
const fragmentId = () => decodeURIComponent(location.hash.slice(1));

function markCurrentPlate(id) {
	for (const [plateId, link] of indexLinks) {
		if (plateId === id) link.setAttribute("aria-current", "location");
		else link.removeAttribute("aria-current");
	}
}

function landingLine(plate) {
	const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
	const margin = parseFloat(getComputedStyle(plate).scrollMarginTop) || 0;
	return pad + margin + 8;
}

function currentPlate() {
	const fragment = fragmentId();
	const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
	if (atBottom) {
		const onScreen = plates.filter((plate) => {
			const rect = plate.getBoundingClientRect();
			return rect.bottom > 0 && rect.top < window.innerHeight;
		});
		const target = onScreen.find((plate) => plate.id === fragment) ?? onScreen.at(-1);
		if (target) return target.id;
	}
	// The current plate is the last one whose top has reached the landing line, so the gaps between plates
	// keep the previous plate current. Plates sharing a row have the same top and tie.
	const passed = plates
		.map((plate) => ({ plate, top: plate.getBoundingClientRect().top }))
		.filter(({ plate, top }) => top <= landingLine(plate));
	if (passed.length === 0) return null;
	const lastTop = Math.max(...passed.map(({ top }) => top));
	const row = passed.filter(({ top }) => top >= lastTop - 1).map(({ plate }) => plate);
	return (row.find((plate) => plate.id === fragment) ?? row[0]).id;
}

let frame = 0;
function update() {
	frame = 0;
	markCurrentPlate(currentPlate());
}

function schedule() {
	if (!frame) frame = requestAnimationFrame(update);
}

window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", schedule, { passive: true });
window.addEventListener("hashchange", schedule);
update();
