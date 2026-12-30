document.addEventListener("DOMContentLoaded", () => {
  const areaRange = document.getElementById("areaRange");
  const areaVal = document.getElementById("areaVal");
  const totalPrice = document.getElementById("totalPrice");
  const totalDays = document.getElementById("totalDays");
  let rate = 8500, mult = 1;
  function updateCalc() {
    const area = Number(areaRange.value);
    areaVal.textContent = `${area} м²`;
    const sum = Math.round((area * rate * mult) / 1000) * 1000;
    totalPrice.textContent = `${sum.toLocaleString("ru-RU")} ₽`;
    totalDays.textContent = `~${Math.max(14, Math.round(area * (rate / 10500) * mult))} дней`;
  }
  document.querySelectorAll("#typeGroup .seg-btn").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#typeGroup .seg-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); rate = Number(b.dataset.rate); updateCalc();
  }));
  document.querySelectorAll("#houseGroup .seg-btn").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#houseGroup .seg-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); mult = Number(b.dataset.mult); updateCalc();
  }));
  if (areaRange) { areaRange.addEventListener("input", updateCalc); updateCalc(); }
  const form = document.getElementById("calcForm");
  const status = document.getElementById("calcStatus");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.textContent = `Расчёт на ${areaRange.value} м² (${totalPrice.textContent}) отправлен (демо-режим).`;
      form.reset();
    });
  }
});
