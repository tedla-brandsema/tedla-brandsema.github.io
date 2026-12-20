(function () {
    const storageKey = "theme";
    const themes = ["system", "light", "dark"];

    const root = document.documentElement;
    const options = document.querySelectorAll("[data-theme-option]");

    function getStoredTheme() {
        const value = localStorage.getItem(storageKey);
        return themes.includes(value) ? value : "system";
    }

    function applyTheme(theme) {
        if (theme === "system") {
            root.removeAttribute("data-theme");
        } else {
            root.setAttribute("data-theme", theme);
        }

        options.forEach((option) => {
            const selected = option.dataset.themeOption === theme;
            option.setAttribute("aria-checked", selected ? "true" : "false");
        });
    }

    applyTheme(getStoredTheme());

    options.forEach((option) => {
        option.addEventListener("click", () => {
            const theme = option.dataset.themeOption;
            if (!themes.includes(theme)) return;
            localStorage.setItem(storageKey, theme);
            applyTheme(theme);
        });
    });
})();

/* FX / Calm switch. "off" removes every aberration effect; with nothing
   stored the CSS follows prefers-reduced-motion. */
(function () {
    const storageKey = "fx";
    const root = document.documentElement;
    const options = document.querySelectorAll("[data-fx-option]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    function stored() {
        try {
            const v = localStorage.getItem(storageKey);
            return v === "on" || v === "off" ? v : null;
        } catch (_) { return null; }
    }

    function effective() {
        return stored() || (reduced.matches ? "off" : "on");
    }

    function render() {
        const v = stored();
        if (v) root.setAttribute("data-fx", v); else root.removeAttribute("data-fx");
        const current = effective();
        options.forEach((o) => o.setAttribute("aria-checked", o.dataset.fxOption === current ? "true" : "false"));
    }

    render();
    options.forEach((o) => o.addEventListener("click", () => {
        try { localStorage.setItem(storageKey, o.dataset.fxOption); } catch (_) {}
        render();
    }));
})();

/* Aberrant: chromatic-aberration hooks.
   - Page titles (first h1 in main) and overview headings get the split.
   - Any .ab-ca without data-text gets one from its own text, so Liquid
     output needs no duplication.
   - The home hero name widens its split with pointer distance. */
(function () {
    const targets = document.querySelectorAll(
        "main > h1:first-child, .overview-head h2, .top-nav-brand"
    );
    targets.forEach((el) => el.classList.add("ab-ca"));

    document.querySelectorAll(".ab-ca").forEach((el) => {
        if (!el.hasAttribute("data-text")) {
            el.setAttribute("data-text", el.textContent.trim());
        }
    });

    const hero = document.querySelector(".home-hero");
    const name = hero && hero.querySelector("h1");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hero || !name) return;
    const calm = () => {
        const fx = document.documentElement.getAttribute("data-fx");
        return fx === "off" || (still && fx !== "on");
    };

    let frame = 0;
    hero.addEventListener("pointermove", (e) => {
        if (frame || calm()) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            const r = hero.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            const d = Math.min(1, Math.hypot(x, y) * 2);
            name.style.setProperty("--ca", (2 + d * 10).toFixed(1) + "px");
        });
    });
    hero.addEventListener("pointerleave", () => name.style.removeProperty("--ca"));
})();
