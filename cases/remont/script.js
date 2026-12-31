document.addEventListener('DOMContentLoaded', () => {
  if (window.self !== window.top) {
    document.querySelector('.demo-nav-bar')?.classList.add('in-frame');
  }
  const backBtn = document.getElementById('demoBackBtn');
  if (backBtn && window.opener) {
    backBtn.addEventListener('click', (e) => { e.preventDefault(); window.close(); });
  }

  const areaRange = document.getElementById('areaRange');
  const areaVal = document.getElementById('areaVal');
  const typeSelect = document.getElementById('typeSelect');
  const totalPrice = document.getElementById('totalPrice');

  function updateCalc() {
    if (!areaRange || !typeSelect || !totalPrice) return;
    const area = Number(areaRange.value);
    const rate = Number(typeSelect.value);
    areaVal.textContent = `${area} м²`;
    totalPrice.textContent = `Итого: ~ ${(area * rate).toLocaleString('ru-RU')} ₽`;
  }

  areaRange?.addEventListener('input', updateCalc);
  typeSelect?.addEventListener('change', updateCalc);
  updateCalc();

  const form = document.getElementById('calcForm');
  const status = document.getElementById('calcStatus');
  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = `Заявка на замер (${areaRange.value} м²) принята (демо-режим).`;
    });
  }
});
