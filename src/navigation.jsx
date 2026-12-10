import React from 'react';

const links = [
  ['index.html', 'Главная'], ['catalog.html', 'Каталог'], ['product.html', 'Товар'],
  ['order.html', 'Оформить заказ'], ['contacts.html', 'Контакты'],
];

export function Navigation({ page, footer = false }) {
  return <ul className={footer ? undefined : 'site-nav__list'}>
    {links.map(([href, label]) => {
      const current = page === href || (href === 'product.html' && page.startsWith('product-'));
      return <li className={footer ? undefined : 'site-nav__item'} key={href}>
        <a href={href} aria-current={current ? (page === href ? 'page' : 'location') : undefined}
          className={footer ? 'site-footer__link' : 'site-nav__link' + (current ? ' site-nav__link--active' : '')}>{label}</a>
      </li>;
    })}
  </ul>;
}

export function Header({ page, light, toggleTheme, count, openCart }) {
  return <header className="site-header"><div className="container site-header__inner">
    <a className="site-logo" href="index.html">Shop<span className="site-logo__accent">Project</span></a>
    <nav className="site-nav" aria-label="Основная навигация"><Navigation page={page} /></nav>
    <div className="header-tools">
      <button type="button" className="shop-tool" aria-pressed={light} onClick={toggleTheme}>Светлая тема</button>
      <button type="button" className="shop-tool" onClick={openCart}>Корзина ({count})</button>
    </div>
  </div></header>;
}
