document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab');
  const frame = document.getElementById('demoFrame');
  const urlPill = document.getElementById('previewUrl');
  const openFull = document.getElementById('openFull');

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');
      const realUrl = btn.dataset.url;
      frame.src = realUrl;
      urlPill.textContent = btn.dataset.display || realUrl;
      openFull.href = realUrl;
    });
  });

  const viewBtns = document.querySelectorAll('.vbtn');
  const previewBox = document.getElementById('previewBox');

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      viewBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      previewBox.classList.toggle('mobile-mode', btn.dataset.mode === 'mobile');
    });
  });

  const radios = document.querySelectorAll('input[name="base"]');
  const addons = document.querySelectorAll('.addon');
  const totalPrice = document.getElementById('totalPrice');
  const totalDays = document.getElementById('totalDays');
  const orderCalcBtn = document.getElementById('orderCalcBtn');
  const calcCopyNote = document.getElementById('calcCopyNote');

  function updateCalc() {
    const activeRadio = document.querySelector('input[name="base"]:checked');
    if (!activeRadio) return;
    let sum = parseInt(activeRadio.value, 10);
    addons.forEach((ch) => {
      if (ch.checked) sum += parseInt(ch.value, 10);
    });
    totalPrice.textContent = `от ${sum.toLocaleString('ru-RU')} ₽`;
    totalDays.textContent = `Срок: ${activeRadio.dataset.days}`;
  }

  radios.forEach((r) => r.addEventListener('change', updateCalc));
  addons.forEach((a) => a.addEventListener('change', updateCalc));
  updateCalc();

  if (orderCalcBtn) {
    orderCalcBtn.addEventListener('click', async () => {
      const activeRadio = document.querySelector('input[name="base"]:checked');
      const baseTitle = activeRadio?.parentElement?.querySelector('span')?.textContent.trim() || '';
      const selectedAddons = Array.from(addons)
        .filter((ch) => ch.checked)
        .map((ch) => ch.parentElement?.querySelector('span')?.textContent.trim())
        .filter(Boolean);

      const lines = [
        'Привет! Хочу обсудить разработку сайта:',
        `• Вариант: ${baseTitle}`,
        selectedAddons.length ? `• Дополнительно: ${selectedAddons.join('; ')}` : null,
        `• Расчёт на сайте: ${totalPrice.textContent} (${totalDays.textContent})`
      ].filter(Boolean);

      const messageText = lines.join('\n');
      try {
        await navigator.clipboard.writeText(messageText);
        if (calcCopyNote) {
          calcCopyNote.textContent = 'Заявка скопирована! Вставьте текст в открывшийся диалог ВК';
          calcCopyNote.classList.add('copied');
        }
      } catch (_) {}

      window.open('https://vk.ru/izenkov2', '_blank', 'noopener');
    });
  }
});
