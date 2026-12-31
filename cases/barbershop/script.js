document.addEventListener('DOMContentLoaded', () => {
  if (window.self !== window.top) {
    document.querySelector('.demo-nav-bar')?.classList.add('in-frame');
  }
  const backBtn = document.getElementById('demoBackBtn');
  if (backBtn && window.opener) {
    backBtn.addEventListener('click', (e) => { e.preventDefault(); window.close(); });
  }

  let selectedSlot = '14:30';
  document.querySelectorAll('#slotGroup .slot').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#slotGroup .slot').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSlot = btn.dataset.time;
    });
  });

  const form = document.getElementById('bookForm');
  const status = document.getElementById('bookStatus');
  const sel = document.getElementById('serviceSelect');
  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const sName = sel ? sel.value.split('—')[0].trim() : 'услугу';
      status.textContent = `Запись на «${sName}» (${selectedSlot}) оформлена (демо-режим).`;
      form.reset();
    });
  }
});
