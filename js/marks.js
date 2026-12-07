/**
 * crunchy-plum pure DOM geometric mark builders.
 * Uses document.createElementNS exclusively with zero HTML string parsing.
 */

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Create an SVG element with attributes.
 * @param {string} tag
 * @param {Record<string, string>} attrs
 * @param {Document} doc
 * @returns {SVGElement}
 */
function svgEl(tag, attrs, doc) {
	const node = doc.createElementNS(SVG_NS, tag);
	for (const [key, value] of Object.entries(attrs)) {
		node.setAttribute(key, value);
	}
	return node;
}

/**
 * Build the 64x24 inline lockup mark (coral circle, butter diamond, peri triangle).
 * @param {{ className?: string, label?: string, doc?: Document }} [options]
 * @returns {SVGSVGElement}
 */
export function createInlineMark(options = {}) {
	const doc = options.doc ?? globalThis.document;
	const attrs = {
		class: options.className ? `mark ${options.className}` : "mark",
		viewBox: "0 0 64 24",
		focusable: "false",
	};
	if (options.label) {
		attrs.role = "img";
		attrs["aria-label"] = options.label;
	} else {
		attrs["aria-hidden"] = "true";
	}
	const svg = svgEl("svg", attrs, doc);
	svg.append(
		svgEl("circle", { cx: "10", cy: "12", r: "7", class: "mark-coral" }, doc),
		svgEl("polygon", { points: "32,3.5 40.5,12 32,20.5 23.5,12", class: "mark-butter" }, doc),
		svgEl("path", { d: "M47 18.5 L54 5.5 L61 18.5 Z", class: "mark-peri" }, doc),
	);
	return /** @type {SVGSVGElement} */ (svg);
}

/**
 * Build the animated 64x28 working indicator trio with optional brand and status label.
 * @param {{ brand?: string, text?: string, className?: string, doc?: Document }} [options]
 * @returns {HTMLDivElement}
 */
export function createWorkingTrio(options = {}) {
	const doc = options.doc ?? globalThis.document;
	const root = doc.createElement("div");
	root.className = options.className
		? `working-indicator ${options.className}`
		: "working-indicator";
	root.setAttribute("role", "status");

	const svg = svgEl(
		"svg",
		{
			class: "working-shapes",
			viewBox: "0 0 64 28",
			"aria-hidden": "true",
			focusable: "false",
		},
		doc,
	);
	svg.append(
		svgEl("circle", { class: "working-shape working-s1 mark-coral", cx: "10", cy: "17", r: "6" }, doc),
		svgEl("polygon", { class: "working-shape working-s2 mark-butter", points: "32,10 39,17 32,24 25,17" }, doc),
		svgEl("polygon", { class: "working-shape working-s3 mark-peri", points: "54,11 60.5,23 47.5,23" }, doc),
	);
	root.append(svg);

	if (options.brand) {
		const brandEl = doc.createElement("span");
		brandEl.className = "working-brand";
		brandEl.textContent = options.brand;
		root.append(brandEl);
	}

	if (options.text) {
		const textEl = doc.createElement("span");
		textEl.className = "working-text";
		textEl.textContent = options.text;
		root.append(textEl);
	}

	return root;
}

/**
 * Build the 184x88 animated hero trio with grounded hard offset shadows.
 * @param {{ className?: string, label?: string, doc?: Document }} [options]
 * @returns {SVGSVGElement}
 */
export function createHeroTrio(options = {}) {
	const doc = options.doc ?? globalThis.document;
	const attrs = {
		class: options.className ? `hero-stage ${options.className}` : "hero-stage",
		viewBox: "0 0 184 88",
		focusable: "false",
	};
	if (options.label) {
		attrs.role = "img";
		attrs["aria-label"] = options.label;
	} else {
		attrs["aria-hidden"] = "true";
	}
	const svg = svgEl("svg", attrs, doc);

	const shadows = svgEl("g", { class: "hero-shadows", transform: "translate(5 5)" }, doc);
	shadows.append(
		svgEl("circle", { class: "hero-shadow hero-s1", cx: "36", cy: "50", r: "18" }, doc),
		svgEl("polygon", { class: "hero-shadow hero-s2", points: "92,28 114,50 92,72 70,50" }, doc),
		svgEl("polygon", { class: "hero-shadow hero-s3", points: "148,31 167,67 129,67" }, doc),
	);

	const shapes = svgEl("g", { class: "hero-shapes" }, doc);
	shapes.append(
		svgEl("circle", { class: "hero-shape hero-g1 mark-coral", cx: "36", cy: "50", r: "18" }, doc),
		svgEl("polygon", { class: "hero-shape hero-g2 mark-butter", points: "92,28 114,50 92,72 70,50" }, doc),
		svgEl("polygon", { class: "hero-shape hero-g3 mark-peri", points: "148,31 167,67 129,67" }, doc),
	);

	svg.append(shadows, shapes);
	return /** @type {SVGSVGElement} */ (svg);
}
