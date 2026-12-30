document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".f-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".f-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.cat;
      document.querySelectorAll("#priceBody tr").forEach((row) => {
        row.style.display = (cat === "all" || row.dataset.cat === cat) ? "" : "none";
      });
    });
  });
  const form = document.getElementById("estForm");
  const status = document.getElementById("estStatus");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.textContent = "Заявка на расчёт отправлена (демо-режим).";
      form.reset();
    });
  }
});
