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

let frame = 0;
function update() {
	frame = 0;
	markCurrentPlate(plateAtReadingLine());
}

function schedule() {
	if (!frame) frame = requestAnimationFrame(update);
}

window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", schedule, { passive: true });
window.addEventListener("hashchange", () => {
	const fragment = decodeURIComponent(location.hash.slice(1));
	if (indexLinks.has(fragment)) markCurrentPlate(fragment);
	else schedule();
});

if (indexLinks.has(decodeURIComponent(location.hash.slice(1)))) markCurrentPlate(decodeURIComponent(location.hash.slice(1)));
else update();
