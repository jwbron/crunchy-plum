(function () {
	var t;
	try {
		t = localStorage.getItem("crunchy-plum.portfolio.theme");
	} catch (e) {}
	if (t !== "light" && t !== "dark") {
		try {
			t = matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark";
		} catch (e) {
			t = "dark";
		}
	}
	document.documentElement.dataset.theme = t;
	var m = document.querySelector('meta[name="theme-color"]');
	if (m) m.setAttribute("content", t === "light" ? "#f1ecf7" : "#251e37");
})();
