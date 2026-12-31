document.addEventListener('DOMContentLoaded', () => {
  if (window.self !== window.top) {
    document.querySelector('.demo-nav-bar')?.classList.add('in-frame');
  }
  const backBtn = document.getElementById('demoBackBtn');
  if (backBtn && window.opener) {
    backBtn.addEventListener('click', (e) => { e.preventDefault(); window.close(); });
  }

  const products = [
    { id: 1, cat: 'ice', badge: 'Хит продаж', title: 'Торт-мороженое «Манго-Маракуйя»', desc: 'Сливочный пломбир с пюре спелого манго и хрустящей крошкой, 900 г', price: 1850 },
    { id: 2, cat: 'ice', badge: 'Новинка', title: 'Торт-мороженое «Фисташка-Малина»', desc: 'Натуральная иранская фисташка и слой свежей протёртой малины, 950 г', price: 2100 },
    { id: 3, cat: 'ice', badge: 'Классика', title: 'Торт-мороженое «Три шоколада»', desc: 'Бельгийский тёмный, молочный и белый шоколад на бисквите, 1 кг', price: 1950 },
    { id: 4, cat: 'cake', badge: 'На праздник', title: 'Торт «Ягодный бархат»', desc: 'Нежные коржи с крем-чизом и конфитюром из лесных ягод, 1.5 кг', price: 2900 },
    { id: 5, cat: 'cake', badge: 'Без сахара', title: 'Муссовый торт «Клубника-Ваниль»', desc: 'Лёгкий ванильный мусс на миндальной основе с ягодами, 1.2 кг', price: 2650 },
    { id: 6, cat: 'tea', badge: 'Набор 6 шт', title: 'Ассорти эклеров «SLADKO»', desc: 'Заварной крем, солёная карамель и бельгийский шоколад, 480 г', price: 980 },
    { id: 7, cat: 'tea', badge: 'Подарочный', title: 'Набор макаронс «Ягодный микс»', desc: '12 пирожных со вкусом чёрной смородины, фисташки и манго', price: 1150 }
  ];

  let activeCat = 'all';
  let searchQuery = '';
  const cart = [];

  const grid = document.getElementById('catalogGrid');
  const emptyMsg = document.getElementById('emptyMsg');
  const searchInput = document.getElementById('searchInput');
  const cartCount = document.getElementById('cartCount');
  const cartModal = document.getElementById('cartModal');
  const cartList = document.getElementById('cartList');
  const cartTotal = document.getElementById('cartTotal');
  const orderStatus = document.getElementById('orderStatus');

  function renderCatalog() {
    const filtered = products.filter((p) => {
      const matchCat = activeCat === 'all' || p.cat === activeCat;
      const text = `${p.title} ${p.desc}`.toLowerCase();
      return matchCat && text.includes(searchQuery.trim().toLowerCase());
    });

    grid.innerHTML = filtered.map((p) => `
      <article class="item-card">
        <div>
          <span class="item-badge">${p.badge}</span>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
        </div>
        <div class="item-foot">
          <span class="item-price">${p.price.toLocaleString('ru-RU')} ₽</span>
          <button type="button" class="add-btn" data-id="${p.id}">+ В корзину</button>
        </div>
      </article>
    `).join('');
    emptyMsg.hidden = filtered.length > 0;
  }

  function renderCart() {
    cartCount.textContent = String(cart.length);
    if (!cart.length) {
      cartList.innerHTML = '<p style="color:#786271;font-size:14px;">Корзина пока пуста. Добавьте десерты из витрины.</p>';
      cartTotal.textContent = '0 ₽';
      return;
    }
    let total = 0;
    cartList.innerHTML = cart.map((item, idx) => {
      total += item.price;
      return `
        <div class="cart-row">
          <span>${item.title} — <strong>${item.price.toLocaleString('ru-RU')} ₽</strong></span>
          <button type="button" class="rm-btn" data-idx="${idx}">Удалить</button>
        </div>
      `;
    }).join('');
    cartTotal.textContent = `${total.toLocaleString('ru-RU')} ₽`;
  }

  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat;
      renderCatalog();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-btn');
    if (!btn) return;
    const item = products.find((p) => p.id === Number(btn.dataset.id));
    if (item) {
      cart.push(item);
      renderCart();
      btn.textContent = 'Добавлено ✓';
      setTimeout(() => { btn.textContent = '+ В корзину'; }, 700);
    }
  });

  cartList.addEventListener('click', (e) => {
    const btn = e.target.closest('.rm-btn');
    if (!btn) return;
    cart.splice(Number(btn.dataset.idx), 1);
    renderCart();
  });

  document.getElementById('openCartBtn').addEventListener('click', () => {
    orderStatus.textContent = '';
    renderCart();
    cartModal.hidden = false;
  });
  document.getElementById('closeCartBtn').addEventListener('click', () => { cartModal.hidden = true; });
  cartModal.addEventListener('click', (e) => { if (e.target === cartModal) cartModal.hidden = true; });

  document.getElementById('checkoutBtn').addEventListener('click', async () => {
    if (!cart.length) { orderStatus.textContent = 'Сначала добавьте хотя бы один десерт.'; return; }
    const listText = cart.map((i, idx) => `${idx + 1}. ${i.title} (${i.price} ₽)`).join('\n');
    const summary = `Заказ из витрины SLADKO 43:\n${listText}\nИтого: ${cartTotal.textContent}`;
    try { await navigator.clipboard.writeText(summary); } catch (_) {}
    orderStatus.textContent = 'Список заказа скопирован в буфер! Переходим в диалог ВК...';
    window.open('https://vk.ru/izenkov2', '_blank', 'noopener');
  });

  renderCatalog();
});
