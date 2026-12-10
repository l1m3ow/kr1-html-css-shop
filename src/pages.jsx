import React, { useState } from 'react';
import { brand } from './brand.js';
import { products } from './products.js';
import { byId, cartTotal, categories, Icon, money, orderLink } from './store.jsx';
import { OrderFields, OrderLayout } from './sections.jsx';

const defaults = { search: '', category: '', price: '', sort: '', favorites: false };

export function Heading({ title, eyebrow, children, product = false }) {
  return <section className="page-heading"><div className="container">
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a href="index.html" className="breadcrumbs__link">Главная</a>
      <span className="breadcrumbs__separator" aria-hidden="true">/</span>
      {product && <><a href="catalog.html" className="breadcrumbs__link">Каталог</a><span className="breadcrumbs__separator" aria-hidden="true">/</span></>}
      <span className="breadcrumbs__current" aria-current="page">{title}</span>
    </nav>
    <p className="eyebrow">{eyebrow}</p><h1 className="page-heading__title">{title}</h1>
    {children && <p className="page-heading__description">{children}</p>}
  </div></section>;
}

function ProductImage({ item, detail = false, lazy = true }) {
  return <img className={detail ? 'product-detail__image' : 'product-card__image'}
    src={item.image} srcSet={item.srcSet}
    sizes={item.srcSet ? (detail ? '(max-width: 720px) 90vw, 560px' : '(max-width: 600px) 90vw, 360px') : undefined}
    alt={item.title} width={item.width} height={item.height} loading={lazy ? 'lazy' : undefined} decoding="async" />;
}

export function ProductActions({ item, shop, detail = false }) {
  const favorite = shop.favorites.includes(item.id);
  const compared = shop.selected.includes(item.id);
  return <div className={'product-actions' + (detail ? ' product-actions--detail' : '')}>
    <div className="product-actions__main">
      <a className="product-action product-action--primary" href={orderLink(item)}>{detail ? 'Оформить заказ' : 'Заказать'}<Icon kind="arrow" size={16} /></a>
      {!detail && <a className="product-action product-action--secondary" href={item.path}>Подробнее</a>}
      <button type="button" className="product-action product-action--secondary" aria-pressed={compared}
        onClick={() => shop.toggleCompare(item.id, detail)}>Сравнить</button>
    </div>
    <div className="product-actions__icons">
      <button className="product-action product-action--icon product-action--favorite" type="button" aria-label="В избранное" title="В избранное"
        aria-pressed={favorite} onClick={() => shop.toggleFavorite(item.id)}><Icon kind="favorite" /></button>
      <button className="product-action product-action--icon" type="button" aria-label="Добавить в корзину" title="Добавить в корзину"
        onClick={() => shop.addCart(item.id)}><Icon kind="cart" /></button>
    </div>
  </div>;
}

export function ProductCard({ item, shop, lazy }) {
  return <article className="product-card" data-product={item.id}>
    <a href={item.path} className="product-card__media-link"><ProductImage item={item} lazy={lazy} /></a>
    <p className="product-card__category">{categories[item.category]}</p>
    <h3 className="product-card__title">{item.title}</h3>
    <p className="product-card__description">{item.description}</p>
    <p className="product-card__price">{money(item.price)}</p>
    <ProductActions item={item} shop={shop} />
  </article>;
}

export function Catalog({ shop }) {
  const [filters, setFilters] = useState(defaults);
  const set = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const terms = filters.search.trim().toLocaleLowerCase('ru').split(/\s+/);
  const visible = products.filter(({ id, title, category, price }) => {
    const priceMatch = !filters.price || (filters.price === 'low' && price < 2000)
      || (filters.price === 'mid' && price >= 2000 && price <= 5000) || (filters.price === 'high' && price > 5000);
    return terms.every((term) => title.toLocaleLowerCase('ru').includes(term)) && priceMatch
      && (!filters.category || category === filters.category) && (!filters.favorites || shop.favorites.includes(id));
  });
  if (filters.sort) visible.sort((a, b) => (a.price - b.price) * (filters.sort === 'asc' ? 1 : -1));
  return <>
    <Heading title="Каталог аксессуаров" eyebrow="Ассортимент">Всё необходимое для удобной учёбы, работы и отдыха за компьютером.</Heading>
    <div className="container catalog-layout">
      <aside className="catalog-filter">
        <h2 className="catalog-filter__title">Найти товар</h2>
        <form className="catalog-filter__form" id="catalog-controls" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="catalog-search">Поиск по названию</label>
          <input id="catalog-search" type="search" placeholder="Например, Logitech" value={filters.search} onChange={(e) => set('search', e.target.value)} />
          <label htmlFor="catalog-category">Категория</label>
          <select id="catalog-category" value={filters.category} onChange={(e) => set('category', e.target.value)}>
            <option value="">Все категории</option>{Object.entries(categories).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
          <label htmlFor="catalog-price">Стоимость</label>
          <select id="catalog-price" value={filters.price} onChange={(e) => set('price', e.target.value)}>
            <option value="">Любая цена</option><option value="low">До 2 000 ₽</option><option value="mid">От 2 000 до 5 000 ₽</option><option value="high">Свыше 5 000 ₽</option>
          </select>
          <label htmlFor="catalog-sort">Сортировка</label>
          <select id="catalog-sort" value={filters.sort} onChange={(e) => set('sort', e.target.value)}>
            <option value="">По умолчанию</option><option value="asc">Сначала дешевле</option><option value="desc">Сначала дороже</option>
          </select>
          <label className="catalog-filter__option"><input id="catalog-favorites" type="checkbox" checked={filters.favorites} onChange={(e) => set('favorites', e.target.checked)} /> Только избранное</label>
          <button type="button" className="shop-tool" onClick={() => setFilters(defaults)}>Сбросить</button>
        </form>
      </aside>
      <section className="catalog-content">
        <p className="eyebrow" role="status">Найдено: {visible.length} из {products.length}</p>
        <h2 className="catalog-content__title">Все товары</h2>
        <button className="shop-tool catalog-compare" type="button" onClick={shop.openCompare}>Сравнение ({shop.selected.length}/3)</button>
        {visible.length ? <div className="product-grid">{visible.map((item, index) => <ProductCard key={item.id} item={item} shop={shop} lazy={index > 2} />)}</div>
          : <p>Ничего не найдено. Измените поиск или фильтры.</p>}
      </section>
    </div>
  </>;
}

export function Product({ item, shop }) {
  return <>
    <Heading title={item.title} eyebrow="Карточка товара" product />
    <section className="container product-detail">
      <div className="product-detail__media"><ProductImage item={item} detail lazy={false} /></div>
      <div className="product-detail__content">
        <p className="product-detail__category">Компьютерные аксессуары / {categories[item.category]}</p>
        <h2>{item.heading}</h2><p>{item.body}</p>
        {item.bullets.length > 0 && <ul className="check-list">{item.bullets.map((text) => <li className="check-list__item" key={text}>{text}</li>)}</ul>}
        <p className="product-detail__price">{money(item.price)}</p>
        <ProductActions item={item} shop={shop} detail />
        <p><a className="product-back" href="catalog.html">← Вернуться в каталог</a></p>
      </div>
    </section>
    <section className="section section--muted"><div className="container">
      <p className="eyebrow">Подробности</p><h2>Технические характеристики</h2>
      <div className="table-wrapper" tabIndex={0} role="region" aria-label="Технические характеристики товара">
        <table className="specification-table"><caption>Характеристики модели: {item.title}</caption>
          <thead><tr><th scope="col">Характеристика</th><th scope="col">Значение</th></tr></thead>
          <tbody>{item.spec.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody>
        </table>
      </div>
    </div></section>
  </>;
}

export function Order({ cart, query }) {
  const [submitted, setSubmitted] = useState(false);
  const entries = Object.entries(cart);
  const fromCart = query.get('cart') === '1';
  const singleId = byId.has(query.get('product')) ? query.get('product') : '';
  const form = <form className="order-form order-form--page" onSubmit={(event) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }} onReset={() => setSubmitted(false)} onInput={() => setSubmitted(false)}>
    <h2>Данные заказа</h2>
    {fromCart && <section aria-label="Состав заказа"><h3>Товары из корзины</h3>
      {entries.length ? <><ul>{entries.map(([id, count]) => <li key={id}>{byId.get(id).title} × {count}</li>)}</ul>
        <p>Итого: <strong>{money(cartTotal(cart))}</strong></p></> : <p>Корзина пуста. Можно выбрать один товар ниже.</p>}
    </section>}
    {(!fromCart || !entries.length) && <div className="order-form__field">
      <label htmlFor="page-product" className="order-form__label">Товар *</label>
      <select id="page-product" name="product" required className="order-form__select" defaultValue={singleId}>
        <option value="">Выберите товар</option>{products.map((item) => <option key={item.id} value={item.id}>{item.title} — {money(item.price)}</option>)}
      </select>
    </div>}
    <OrderFields />
    <div className="order-form__actions">
      <button className="button button--wide order-form__action" type="submit">Отправить заявку</button>
      <button className="button button--secondary order-form__action" type="reset">Очистить</button>
    </div>
    <p className="success-message" role="status" hidden={!submitted}>Форма заполнена корректно. Это демо: данные не отправляются на сервер.</p>
  </form>;
  return <OrderLayout form={form} />;
}


const aboutTools = [
  ['Найдите нужное', 'Введите название модели или выберите категорию. Фильтр по цене и сортировка помогут сузить список.'],
  ['Сохраните варианты', 'Добавьте подходящие товары в избранное, чтобы вернуться к ним позже.'],
  ['Сравните характеристики', 'Выберите до трёх моделей и сопоставьте их цены, подключение и другие характеристики.'],
];

export function About() {
  return <div className="about-page">
    <section className="about-screen page-heading" aria-labelledby="about-intro-title">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <a className="breadcrumbs__link" href="index.html">Главная</a>
          <span className="breadcrumbs__separator" aria-hidden="true">/</span>
          <span className="breadcrumbs__current" aria-current="page">О нас</span>
        </nav>
        <p className="eyebrow">01 / 03 · О нас</p>
        <h1 id="about-intro-title">Компьютерные аксессуары для твоего рабочего места</h1>
        <p className="about-lead">«{brand}» — учебный магазин компьютерных аксессуаров. Здесь можно подобрать клавиатуру для учёбы, гарнитуру для звонков, веб-камеру для видеовстреч или USB-хаб, когда не хватает портов.</p>
        <p className="about-lead">Мы собрали {products.length} моделей в одном каталоге. В каждой карточке есть цена, короткое описание и таблица характеристик.</p>
        <a className="button button--secondary" href="#about-selection">Как выбрать аксессуар ↓</a>
      </div>
    </section>
    <section className="about-screen section--muted" id="about-selection" aria-labelledby="about-selection-title">
      <div className="container">
        <p className="eyebrow">02 / 03 · Каталог</p>
        <h2 id="about-selection-title">От поиска до короткого списка</h2>
        <p className="about-lead">Начни с задачи. Например, если нужно подключить клавиатуру и внешний диск к ноутбуку, отфильтруй USB-хабы и сравни количество портов и тип подключения.</p>
        <ul className="about-features">
          {aboutTools.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
        </ul>
        <a className="button button--secondary" href="#about-order">Как устроено оформление ↓</a>
      </div>
    </section>
    <section className="about-screen" id="about-order" aria-labelledby="about-order-title">
      <div className="container">
        <p className="eyebrow">03 / 03 · Оформление</p>
        <h2 id="about-order-title">Что происходит после выбора</h2>
        <p className="about-lead">Открой карточку, чтобы оформить заявку на один товар, или собери несколько позиций в корзине. В корзине можно менять количество и видеть итоговую сумму.</p>
        <p className="about-lead">Это учебный проект: заказ не передаётся на сервер, оплата не проводится. Настройки темы, избранное и корзина сохраняются в твоём браузере.</p>
        <div className="hero__actions">
          <a className="button" href="catalog.html">Смотреть каталог</a>
          <a className="button button--secondary" href="contacts.html">Контакты</a>
        </div>
      </div>
    </section>
  </div>;
}
