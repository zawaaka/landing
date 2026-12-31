document.addEventListener('DOMContentLoaded', () => {
  if (window.self !== window.top) {
    document.querySelector('.demo-nav-bar')?.classList.add('in-frame');
  }
  const backBtn = document.getElementById('demoBackBtn');
  if (backBtn && window.opener) {
    backBtn.addEventListener('click', (e) => { e.preventDefault(); window.close(); });
  }

  document.querySelectorAll('.fbtn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.fbtn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll('#priceBody tr').forEach((row) => {
        row.style.display = (cat === 'all' || row.dataset.cat === cat) ? '' : 'none';
      });
    });
  });

  const form = document.getElementById('estForm');
  const status = document.getElementById('estStatus');
  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = 'Заявка отправлена мастеру-приёмщику (демо-режим).';
      form.reset();
    });
  }
});
