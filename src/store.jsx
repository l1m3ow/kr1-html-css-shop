import React, { useEffect, useRef, useState } from 'react';
import { products } from './products.js';

export const byId = new Map(products.map((item) => [item.id, item]));
export const categories = {
  keyboard: 'Клавиатуры', mouse: 'Мыши', headphones: 'Гарнитуры',
  camera: 'Веб-камеры', lighting: 'Освещение', hub: 'USB-хабы', storage: 'Накопители',
};
const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
export const money = (price) => rubles.format(price);
export const orderLink = ({ id }) => 'order.html?product=' + encodeURIComponent(id);

function read(key) {
  try {
    const value = localStorage.getItem('shop-' + key);
    return key === 'theme' && value === 'light' ? value : JSON.parse(value);
  } catch { return null; }
}

export function useStored(key, sanitize) {
  const [value, setValue] = useState(() => sanitize(read(key)));
  useEffect(() => {
    try { localStorage.setItem('shop-' + key, JSON.stringify(value)); } catch {}
  }, [key, value]);
  return [value, setValue];
}

export const validIds = (value) => Array.isArray(value) ? [...new Set(value.filter((id) => byId.has(id)))] : [];
export const validCart = (value) => Object.fromEntries(Object.entries(value ?? {}).filter(
  ([id, count]) => byId.has(id) && Number.isInteger(count) && count > 0 && count <= 99,
));
export const cartTotal = (cart) => Object.entries(cart).reduce((sum, [id, count]) => sum + byId.get(id).price * count, 0);

const paths = {
  favorite: 'M20.8 4.9a5.4 5.4 0 0 0-7.6 0L12 6.1l-1.2-1.2a5.4 5.4 0 1 0-7.6 7.6L12 21l8.8-8.5a5.4 5.4 0 0 0 0-7.6Z',
  cart: 'M2 3h3l3 13h11l3-9H6',
  compare: 'M5 6h14m-5-3 5 3-5 3M19 18H5m5-3-5 3 5 3',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
};

export function Icon({ kind, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[kind]} />{kind === 'cart' && <><circle cx="9" cy="21" r="1" /><circle cx="19" cy="21" r="1" /></>}
  </svg>;
}

export function Dialog({ kind, title, close, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); trigger?.focus?.(); };
  }, []);
  return <dialog className="shop-dialog" ref={ref} aria-labelledby={kind + '-title'}
    onCancel={(event) => { event.preventDefault(); close(); }}>
    <div className="shop-dialog-bar">
      <h2 id={kind + '-title'}>{title}</h2>
      <button type="button" className="shop-tool" aria-label="Закрыть окно" onClick={close}>Закрыть</button>
    </div>
    {children}
  </dialog>;
}

export function Cart({ cart, change, close }) {
  return <Dialog kind="cart" title="Корзина" close={close}>
    {Object.keys(cart).length ? <>
      <ul className="shop-cart-list">
        {Object.entries(cart).map(([id, count]) => {
          const item = byId.get(id);
          return <li key={id}><strong>{item.title}</strong><span>{money(item.price * count)}</span>
            <div className="shop-cart-actions">
              <button type="button" className="shop-tool" aria-label={'Уменьшить количество: ' + item.title} onClick={() => change(id, -1)}>−</button>
              <span>{count}</span>
              <button type="button" className="shop-tool" aria-label={'Увеличить количество: ' + item.title} disabled={count >= 99} onClick={() => change(id, 1)}>+</button>
              <button type="button" className="shop-tool" aria-label={'Убрать из корзины: ' + item.title} onClick={() => change(id, -count)}>Убрать</button>
            </div>
          </li>;
        })}
      </ul>
      <p>Итого: <strong>{money(cartTotal(cart))}</strong></p>
      <a href="order.html?cart=1" className="button">Перейти к оформлению</a>
    </> : <p>В корзине пока ничего нет.</p>}
  </Dialog>;
}

export function Compare({ selected, toggle, close }) {
  return <Dialog kind="compare" title="Сравнение товаров" close={close}>
    {selected.length < 2 && <p>{selected.length ? 'Добавьте ещё один товар, чтобы сравнить характеристики.' : 'Выберите до трёх товаров в каталоге.'}</p>}
    <div className="comparison-grid">
      {selected.map((id) => {
        const item = byId.get(id);
        return <section className="comparison-item" key={id}>
          <h3><a href={item.path}>{item.title}</a></h3><p>{money(item.price)}</p>
          <dl>{item.spec.map(([label, value]) => <React.Fragment key={label}><dt>{label}</dt><dd>{value}</dd></React.Fragment>)}</dl>
          <button type="button" className="shop-tool" aria-label={'Убрать из сравнения: ' + item.title} onClick={() => toggle(id)}>Убрать</button>
        </section>;
      })}
    </div>
  </Dialog>;
}
