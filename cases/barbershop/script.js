document.addEventListener("DOMContentLoaded", () => {
  let selectedSlot = "Сегодня, 16:30";
  document.querySelectorAll("#slotGroup .slot").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#slotGroup .slot").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); selectedSlot = b.dataset.time;
  }));
  const form = document.getElementById("bookForm");
  const status = document.getElementById("bookStatus");
  const sel = document.getElementById("serviceSelect");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const sName = sel ? sel.value.split("—")[0].trim() : "услугу";
      status.textContent = `Запись на «${sName}» (${selectedSlot}) оформлена (демо-режим).`;
      form.reset();
    });
  }
});
