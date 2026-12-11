(() => {
  const root = document.documentElement;
  const toggle = document.querySelector("[data-theme-toggle]");
  const label = toggle.querySelector("[data-theme-label]");
  const icon = toggle.querySelector("[data-theme-icon]");
  const scene = document.querySelector("[data-theme-image]");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme, persist = false) => {
    const isLight = theme === "light";

    root.dataset.theme = theme;
    toggle.setAttribute("aria-pressed", String(isLight));
    toggle.setAttribute("aria-label", isLight ? "切换到夜间模式" : "切换到白昼模式");
    label.textContent = isLight ? "夜间" : "白昼";
    icon.textContent = isLight ? "☾" : "☼";

    if (scene) {
      scene.src = isLight ? scene.dataset.lightSrc : scene.dataset.darkSrc;
    }

    themeColor.content = isLight ? "#eee8d7" : "#111a22";

    if (persist) {
      window.localStorage.setItem("blog-theme", theme);
    }
  };

  const savedTheme = window.localStorage.getItem("blog-theme");
  applyTheme(savedTheme === "light" ? "light" : "dark");

  toggle.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "light" ? "dark" : "light", true);
  });
})();
