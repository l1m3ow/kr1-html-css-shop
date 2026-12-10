import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { products } from './products.js';
import { Header } from './navigation.jsx';
import { Home, Contacts, Footer } from './sections.jsx';
import { About, Catalog, Order, Product, ProductCard } from './pages.jsx';
import { byId, Cart, Compare, useStored, validCart, validIds } from './store.jsx';

const normalizeTheme = (value) => (value === 'light' || value === '"light"') ? 'light' : 'dark';
const normalizeCompare = (value) => validIds(value).slice(0, 3);

export function App({ page, query }) {
  const [theme, setTheme] = useStored('theme', normalizeTheme);
  const [favorites, setFavorites] = useStored('favorites', validIds);
  const [selected, setSelected] = useStored('compared', normalizeCompare);
  const [cart, setCart] = useStored('cart', validCart);
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState('');
  const timer = useRef(null);
  const themeTransition = useRef(null);
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    const apply = () => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }
    themeTransition.current?.skipTransition();
    const transition = document.startViewTransition(() => flushSync(apply));
    themeTransition.current = transition;
    const release = () => {
      if (themeTransition.current === transition) themeTransition.current = null;
    };
    transition.finished.then(release, release);
  };
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const announce = (message) => {
    setNotice(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(''), 2600);
  };
  const changeCart = (id, delta) => setCart((prev) => {
    const next = { ...prev };
    const count = Math.min(99, (prev[id] ?? 0) + delta);
    if (count > 0) next[id] = count;
    else delete next[id];
    return next;
  });
  const toggleCompare = (id, show = false) => {
    if (selected.includes(id)) setSelected((prev) => prev.filter((el) => el !== id));
    else if (selected.length >= 3) { announce('Можно сравнить не больше трёх товаров.'); return; }
    else setSelected((prev) => [...prev, id]);
    if (show) setDialog('compare');
  };
  const shop = {
    favorites, selected, toggleCompare, openCompare: () => setDialog('compare'),
    toggleFavorite: (id) => {
      if (favorites.includes(id) && typeof document !== 'undefined' && document.getElementById('catalog-favorites')?.checked) {
        document.getElementById('catalog-favorites').focus();
      }
      setFavorites((prev) => prev.includes(id) ? prev.filter((el) => el !== id) : [...prev, id]);
    },
    addCart: (id) => {
      if (cart[id] >= 99) { announce('В корзине уже 99 единиц этого товара.'); return; }
      changeCart(id, 1);
      announce('В корзине: ' + byId.get(id).title);
    },
  };
  const item = products.find((entry) => entry.path === page);
  const close = () => setDialog(null);
  return <>
    <Header page={page} light={theme === 'light'} toggleTheme={toggleTheme}
      count={Object.values(cart).reduce((sum, qty) => sum + qty, 0)} openCart={() => setDialog('cart')} />
    <main>
      {item ? <Product item={item} shop={shop} />
        : page === 'catalog.html' ? <Catalog shop={shop} />
        : page === 'about.html' ? <About />
        : page === 'contacts.html' ? <Contacts />
        : page === 'order.html' ? <Order query={query} cart={cart} />
        : <Home items={products.slice(0, 3).map((entry) => <ProductCard item={entry} key={entry.id} shop={shop} />)} />}
    </main>
    <Footer page={page} />
    <a className="back-to-top" href="#top" aria-label="Вернуться в начало страницы" title="Наверх"><svg className="back-to-top__icon" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 11 6-6 6 6m-6-6v15" />
    </svg></a>
    <p className="shop-status" role="status">{notice}</p>
    {dialog === 'cart' && <Cart cart={cart} change={changeCart} close={close} />}
    {dialog === 'compare' && <Compare selected={selected} toggle={toggleCompare} close={close} />}
  </>;
}
