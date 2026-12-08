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

// Plate index: aria-current="location" follows the fragment first, then the plate crossing a reading line
// 40% down the viewport. Plates 05 and 06 (and 09 and 10 on wide screens) share a row, so ties go to the fragment
// target, then DOM order.
const indexLinks = new Map(
	[...document.querySelectorAll('.pf-index a[href^="#plate-"]')].map((link) => [link.getAttribute("href").slice(1), link]),
);
const plates = [...indexLinks.keys()].map((id) => document.getElementById(id)).filter(Boolean);

function markCurrentPlate(id) {
	for (const [plateId, link] of indexLinks) {
		if (plateId === id) link.setAttribute("aria-current", "location");
		else link.removeAttribute("aria-current");
	}
}

function plateAtReadingLine() {
	const line = window.innerHeight * 0.4;
	const crossing = plates.filter((plate) => {
		const rect = plate.getBoundingClientRect();
		return rect.top <= line && rect.bottom > line;
	});
	if (crossing.length === 0) return null;
	const fragment = decodeURIComponent(location.hash.slice(1));
	return (crossing.find((plate) => plate.id === fragment) ?? crossing[0]).id;
}

// After a fragment jump the plate can land below the reading line on short viewports. Keep the fragment's link
// current while the jump is in flight (smooth scrolling) and after it lands, until the reader scrolls more than
// 64px away from the landing position.
let pinned = null;
let landing = 0;
let arrived = false;
let frame = 0;

function landingFor(el) {
	const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
	const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
	const max = document.documentElement.scrollHeight - window.innerHeight;
	return Math.min(max, Math.max(0, el.getBoundingClientRect().top + window.scrollY - pad - margin));
}

function pin(id) {
	const el = document.getElementById(id);
	pinned = id;
	landing = el ? landingFor(el) : window.scrollY;
	arrived = false;
	markCurrentPlate(id);
}

function update() {
	frame = 0;
	if (pinned) {
		const near = Math.abs(window.scrollY - landing) <= 64;
		if (near) arrived = true;
		if (near || !arrived) {
			markCurrentPlate(pinned);
			return;
		}
		pinned = null;
	}
	markCurrentPlate(plateAtReadingLine());
}

function schedule() {
	if (!frame) frame = requestAnimationFrame(update);
}

const fragmentId = () => decodeURIComponent(location.hash.slice(1));

window.addEventListener("scroll", schedule, { passive: true });
// Reader input during an in-flight jump counts as arriving, so the distance check takes over from there.
for (const type of ["wheel", "touchmove", "keydown"]) {
	window.addEventListener(type, () => {
		if (pinned) arrived = true;
	}, { passive: true });
}
window.addEventListener("resize", schedule, { passive: true });
window.addEventListener("hashchange", () => {
	if (indexLinks.has(fragmentId())) {
		pin(fragmentId());
		schedule();
	} else {
		pinned = null;
		schedule();
	}
});

if (indexLinks.has(fragmentId())) {
	pin(fragmentId());
	schedule();
} else {
	update();
}
