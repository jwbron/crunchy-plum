(function () {
	const SVG_NS = "http://www.w3.org/2000/svg";
	const STORAGE_KEY = "crunchy-plum.preview.theme";
	const THEME_COLORS = { dark: "#251e37", light: "#f1ecf7" };

	const ACCENTS = [
		{ name: "coral", fill: "#f2a28c", darkText: "#f2a28c", lightText: "#a8361c", fillRatio: "7.85:1", darkRatio: "6.58-7.82:1", lightRatio: "5.02-6.27:1" },
		{ name: "butter", fill: "#f2d58c", darkText: "#f2d58c", lightText: "#7a5a00", fillRatio: "11.16:1", darkRatio: "9.35-11.12:1", lightRatio: "4.89-6.12:1" },
		{ name: "mint", fill: "#9fd6c0", darkText: "#9fd6c0", lightText: "#1a6b60", fillRatio: "9.77:1", darkRatio: "8.20-9.74:1", lightRatio: "4.85-6.07:1" },
		{ name: "sakura", fill: "#efb0c7", darkText: "#efb0c7", lightText: "#9d2758", fillRatio: "8.90:1", darkRatio: "7.46-8.87:1", lightRatio: "5.62-7.03:1" },
		{ name: "peri", fill: "#93a6ee", darkText: "#93a6ee", lightText: "#2c4cc4", fillRatio: "6.79:1", darkRatio: "5.69-6.77:1", lightRatio: "5.48-6.85:1" },
		{ name: "violet", fill: "#b8a1e0", darkText: "#b8a1e0", lightText: "#6941a8", fillRatio: "7.00:1", darkRatio: "5.87-6.98:1", lightRatio: "5.51-6.89:1" },
	];

	function svgEl(tag, attrs) {
		const node = document.createElementNS(SVG_NS, tag);
		for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
		return node;
	}

	function buildInlineMark() {
		const svg = svgEl("svg", { class: "mark", viewBox: "0 0 64 24", "aria-hidden": "true", focusable: "false" });
		svg.append(
			svgEl("circle", { cx: "10", cy: "12", r: "7", class: "mark-coral" }),
			svgEl("polygon", { points: "32,3.5 40.5,12 32,20.5 23.5,12", class: "mark-butter" }),
			svgEl("path", { d: "M47 18.5 L54 5.5 L61 18.5 Z", class: "mark-peri" }),
		);
		return svg;
	}

	function buildWorkingTrio(options) {
		const root = document.createElement("div");
		root.className = "working-indicator";
		root.setAttribute("role", "status");
		const svg = svgEl("svg", { class: "working-shapes", viewBox: "0 0 64 28", "aria-hidden": "true", focusable: "false" });
		svg.append(
			svgEl("circle", { class: "working-shape working-s1 mark-coral", cx: "10", cy: "17", r: "6" }),
			svgEl("polygon", { class: "working-shape working-s2 mark-butter", points: "32,10 39,17 32,24 25,17" }),
			svgEl("polygon", { class: "working-shape working-s3 mark-peri", points: "54,11 60.5,23 47.5,23" }),
		);
		root.append(svg);
		if (options?.brand) {
			const brand = document.createElement("span");
			brand.className = "working-brand";
			brand.textContent = options.brand;
			root.append(brand);
		}
		if (options?.text) {
			const text = document.createElement("span");
			text.className = "working-text";
			text.textContent = options.text;
			root.append(text);
		}
		return root;
	}

	function buildHeroTrio(options) {
		const svg = svgEl("svg", {
			class: "hero-stage",
			viewBox: "0 0 184 88",
			role: "img",
			"aria-label": options?.label || "crunchy-plum geometric trio",
			focusable: "false",
		});
		const shadows = svgEl("g", { class: "hero-shadows", transform: "translate(5 5)" });
		shadows.append(
			svgEl("circle", { class: "hero-shadow hero-s1", cx: "36", cy: "50", r: "18" }),
			svgEl("polygon", { class: "hero-shadow hero-s2", points: "92,28 114,50 92,72 70,50" }),
			svgEl("polygon", { class: "hero-shadow hero-s3", points: "148,31 167,67 129,67" }),
		);
		const shapes = svgEl("g", { class: "hero-shapes" });
		shapes.append(
			svgEl("circle", { class: "hero-shape hero-g1 mark-coral", cx: "36", cy: "50", r: "18" }),
			svgEl("polygon", { class: "hero-shape hero-g2 mark-butter", points: "92,28 114,50 92,72 70,50" }),
			svgEl("polygon", { class: "hero-shape hero-g3 mark-peri", points: "148,31 167,67 129,67" }),
		);
		svg.append(shadows, shapes);
		return svg;
	}

	let activeBuilders = {
		createInlineMark: buildInlineMark,
		createWorkingTrio: buildWorkingTrio,
		createHeroTrio: buildHeroTrio,
	};

	let motionPaused = false;

	function replayHeroMark(slotEl, label) {
		slotEl.replaceChildren(activeBuilders.createHeroTrio({ label }));
	}

	function mountMarks(builders) {
		activeBuilders = builders;
		document.getElementById("nav-mark-slot").replaceChildren(builders.createInlineMark());
		document.getElementById("hero-mark-slot").replaceChildren(builders.createHeroTrio({ label: "crunchy-plum geometric trio" }));
		document.getElementById("inline-mark-demo").replaceChildren(builders.createInlineMark());
		const workingEl = builders.createWorkingTrio({ brand: "crunchy-plum", text: "Checking contrast..." });
		if (motionPaused) workingEl.classList.add("is-paused");
		document.getElementById("working-mark-demo").replaceChildren(workingEl);
		document.getElementById("hero-mark-demo").replaceChildren(builders.createHeroTrio({ label: "crunchy-plum hero trio" }));
	}

	function renderAccentMatrix() {
		const container = document.getElementById("accent-matrix");
		container.replaceChildren();
		const theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";

		for (const item of ACCENTS) {
			const card = document.createElement("article");
			card.className = "card accent-card";

			const head = document.createElement("div");
			head.className = "card-head accent-card-head";

			const pill = document.createElement("span");
			pill.className = "pill";
			pill.dataset.tone = item.name;
			pill.textContent = `${item.name} · ${item.fill}`;

			const fillBadge = document.createElement("span");
			fillBadge.className = "mono text-muted accent-fill-ratio";
			fillBadge.textContent = `fill ${item.fillRatio}`;

			head.append(pill, fillBadge);

			const textLine = document.createElement("div");
			textLine.className = `mono text-${item.name} accent-text-spec`;
			const activeHex = theme === "light" ? item.lightText : item.darkText;
			const activeRatio = theme === "light" ? item.lightRatio : item.darkRatio;
			textLine.textContent = `--${item.name}-text: ${activeHex} (${activeRatio})`;

			const samples = document.createElement("div");
			samples.className = "accent-samples";

			for (const [label, bgClass] of [
				["bg", "accent-sample-bg"],
				["bg-2", "accent-sample-bg-2"],
				["card", "accent-sample-card"],
			]) {
				const box = document.createElement("div");
				box.className = `accent-sample ${bgClass} text-${item.name}`;
				box.textContent = "Aa";
				const sub = document.createElement("small");
				sub.textContent = label;
				box.append(sub);
				samples.append(box);
			}

			card.append(head, textLine, samples);
			container.append(card);
		}
	}

	const themePill = document.getElementById("active-theme-pill");
	const toggleBtn = document.getElementById("theme-toggle");
	const metaEl = document.querySelector('meta[name="theme-color"]');

	function syncThemeUi(theme) {
		const resolved = theme === "light" ? "light" : "dark";
		document.documentElement.dataset.theme = resolved;
		toggleBtn.setAttribute("aria-pressed", String(resolved === "light"));
		toggleBtn.setAttribute("aria-label", "Light theme");
		if (metaEl) metaEl.setAttribute("content", THEME_COLORS[resolved]);
		themePill.textContent = `theme: ${resolved}`;
		renderAccentMatrix();
	}

	function resolveFallbackTheme() {
		const current = document.documentElement.dataset.theme;
		if (current === "light" || current === "dark") return current;
		try {
			if (matchMedia("(prefers-color-scheme: light)").matches) return "light";
		} catch {}
		return "dark";
	}

	// Mount marks immediately (upgraded to ESM module when served over HTTP/HTTPS).
	mountMarks(activeBuilders);
	syncThemeUi(resolveFallbackTheme());

	let externalThemeBound = false;
	toggleBtn.addEventListener("click", function () {
		if (externalThemeBound) return;
		const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Ignore storage restrictions.
		}
		syncThemeUi(next);
	});

	if (location.protocol === "http:" || location.protocol === "https:") {
		Promise.all([import("../js/theme.js"), import("../js/marks.js")])
			.then(function ([themeMod, marksMod]) {
				externalThemeBound = true;
				mountMarks(marksMod);
				themeMod.bindThemeToggle({
					storageKey: STORAGE_KEY,
					toggleEl: toggleBtn,
					metaEl,
					onChange: syncThemeUi,
				});
			})
			.catch(function () {
				// Fallback remains active.
			});
	}

	// Hero tactile press button
	let pressCount = 0;
	const heroPressBtn = document.getElementById("hero-press-btn");
	heroPressBtn.addEventListener("click", function () {
		pressCount += 1;
		replayHeroMark(document.getElementById("hero-mark-slot"), "crunchy-plum geometric trio");
		showToast(`Pressed ${pressCount} ${pressCount === 1 ? "time" : "times"}: 80ms snap to 1px ink shadow.`, "success");
	});

	// Replay hero hop on click/pointer hover on hero mark demo
	const heroMarkBtn = document.getElementById("hero-mark-btn");
	heroMarkBtn.addEventListener("click", function () {
		replayHeroMark(document.getElementById("hero-mark-slot"), "crunchy-plum geometric trio");
	});
	document.getElementById("replay-hero-demo-btn").addEventListener("click", function () {
		replayHeroMark(document.getElementById("hero-mark-demo"), "crunchy-plum hero trio");
	});

	// WCAG 2.2.2 pause/play toggle for simulated working indicator
	const pauseMotionBtn = document.getElementById("pause-motion-btn");
	pauseMotionBtn.addEventListener("click", function () {
		motionPaused = !motionPaused;
		const working = document.querySelector("#working-mark-demo .working-indicator");
		if (working) working.classList.toggle("is-paused", motionPaused);
		pauseMotionBtn.setAttribute("aria-pressed", String(motionPaused));
		pauseMotionBtn.textContent = motionPaused ? "Resume motion" : "Pause motion";
	});

	// Interactive native dialog sheet
	const sheet = document.getElementById("demo-sheet");
	document.getElementById("open-sheet-btn").addEventListener("click", function () {
		sheet.showModal();
	});
	document.getElementById("close-sheet-btn").addEventListener("click", function () {
		sheet.close();
	});
	document.getElementById("cancel-sheet-btn").addEventListener("click", function () {
		sheet.close();
	});
	document.getElementById("confirm-sheet-btn").addEventListener("click", function () {
		sheet.close();
		showToast("Action confirmed with crunchy-plum dialog.", "success");
	});

	// Interactive native modal dialog drawer (traps focus, supports Escape, restores focus on close)
	const drawer = document.getElementById("demo-drawer");
	document.getElementById("open-drawer-btn").addEventListener("click", function () {
		drawer.showModal();
	});
	document.getElementById("close-drawer-btn").addEventListener("click", function () {
		drawer.close();
	});
	drawer.addEventListener("click", function (event) {
		if (event.target === drawer) drawer.close();
	});

	// Interactive toast
	const toast = document.getElementById("demo-toast");
	let toastTimer = null;
	function showToast(message, tone) {
		toast.textContent = message;
		if (tone) toast.dataset.tone = tone;
		else delete toast.dataset.tone;
		toast.hidden = false;
		clearTimeout(toastTimer);
		toastTimer = setTimeout(function () {
			toast.hidden = true;
		}, 2600);
	}
	document.getElementById("show-toast-btn").addEventListener("click", function () {
		showToast("Hard-bordered toast notification in live theme.", "warning");
	});
	document.getElementById("stamp-ticket-btn").addEventListener("click", function () {
		showToast("Ticket stub stamped via crunchy-plum/motifs.css.", "success");
	});

	// Interactive banner tone cycler
	const tones = ["butter", "mint", "peri", "sakura", "coral", "violet"];
	let toneIdx = 0;
	const bannerEl = document.querySelector(".banner");
	document.getElementById("cycle-banner-btn").addEventListener("click", function () {
		toneIdx = (toneIdx + 1) % tones.length;
		bannerEl.dataset.tone = tones[toneIdx];
	});

	// Interactive copy button (honest error state on clipboard failure)
	const copyBtn = document.getElementById("demo-copy-btn");
	const demoCode = document.getElementById("demo-code");
	let copyTimer = null;
	copyBtn.addEventListener("click", async function () {
		clearTimeout(copyTimer);
		try {
			if (!navigator.clipboard?.writeText) {
				throw new Error("Clipboard API unavailable");
			}
			await navigator.clipboard.writeText(demoCode.textContent || "");
			copyBtn.dataset.copied = "true";
			copyBtn.textContent = "Copied";
		} catch {
			copyBtn.dataset.copied = "error";
			copyBtn.textContent = "Copy failed";
		}
		copyTimer = setTimeout(function () {
			delete copyBtn.dataset.copied;
			copyBtn.textContent = "Copy";
		}, 1400);
	});

	// Interactive Motion section: crisp tab strip, FLIP rubber movement, per-tab scroll-edge stretch, pill pop-in, and spring landing
	const tabList = document.getElementById("demo-tab-list");
	const tabAddBtn = document.getElementById("demo-tab-add");
	const tabReorderBtn = document.getElementById("demo-tab-reorder");
	const tabBounceBtn = document.getElementById("demo-tab-bounce");
	if (tabList && tabAddBtn) {
		const statuses = ["running", "idle", "starting", "dormant"];
		let tabCounter = 8;

		// Dense studio rubber: one weighted push past rest, then a thick-ink settle (matches --ease-squish and --duration-squish).
		const TAB_FLIP_DURATION_MS = 340;
		const TAB_SQUISH_EASING = "cubic-bezier(0.28, 1.32, 0.42, 1)";
		const TAB_SCROLL_BOUNCE_COOLDOWN_MS = 420;
		const TAB_SCROLL_STRETCH_DURATION_MS = 540;
		// Distance-attenuated, time-staggered viscous pull profile for tabs nearest a hit scroll edge.
		const TAB_SCROLL_STRETCH_PROFILE = [
			{ shift: 10, scaleX: 1.045, scaleY: 0.988, delay: 0 },
			{ shift: 5.5, scaleX: 1.028, scaleY: 0.993, delay: 28 },
			{ shift: 2.5, scaleX: 1.014, scaleY: 0.997, delay: 56 },
			{ shift: 1, scaleX: 1.005, scaleY: 0.999, delay: 84 },
		];
		const reducedMotionQuery = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
		const prefersReducedMotion = () => Boolean(reducedMotionQuery?.matches);
		const tabFlipAnimations = new WeakMap();
		const tabScrollStretchAnimations = new WeakMap();
		let lastTabScrollLeft = tabList.scrollLeft;
		let lastTabScrollBounceAt = -Infinity;

		function updateTabFade() {
			const left = tabList.scrollLeft > 4;
			const right = tabList.scrollLeft + tabList.clientWidth < tabList.scrollWidth - 4;
			tabList.dataset.fadeLeft = String(left);
			tabList.dataset.fadeRight = String(right);
		}

		function tabOverflow() {
			return Math.max(0, tabList.scrollWidth - tabList.clientWidth);
		}

		function cancelTabScrollStretch() {
			for (const node of tabList.children) {
				const active = tabScrollStretchAnimations.get(node);
				if (!active) continue;
				tabScrollStretchAnimations.delete(node);
				if (node.style) node.style.transformOrigin = active.prevOrigin;
				active.animation.cancel();
			}
		}

		function clearTabScrollBounce() {
			cancelTabScrollStretch();
		}

		function cancelTabFlipAnimations() {
			for (const node of tabList.children) {
				const active = tabFlipAnimations.get(node);
				if (!active) continue;
				tabFlipAnimations.delete(node);
				active.cancel();
			}
		}

		// Gradual, non-uniform per-tab viscous stretch on the 4 tabs nearest a hit scroll edge, rate-limited so edges never chatter.
		function triggerTabScrollBounce(direction) {
			if (prefersReducedMotion() || tabOverflow() <= 2) return;
			const now = performance.now();
			if (now - lastTabScrollBounceAt < TAB_SCROLL_BOUNCE_COOLDOWN_MS) return;
			lastTabScrollBounceAt = now;
			const items = [...tabList.children];
			if (!items.length) return;
			const ordered = direction === "left" ? items : items.slice().reverse();
			const dirSign = direction === "left" ? -1 : 1;
			const origin = direction === "left" ? "right center" : "left center";
			const count = Math.min(TAB_SCROLL_STRETCH_PROFILE.length, ordered.length);
			for (let i = 0; i < count; i += 1) {
				const node = ordered[i];
				if (node.isConnected === false || typeof node.animate !== "function") continue;
				const existing = tabScrollStretchAnimations.get(node);
				if (existing) {
					tabScrollStretchAnimations.delete(node);
					if (node.style) node.style.transformOrigin = existing.prevOrigin;
					existing.animation.cancel();
				}
				const step = TAB_SCROLL_STRETCH_PROFILE[i];
				const prevOrigin = node.style ? node.style.transformOrigin : "";
				if (node.style) node.style.transformOrigin = origin;
				const animation = node.animate(
					[
						{
							transform: "translateX(0px) scale(1, 1)",
							easing: "cubic-bezier(0.22, 0.86, 0.32, 1)",
						},
						{
							offset: 0.34,
							transform: `translateX(${dirSign * step.shift}px) scale(${step.scaleX}, ${step.scaleY})`,
							easing: "cubic-bezier(0.24, 0.94, 0.38, 1)",
						},
						{
							transform: "translateX(0px) scale(1, 1)",
						},
					],
					{
						duration: TAB_SCROLL_STRETCH_DURATION_MS,
						delay: step.delay,
						composite: "add",
					},
				);
				tabScrollStretchAnimations.set(node, { animation, prevOrigin });
				const restore = function () {
					if (tabScrollStretchAnimations.get(node)?.animation === animation) {
						tabScrollStretchAnimations.delete(node);
						if (node.style) node.style.transformOrigin = prevOrigin;
					}
				};
				animation.addEventListener("finish", restore, { once: true });
				animation.addEventListener("cancel", restore, { once: true });
			}
		}

		function snapshotTabLefts() {
			if (prefersReducedMotion()) return null;
			const lefts = new Map();
			for (const node of tabList.children) {
				const box = node.getBoundingClientRect();
				if (box.width > 0) lefts.set(node, box.left);
			}
			return lefts;
		}

		// FLIP: invert each moved pill back to its old spot, then let it ride --ease-squish home.
		// composite: "add" layers the slide on top of any CSS lift so current and waiting tabs keep their 1px rise.
		function animateTabFlip(beforeLefts) {
			if (!beforeLefts?.size || prefersReducedMotion()) return;
			for (const item of beforeLefts.keys()) {
				const active = tabFlipAnimations.get(item);
				if (!active) continue;
				tabFlipAnimations.delete(item);
				active.cancel();
			}
			const moves = [];
			for (const [item, prevLeft] of beforeLefts) {
				if (!item.isConnected || typeof item.animate !== "function") continue;
				const box = item.getBoundingClientRect();
				if (box.width <= 0) continue;
				const dx = prevLeft - box.left;
				if (Math.abs(dx) > 1) moves.push({ item, dx });
			}
			for (const { item, dx } of moves) {
				const animation = item.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], {
					duration: TAB_FLIP_DURATION_MS,
					easing: TAB_SQUISH_EASING,
					composite: "add",
				});
				tabFlipAnimations.set(item, animation);
				const clear = function () {
					if (tabFlipAnimations.get(item) === animation) tabFlipAnimations.delete(item);
				};
				animation.addEventListener("finish", clear, { once: true });
				animation.addEventListener("cancel", clear, { once: true });
			}
		}

		function onTabListScroll() {
			const current = tabList.scrollLeft;
			const overflow = tabOverflow();
			if (overflow > 2) {
				if (lastTabScrollLeft > 1 && current <= 1) triggerTabScrollBounce("left");
				else if (lastTabScrollLeft < overflow - 1 && overflow - current <= 1) triggerTabScrollBounce("right");
			}
			lastTabScrollLeft = current;
			updateTabFade();
		}

		// Map vertical wheel to horizontal travel, and cushion when the wheel pushes into an edge that is already reached.
		function onTabListWheel(event) {
			if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
			if (Math.abs(event.deltaX) > 0 || !event.deltaY) return;
			const maxScroll = tabOverflow();
			if (maxScroll <= 0) return;
			const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? tabList.clientWidth : 1;
			const delta = event.deltaY * scale;
			const before = tabList.scrollLeft;
			if ((delta < 0 && before <= 0) || (delta > 0 && before >= maxScroll - 1)) {
				triggerTabScrollBounce(delta < 0 ? "left" : "right");
				return;
			}
			tabList.scrollLeft = Math.min(maxScroll, Math.max(0, before + delta));
			if (tabList.scrollLeft !== before) event.preventDefault();
		}

		function tabLabelText(item) {
			return item?.querySelector(".tab-label")?.textContent?.trim() || "tab";
		}

		function disarmAllCloses(exceptBtn) {
			for (const closeBtn of tabList.querySelectorAll('.tab-close[data-armed="true"]')) {
				if (closeBtn === exceptBtn) continue;
				closeBtn.dataset.armed = "false";
				closeBtn.textContent = "×";
				closeBtn.setAttribute("aria-label", `Close ${tabLabelText(closeBtn.closest(".tab-item"))}`);
			}
		}

		function selectTab(item) {
			for (const li of tabList.querySelectorAll(".tab-item")) {
				const isCurrent = li === item;
				li.dataset.current = String(isCurrent);
				const btn = li.querySelector(".tab-btn");
				if (btn) {
					if (isCurrent) btn.setAttribute("aria-current", "true");
					else btn.removeAttribute("aria-current");
				}
			}
			delete item.dataset.attention;
			delete item.dataset.pulse;
			disarmAllCloses(null);
		}

		tabList.addEventListener("scroll", onTabListScroll, { passive: true });
		tabList.addEventListener("wheel", onTabListWheel, { passive: false });
		tabList.addEventListener("keydown", function (event) {
			const target = event.target instanceof Element ? event.target : null;
			if (event.repeat && (event.key === "Enter" || event.key === " ") && target?.closest(".tab-close")) {
				event.preventDefault();
				return;
			}
			if (event.key === "Escape") {
				const armed = tabList.querySelector('.tab-close[data-armed="true"]');
				if (armed) {
					event.preventDefault();
					disarmAllCloses(null);
				}
			}
		});
		tabList.addEventListener("focusout", function (event) {
			const next = event.relatedTarget instanceof Element ? event.relatedTarget : null;
			if (!next || !next.closest('.tab-close[data-armed="true"]')) {
				disarmAllCloses(null);
			}
		});
		window.addEventListener("resize", updateTabFade);
		reducedMotionQuery?.addEventListener?.("change", function () {
			if (prefersReducedMotion()) {
				clearTabScrollBounce();
				cancelTabFlipAnimations();
				tabList.scrollLeft = tabList.scrollLeft;
			}
		});
		updateTabFade();

		let lastArmAt = 0;
		tabList.addEventListener("click", function (event) {
			const target = event.target instanceof Element ? event.target : null;
			if (!target) return;
			const closeBtn = target.closest(".tab-close");
			if (closeBtn instanceof HTMLButtonElement) {
				const item = closeBtn.closest(".tab-item");
				if (!item) return;
				if (closeBtn.dataset.armed === "true") {
					if (event.detail > 1 || performance.now() - lastArmAt < 250) return;
					const wasCurrent = item.dataset.current === "true";
					const next = item.nextElementSibling || item.previousElementSibling;
					const beforeLefts = snapshotTabLefts();
					beforeLefts?.delete(item);
					cancelTabScrollStretch();
					cancelTabFlipAnimations();
					item.remove();
					if (wasCurrent && next) selectTab(next);
					const nextBtn = next?.querySelector(".tab-btn");
					if (nextBtn) nextBtn.focus({ preventScroll: true });
					else tabAddBtn.focus({ preventScroll: true });
					animateTabFlip(beforeLefts);
					lastTabScrollLeft = tabList.scrollLeft;
					updateTabFade();
					return;
				}
				disarmAllCloses(closeBtn);
				closeBtn.dataset.armed = "true";
				closeBtn.textContent = "Confirm close";
				closeBtn.setAttribute("aria-label", `Confirm close ${tabLabelText(item)}`);
				closeBtn.focus({ preventScroll: true });
				const listRect = tabList.getBoundingClientRect();
				const btnRect = closeBtn.getBoundingClientRect();
				if (btnRect.right > listRect.right - 8) {
					tabList.scrollLeft += btnRect.right - (listRect.right - 8);
				} else if (btnRect.left < listRect.left + 8) {
					tabList.scrollLeft -= listRect.left + 8 - btnRect.left;
				}
				updateTabFade();
				lastArmAt = performance.now();
				return;
			}
			const tabBtn = target.closest(".tab-btn");
			if (tabBtn) {
				const item = tabBtn.closest(".tab-item");
				if (item) selectTab(item);
			}
		});

		const tabPauseBtn = document.getElementById("demo-tab-pause");
		const tabStripEl = document.getElementById("demo-tab-strip");
		if (tabPauseBtn && tabStripEl) {
			let tabsPaused = false;
			tabPauseBtn.addEventListener("click", function () {
				tabsPaused = !tabsPaused;
				tabStripEl.classList.toggle("is-paused", tabsPaused);
				tabPauseBtn.setAttribute("aria-pressed", String(tabsPaused));
				tabPauseBtn.textContent = tabsPaused ? "Resume live dots" : "Pause live dots";
			});
		}

		tabAddBtn.addEventListener("click", function () {
			const label = `task-${tabCounter}`;
			const status = statuses[tabCounter % statuses.length];
			tabCounter += 1;

			const li = document.createElement("li");
			li.className = "tab-item";
			if (!prefersReducedMotion()) {
				li.dataset.entering = "true";
				const clearEntering = function (event) {
					if (event.target === li) delete li.dataset.entering;
				};
				li.addEventListener("animationend", clearEntering);
				li.addEventListener("animationcancel", clearEntering);
			}

			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = "tab-btn";

			const dot = document.createElement("span");
			dot.className = "tab-dot";
			dot.dataset.status = status;
			dot.setAttribute("aria-hidden", "true");

			const span = document.createElement("span");
			span.className = "tab-label";
			span.textContent = label;

			btn.append(dot, span);

			const close = document.createElement("button");
			close.type = "button";
			close.className = "tab-close";
			close.dataset.armed = "false";
			close.setAttribute("aria-label", `Close ${label}`);
			close.textContent = "×";

			li.append(btn, close);
			tabList.append(li);
			selectTab(li);
			tabList.scrollTo({ left: tabList.scrollWidth, behavior: prefersReducedMotion() ? "auto" : "smooth" });
			requestAnimationFrame(updateTabFade);
		});

		// Deterministic shuffle that always changes the order, so every press shows a FLIP slide.
		if (tabReorderBtn) {
			let reorderStep = 0;
			tabReorderBtn.addEventListener("click", function () {
				const items = [...tabList.children];
				if (items.length < 2) return;
				reorderStep += 1;
				const reordered =
					reorderStep % 2 === 1
						? [...items.filter((_, i) => i % 2 === 1), ...items.filter((_, i) => i % 2 === 0)]
						: [items[items.length - 1], ...items.slice(0, -1)];
				const beforeLefts = snapshotTabLefts();
				const scrollLeft = tabList.scrollLeft;
				cancelTabScrollStretch();
				cancelTabFlipAnimations();
				tabList.append(...reordered);
				if (tabList.scrollLeft !== scrollLeft) tabList.scrollLeft = scrollLeft;
				lastTabScrollLeft = tabList.scrollLeft;
				animateTabFlip(beforeLefts);
				updateTabFade();
			});
		}

		// Glide to the far edge (right first, then back left) so the scroll handler lands it in the matching cushion.
		if (tabBounceBtn) {
			tabBounceBtn.addEventListener("click", function () {
				const overflow = tabOverflow();
				if (overflow <= 2) return;
				const behavior = prefersReducedMotion() ? "auto" : "smooth";
				const atRight = overflow - tabList.scrollLeft <= 1;
				tabList.scrollTo({ left: atRight ? 0 : overflow, behavior });
			});
		}
	}

	const replaySquishBtn = document.getElementById("replay-squish-btn");
	const demoSquishPill = document.getElementById("demo-squish-pill");
	if (replaySquishBtn && demoSquishPill) {
		replaySquishBtn.addEventListener("click", function () {
			demoSquishPill.classList.remove("enter-squish");
			void demoSquishPill.offsetWidth;
			demoSquishPill.classList.add("enter-squish");
		});
	}

	const replayLandBtn = document.getElementById("replay-land-btn");
	const demoLandStack = document.getElementById("demo-land-stack");
	if (replayLandBtn && demoLandStack) {
		replayLandBtn.addEventListener("click", function () {
			demoLandStack.classList.remove("is-spring-landing");
			void demoLandStack.offsetWidth;
			demoLandStack.classList.add("is-spring-landing");
		});
		demoLandStack.addEventListener("animationend", function () {
			demoLandStack.classList.remove("is-spring-landing");
		});
	}
})();
