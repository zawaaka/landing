document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light");
    if (toggleBtn) toggleBtn.textContent = "🌙 Тёмная";
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isLight = document.body.classList.toggle("light");
      toggleBtn.textContent = isLight ? "🌙 Тёмная" : "☀️ Светлая";
      localStorage.setItem("theme", isLight ? "light" : "dark");
    });
  }
});
