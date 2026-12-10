'use strict';

(() => {
  const byId = (id) => document.getElementById(id);
  const items = new Map(shopProducts.map((item) => [item.id, item]));
  const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
  const money = (price) => rubles.format(price);
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem('shop-' + key)) ?? fallback; }
    catch { return fallback; }
  };
  const save = (key, value) => {
    try { localStorage.setItem('shop-' + key, JSON.stringify(value)); } catch {}
  };
  const readIds = (key) => {
    const value = read(key, []);
    return Array.isArray(value) ? value.filter((id) => items.has(id)) : [];
  };
  const favorites = new Set(readIds('favorites'));
  const compared = new Set(readIds('compared').slice(0, 3));
  const savedCart = read('cart', {});
  const cart = new Map(Object.entries(savedCart).filter(([id, n]) => items.has(id) && Number.isInteger(n) && n > 0 && n <= 99));
  const cartQty = () => [...cart.values()].reduce((sum, n) => sum + n, 0);
  const total = () => [...cart].reduce((sum, [id, n]) => sum + items.get(id).price * n, 0);

  const node = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  const button = (text, fn) => {
    const el = node('button', text, 'shop-tool');
    el.type = 'button';
    el.addEventListener('click', fn);
    return el;
  };
  const makeDialog = (id, title) => {
    const dialog = node('dialog', '', 'shop-dialog');
    const heading = node('h2', title);
    heading.id = id + '-title';
    dialog.id = id;
    dialog.setAttribute('aria-labelledby', heading.id);
    const bar = node('div', '', 'shop-dialog-bar');
    bar.append(heading, button('Закрыть', () => dialog.close()));
    const content = node('div');
    dialog.append(bar, content);
    document.body.append(dialog);
    return { dialog, content };
  };
  const status = node('p', '', 'shop-status');
  status.setAttribute('role', 'status');
  document.body.append(status);
  let timer;
  const announce = (message) => {
    status.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 2500);
  };

  const grid = byId('shop-grid');
  const cards = grid ? [...grid.querySelectorAll('[data-product]')] : [];
  function filter() {
    if (!grid) return;
    const search = byId('catalog-search').value.toLocaleLowerCase('ru').trim().split(/\s+/);
    const category = byId('catalog-category').value;
    const price = byId('catalog-price').value;
    const sort = byId('catalog-sort').value;
    const onlyFavorites = byId('catalog-favorites').checked;
    let count = 0;
    const list = [...cards];
    if (sort) {
      list.sort((a, b) => (items.get(a.dataset.product).price - items.get(b.dataset.product).price) * (sort === 'asc' ? 1 : -1));
    }
    const reorder = list.some((card, i) => grid.children[i] !== card);
    list.forEach((card) => {
      const item = items.get(card.dataset.product);
      const priceMatch = !price || (price === 'low' && item.price < 2000)
        || (price === 'mid' && item.price >= 2000 && item.price <= 5000) || (price === 'high' && item.price > 5000);
      const matches = search.every((term) => item.title.toLocaleLowerCase('ru').includes(term))
        && (!category || category === item.category) && priceMatch && (!onlyFavorites || favorites.has(item.id));
      card.hidden = !matches;
      if (matches) count++;
      if (reorder) grid.append(card);
    });
    byId('catalog-count').textContent = 'Найдено: ' + count + ' из ' + cards.length;
    byId('catalog-empty').hidden = count !== 0;
  }
  if (grid) {
    byId('shop-filters').hidden = false;
    const form = byId('catalog-controls');
    form.addEventListener('input', filter);
    form.addEventListener('submit', (event) => { event.preventDefault(); filter(); });
    form.addEventListener('reset', () => setTimeout(filter, 0));
    filter();
  }

  const cartButton = byId('cart-open');
  const compareButton = byId('compare-open');
  const cartUI = makeDialog('cart-dialog', 'Корзина');
  const compareUI = makeDialog('compare-dialog', 'Сравнение товаров');
  const tools = [...document.querySelectorAll('[data-tools]')];
  const checkout = byId('checkout-summary');
  const isCheckout = checkout && new URLSearchParams(location.search).get('cart') === '1';

  function renderCheckout() {
    if (!isCheckout) return;
    checkout.hidden = false;
    checkout.replaceChildren(node('h2', 'Товары из корзины'));
    const field = byId('single-product-field');
    const select = byId('page-product');
    field.hidden = cart.size > 0;
    select.disabled = cart.size > 0;
    if (!cart.size) {
      checkout.append(node('p', 'Корзина пуста. Можно выбрать один товар ниже.'));
      return;
    }
    const list = node('ul');
    cart.forEach((qty, id) => list.append(node('li', items.get(id).title + ' × ' + qty)));
    checkout.append(list, node('p', 'Итого: ' + money(total())));
  }

  function renderCart(focus) {
    const content = cartUI.content;
    content.replaceChildren();
    if (!cart.size) {
      content.append(node('p', 'В корзине пока ничего нет.'));
      if (focus) cartUI.dialog.querySelector('button').focus();
      return;
    }
    const list = node('ul', '', 'shop-cart-list');
    const focusTargets = new Map();
    cart.forEach((qty, id) => {
      const item = items.get(id);
      const row = node('li');
      const actions = node('div', '', 'shop-cart-actions');
      const minus = button('−', () => changeCart(id, -1, id + '-minus'));
      const plus = button('+', () => changeCart(id, 1, id + '-plus'));
      minus.setAttribute('aria-label', 'Уменьшить количество: ' + item.title);
      plus.setAttribute('aria-label', 'Увеличить количество: ' + item.title);
      plus.disabled = qty >= 99;
      const remove = button('Убрать', () => changeCart(id, -qty, id + '-remove'));
      remove.setAttribute('aria-label', 'Убрать из корзины: ' + item.title);
      focusTargets.set(id + '-minus', minus);
      focusTargets.set(id + '-plus', plus);
      focusTargets.set(id + '-remove', remove);
      actions.append(minus, node('span', String(qty)), plus, remove);
      row.append(node('strong', item.title), node('span', money(item.price * qty)), actions);
      list.append(row);
    });
    const buy = node('a', 'Перейти к оформлению', 'button');
    buy.href = 'order.html?cart=1';
    if (isCheckout) buy.addEventListener('click', (event) => { event.preventDefault(); cartUI.dialog.close(); byId('page-name').focus(); });
    content.append(list, node('p', 'Итого: ' + money(total())), buy);
    if (focus) {
      const target = focusTargets.get(focus);
      (target && !target.disabled ? target : content.querySelector('button:not(:disabled)') || buy).focus();
    }
  }

  function renderCompare(refocus = false) {
    const content = compareUI.content;
    content.replaceChildren();
    if (!compared.size) {
      content.append(node('p', 'Выберите до трёх товаров в каталоге.'));
      if (refocus) compareUI.dialog.querySelector('button').focus();
      return;
    }
    if (compared.size === 1) content.append(node('p', 'Добавьте ещё один товар, чтобы сравнить его с выбранным.'));
    const columns = node('div', '', 'comparison-grid');
    compared.forEach((id) => {
      const item = items.get(id);
      const column = node('section', '', 'comparison-item');
      const detail = node('a', item.title);
      detail.href = item.path;
      const heading = node('h3');
      heading.append(detail);
      const specs = node('dl');
      item.spec.forEach(([key, value]) => specs.append(node('dt', key), node('dd', value)));
      const remove = button('Убрать', () => {
        compared.delete(id);
        save('compared', [...compared]);
        update();
        renderCompare(true);
      });
      remove.setAttribute('aria-label', 'Убрать из сравнения: ' + item.title);
      column.append(heading, node('p', money(item.price)), specs, remove);
      columns.append(column);
    });
    content.append(columns);
    if (refocus) content.querySelector('button')?.focus();
  }

  function update() {
    cartButton.textContent = 'Корзина (' + cartQty() + ')';
    if (compareButton) compareButton.textContent = 'Сравнение (' + compared.size + '/3)';
    tools.forEach((group) => {
      const id = group.dataset.tools;
      const favorite = group.querySelector('[data-shop="favorite"]');
      const compare = group.querySelector('[data-shop="compare"]');
      favorite.setAttribute('aria-pressed', String(favorites.has(id)));
      compare.setAttribute('aria-pressed', String(compared.has(id)));
    });
    renderCheckout();
  }

  function changeCart(id, delta, focus) {
    const qty = Math.min(99, (cart.get(id) || 0) + delta);
    if (qty > 0) cart.set(id, qty);
    else cart.delete(id);
    save('cart', Object.fromEntries(cart));
    update();
    if (cartUI.dialog.open) renderCart(focus);
  }

  tools.forEach((group) => {
    group.hidden = false;
    group.addEventListener('click', (event) => {
      const id = group.dataset.tools;
      const action = event.target.closest('[data-shop]')?.dataset.shop;
      if (action === 'favorite') {
        if (favorites.has(id)) favorites.delete(id);
        else favorites.add(id);
        save('favorites', [...favorites]);
        filter();
        if (event.target.closest('[hidden]')) byId('catalog-favorites')?.focus();
      } else if (action === 'compare') {
        if (compared.has(id)) compared.delete(id);
        else if (compared.size < 3) compared.add(id);
        else { announce('Можно сравнить не больше трёх товаров.'); return; }
        save('compared', [...compared]);
        if (!compareButton) {
          renderCompare();
          compareUI.dialog.showModal();
        }
      } else if (action === 'cart') {
        if (cart.get(id) === 99) { announce('В корзине уже 99 единиц этого товара.'); return; }
        changeCart(id, 1);
        announce('В корзине: ' + items.get(id).title);
      }
      update();
    });
  });
  cartButton.hidden = false;
  cartButton.addEventListener('click', () => { renderCart(); cartUI.dialog.showModal(); });
  if (compareButton) {
    compareButton.hidden = false;
    compareButton.addEventListener('click', () => { renderCompare(); compareUI.dialog.showModal(); });
  }
  update();
})();
