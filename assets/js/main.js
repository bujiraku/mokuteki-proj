const THEME_STORAGE_KEY = "mokuteki-theme";

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === "alt") {
    root.style.setProperty("--primary-color", "#aed9e0");
    root.style.setProperty("--secondary-color", "#ffa69e");
  } else {
    root.style.setProperty("--primary-color", "#ffa69e");
    root.style.setProperty("--secondary-color", "#aed9e0");
  }
  root.dataset.theme = theme;
}

function switchtheme() {
  const current = document.documentElement.dataset.theme === "alt" ? "alt" : "default";
  const next = current === "alt" ? "default" : "alt";
  applyTheme(next);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (e) {
    // Ignore storage errors in restricted environments
  }
}

function initBackToTop() {
  const btn = document.getElementById("toTopBtn");
  if (!btn) return;

  const toggleVisibility = () => {
    if (window.scrollY > 50) {
      btn.classList.add("is-visible");
    } else {
      btn.classList.remove("is-visible");
    }
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "alt" || savedTheme === "default") {
      applyTheme(savedTheme);
    }
  } catch (e) {
    // Ignore storage errors
  }

  initBackToTop();

  if (window.jQuery && typeof window.jQuery.fn.tooltip === "function") {
    window.jQuery('[data-toggle="tooltip"]').tooltip();
  }
});
