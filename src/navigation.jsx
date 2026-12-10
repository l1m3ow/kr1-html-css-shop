import React from 'react';
import { brand, brandAccent } from './brand.js';

const links = [
  ['index.html', 'Главная'], ['catalog.html', 'Каталог'], ['about.html', 'О нас'],
  ['order.html', 'Оформить заказ'], ['contacts.html', 'Контакты'],
];

export function Navigation({ page, footer = false }) {
  return <ul className={footer ? undefined : 'site-nav__list'}>
    {links.map(([href, label]) => {
      const current = page === href || (href === 'catalog.html' && /^product(?:-|\.)/.test(page));
      return <li className={footer ? undefined : 'site-nav__item'} key={href}>
        <a href={href} aria-current={current ? (page === href ? 'page' : 'location') : undefined}
          className={footer ? 'site-footer__link' : 'site-nav__link' + (current ? ' site-nav__link--active' : '')}>{label}</a>
      </li>;
    })}
  </ul>;
}

export function Brand({ footer = false }) {
  return <a className={'site-logo' + (footer ? ' site-logo--footer' : '')} href="index.html">
    <img className="site-logo__mark" src="images/technogoose.svg" width="34" height="34" alt="" />
    <span>{brand.slice(0, -brandAccent.length)}<span className="site-logo__accent">{brandAccent}</span></span>
  </a>;
}

export function Header({ page, light, toggleTheme, count, openCart }) {
  return <header className="site-header"><div className="container site-header__inner">
    <Brand />
    <nav className="site-nav" aria-label="Основная навигация"><Navigation page={page} /></nav>
    <div className="header-tools">
      <button type="button" className="shop-tool" aria-pressed={light} onClick={toggleTheme}>Светлая тема</button>
      <button type="button" className="shop-tool" onClick={openCart}>Корзина ({count})</button>
    </div>
  </div></header>;
}
