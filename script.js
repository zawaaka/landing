document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab');
  const frame = document.getElementById('demoFrame');
  const urlPill = document.getElementById('previewUrl');
  const openFull = document.getElementById('openFull');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const url = tab.dataset.url;
      frame.src = url;
      urlPill.textContent = url;
      openFull.href = url;
    });
  });

  const viewBtns = document.querySelectorAll('.vbtn');
  const previewBox = document.getElementById('previewBox');

  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.mode === 'mobile') {
        previewBox.classList.add('mobile-mode');
      } else {
        previewBox.classList.remove('mobile-mode');
      }
    });
  });

  const radios = document.querySelectorAll('input[name="base"]');
  const optCalc = document.getElementById('optCalc');
  const optSeo = document.getElementById('optSeo');
  const totalPrice = document.getElementById('totalPrice');
  const totalDays = document.getElementById('totalDays');

  function updateCalc() {
    const selected = document.querySelector('input[name="base"]:checked');
    let sum = parseInt(selected.value, 10);
    if (optCalc.checked) sum += parseInt(optCalc.value, 10);
    if (optSeo.checked) sum += parseInt(optSeo.value, 10);
    totalPrice.textContent = `от ${sum.toLocaleString('ru-RU')} ₽`;
    totalDays.textContent = `Срок: ${selected.dataset.days}`;
  }

  radios.forEach(r => r.addEventListener('change', updateCalc));
  optCalc.addEventListener('change', updateCalc);
  optSeo.addEventListener('change', updateCalc);
});