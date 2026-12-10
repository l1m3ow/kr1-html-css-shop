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
      <button type="button" className="shop-tool theme-switch" aria-label="Светлая тема"
        title={light ? 'Включить тёмную тему' : 'Включить светлую тему'} aria-pressed={light} onClick={toggleTheme}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="theme-switch__bulb" d="M9 17c0-2-2.5-2.8-2.5-6a5.5 5.5 0 0 1 11 0c0 3.2-2.5 4-2.5 6z" />
          <path d="M9.5 20h5m-3.5 2h2" />
          <path className="theme-switch__rays" d="M12 1v1m-8 2 1 1m-3 6h1m17-7-1 1m3 6h-1" />
        </svg>
      </button>
      <button type="button" className="shop-tool" onClick={openCart}>Корзина ({count})</button>
    </div>
  </div></header>;
}
