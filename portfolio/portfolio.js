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

// Plate index: aria-current="location" marks the last plate whose top has reached the landing line, the exact offset
// where a fragment jump puts a plate's top (root scroll-padding-top plus the plate's scroll-margin-top), plus 8px.
// Jumps land on the line by construction, so there is no pinned state: back and forward navigation, re-activating the
// same link, smooth scrolling and short viewports all reduce to position. Plates 05/06 and 09/10 can share a row.
// Within a tied row, members still crossing the line win, then (in the gap after the row) the member that left last,
// then the fragment target, then DOM order. At the page end the last plate visible below the topbar is current, and
// a visible fragment target overrides it only when its own landing was clamped by the page end.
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
	const max = document.documentElement.scrollHeight - window.innerHeight;
	if (window.scrollY >= max - 2) {
		// At the page end short final plates cannot reach the line. The fragment target wins only when its own
		// landing was clamped by the page end, otherwise the last plate visible below the sticky offset is current.
		const offset = landingLine(plates[0] ?? document.documentElement) - 8;
		const visible = plates.filter((plate) => {
			const rect = plate.getBoundingClientRect();
			return rect.bottom > offset && rect.top < window.innerHeight;
		});
		const target = plates.find((plate) => plate.id === fragment);
		if (target && visible.includes(target)) {
			const landing = target.getBoundingClientRect().top + window.scrollY - (landingLine(target) - 8);
			if (landing > max + 1) return target.id;
		}
		if (visible.length) return visible.at(-1).id;
	}
	// The current plate is the last one whose top has reached the landing line, so the gaps between plates keep the
	// previous plate current. Plates sharing a row have the same top and tie. Within a tied row, members that still
	// cross the line win over members that have already scrolled past it, then the fragment target, then DOM order.
	const passed = plates
		.map((plate) => ({ plate, rect: plate.getBoundingClientRect() }))
		.filter(({ plate, rect }) => rect.top <= landingLine(plate));
	if (passed.length === 0) return null;
	const lastTop = Math.max(...passed.map(({ rect }) => rect.top));
	const row = passed.filter(({ rect }) => rect.top >= lastTop - 1);
	const crossing = row.filter(({ plate, rect }) => rect.bottom > landingLine(plate));
	// When no tied member crosses the line (the gap after a row), the one that left last (lowest bottom) stays current.
	const lowest = Math.max(...row.map(({ rect }) => rect.bottom));
	const pool = (crossing.length ? crossing : row.filter(({ rect }) => rect.bottom >= lowest - 1)).map(({ plate }) => plate);
	return (pool.find((plate) => plate.id === fragment) ?? pool[0]).id;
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
