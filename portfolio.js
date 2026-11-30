const toggle = document.getElementById("themeToggle");
const root = document.documentElement;
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

let preference;
try {
  preference = localStorage.getItem("theme");
} catch {
  // Theme switching still works when storage is unavailable.
}

function renderTheme() {
  const isDark = preference === "dark" || (preference !== "light" && systemTheme.matches);
  root.classList.toggle("dark", isDark);
  toggle.setAttribute("aria-pressed", String(isDark));
}

renderTheme();
toggle.hidden = false;

toggle.addEventListener("click", () => {
  preference = root.classList.contains("dark") ? "light" : "dark";
  try {
    localStorage.setItem("theme", preference);
  } catch {
    // Keep the selected theme for this page view.
  }
  renderTheme();
});

systemTheme.addEventListener("change", renderTheme);
