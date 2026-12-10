import React from 'react';
import { Brand, Navigation } from './navigation.jsx';
import { brand } from './brand.js';

export function Home({items}) {
  return (<>

      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="eyebrow">Техника для учёбы и работы</p>
            <h1>Компьютерные аксессуары без лишней сложности</h1>
            <p className="hero__text">
              Клавиатуры, мыши, гарнитуры и аксессуары для работы и учёбы.
            </p>
            <div className="hero__actions">
              <a className="button" href="catalog.html">Смотреть каталог</a><a className="button button--secondary" href="#advantages">Наши преимущества</a>
            </div>
          </div>
          <div className="hero__visual hero__visual--brand" role="img" aria-label={'Логотип «' + brand + '»'}>
            <div className="hero-brand" aria-hidden="true">
              <svg width="112" height="112" viewBox="0 0 96 96" fill="none">
                <path d="M17 15L37 32H59L79 15L74 57L48 79L22 57Z" fill="currentColor" />
                <path d="M26 50L48 65L70 50M34 47H39M57 47H62" stroke="var(--shop-on-primary)"
                  strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M42 79H54M48 79V87" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <span>{brand}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="advantages">
        <div className="container">
          <p className="eyebrow">Почему мы</p>
          <h2>Преимущества {brand}</h2>
          <div className="advantages-grid">
            <article className="feature-card">
              <span aria-hidden="true" className="feature-card__icon">✓</span>
              <h3 className="feature-card__title">Понятный выбор</h3>
              <p className="feature-card__description">
                Характеристики и цены собраны прямо в карточках товаров.
              </p>
            </article>
            <article className="feature-card">
              <span aria-hidden="true" className="feature-card__icon">⚡</span>
              <h3 className="feature-card__title">Быстрая заявка</h3>
              <p className="feature-card__description">
                Заказ можно оформить через отдельную страницу или модальное окно.
              </p>
            </article>
            <article className="feature-card">
              <span aria-hidden="true" className="feature-card__icon">♡</span>
              <h3 className="feature-card__title">Забота о деталях</h3>
              <p className="feature-card__description">
                Адаптивная верстка, заметный фокус и семантическая разметка.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section section--muted" id="popular">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Популярное</p>
              <h2 className="section-heading__title">Товары, которые выбирают чаще</h2>
            </div>
            <a href="catalog.html">Весь каталог →</a>
          </div>
          <div className="product-grid">{items}</div>
        </div>
      </section>
      <aside className="container info-banner" id="contacts" aria-labelledby="project-contacts-title">
        <div>
          <h2 className="info-banner__title" id="project-contacts-title">Контакты</h2>
        </div>
        <a className="button" href="contacts.html">Связаться</a>
      </aside>

  </>);
}

const contactDetails = [
  { label: 'Адрес', icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>, content: <a href="https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%20%D0%92%D0%B5%D1%80%D0%BD%D0%B0%D0%B4%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%2C%2078">Москва, проспект Вернадского, 78 (учебный адрес)</a> },
  { label: 'Телефон', icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 3h4l2 5-3 2c1 3 4 6 7 7l2-3 5 2v4c0 2-4 2-7 1C8 19 5 16 3 10 2 7 2 3 4 3Z"/></svg>, content: <a href="tel:+74951234567">+7 (495) 123-45-67</a> },
  { label: 'Режим работы', icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4m8-4v4M3 11h18"/></svg>, content: <span>Пн–пт 09:00–21:00 · сб 10:00–20:00 · вс 10:00–18:00</span> },
  { label: 'Почта', icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>, content: <a href="mailto:shop@example.com">shop@example.com</a> },
  { label: 'Соцсети', icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 3-7 19-4-8-9-4 20-7ZM22 3 11 14"/></svg>, content: <span><a href="https://vk.com/">VK</a> · <a href="https://telegram.org/">Telegram</a></span> },
];

function ContactList() {
  return <address className="footer-contacts">
    {contactDetails.map(({ label, icon, content }) => <div key={label}>{icon}<div>{content}</div></div>)}
  </address>;
}

export function Contacts() {
  return (<>

      <section className="page-heading">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Хлебные крошки">
            <a href="index.html" className="breadcrumbs__link">Главная</a><span className="breadcrumbs__separator" aria-hidden="true">/</span><span className="breadcrumbs__current" aria-current="page">Контакты</span>
          </nav>
          <p className="eyebrow">На связи</p>
          <h1 className="page-heading__title">Контакты</h1>
          <p className="page-heading__description">
            Адрес, телефон, режим работы, почта и соцсети.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container contacts-grid">
          {[contactDetails[0], contactDetails[1], contactDetails[3]].map(({ label, icon, content }) => (
            <article key={label} className="contact-card">
              <span className="contact-card__icon">{icon}</span>
              <h2 className="contact-card__title">{label}</h2>
              <div className="contact-card__link">{content}</div>
              {label === 'Телефон' && <p className="contact-card__description">{contactDetails[2].content}</p>}
              {label === 'Почта' && <p className="contact-card__description">Для вопросов о товарах и проекте.</p>}
            </article>
          ))}
        </div>
      </section>
      <section className="section section--muted">
        <div className="container">
          <p className="eyebrow">Как добраться</p>
          <h2>Карта</h2>
          <p>Москва, проспект Вернадского, 78</p>
          <iframe className="shop-map" title="Карта: Москва, проспект Вернадского, 78" loading="lazy" src="https://yandex.ru/map-widget/v1/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%20%D0%92%D0%B5%D1%80%D0%BD%D0%B0%D0%B4%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%2C%2078&amp;z=16"></iframe>
          <p><a className="button button--secondary" href="https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%20%D0%92%D0%B5%D1%80%D0%BD%D0%B0%D0%B4%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%2C%2078">Открыть в Яндекс Картах</a></p>
        </div>
      </section>
  </>);
}

export function Footer({page}) {
  return (<>
<footer className="site-footer">
      <div className="container">
        <div className="site-footer__inner">
          <div className="site-footer__brand"><Brand footer /><p>Компьютерные аксессуары</p></div>
          <nav aria-label="Навигация в подвале"><p><strong>Навигация</strong></p><Navigation page={page} footer /></nav>
          <div><p><strong>Контакты</strong></p>
            <ContactList />
          </div>
        </div>
        <p className="footer-copy">© 2026 {brand}. Все права защищены.</p>
      </div>
    </footer>
  </>);
}

export function OrderLayout({form}) {
  return (<>

      <section className="page-heading">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Хлебные крошки">
            <a href="index.html" className="breadcrumbs__link">Главная</a><span className="breadcrumbs__separator" aria-hidden="true">/</span><span className="breadcrumbs__current" aria-current="page">Оформление заказа</span>
          </nav>
          <p className="eyebrow">Заявка</p>
          <h1 className="page-heading__title">Оформление заказа</h1>
          <p className="page-heading__description">
            Выберите товар и заполните контактные данные.
          </p>
        </div>
      </section>
      <section className="container order-layout">
        <div className="order-copy">
          <h2>Остался один шаг</h2>
          <p>Выберите товар и укажите удобные контактные данные. Обязательные поля отмечены звёздочкой.</p>
          <ol className="steps">
            <li className="steps__item"><span className="steps__number">1</span>Выберите товар</li>
            <li className="steps__item"><span className="steps__number">2</span>Заполните контакты</li>
            <li className="steps__item"><span className="steps__number">3</span>Отправьте заявку</li>
          </ol>
          <aside className="notice">
            <p className="notice__description">Форма не отправляет данные и не принимает оплату.</p>
          </aside>
        </div>
        {form}
      </section>
  </>);
}

export function OrderFields() {
  return (<>
          <div className="order-form__row">
            <div className="order-form__field">
              <label htmlFor="page-name" className="order-form__label">Имя *</label>
              <input
                id="page-name"
                name="name"
                type="text"
                minLength="2"
                autoComplete="name"
                required
                className="order-form__input"
               />
            </div>
            <div className="order-form__field">
              <label htmlFor="page-email" className="order-form__label">E-mail *</label>
              <input
                id="page-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="order-form__input"
               />
            </div>
          </div>
          <div className="order-form__row">
            <div className="order-form__field">
              <label htmlFor="page-phone" className="order-form__label">Телефон *</label>
              <input
                id="page-phone"
                name="phone"
                type="tel"
                placeholder="+7 (900) 000-00-00"
                pattern="^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$"
                required
                className="order-form__input"
                autoComplete="tel"
                aria-describedby="page-phone-hint"
               />
              <small className="order-form__hint" id="page-phone-hint">Формат: +7 (900) 000-00-00</small>
            </div>
            <div className="order-form__field">
              <label htmlFor="page-date" className="order-form__label">Желаемая дата связи</label>
              <input id="page-date" name="date" type="date" className="order-form__input" />
            </div>
          </div>
          <div className="order-form__field">
            <label htmlFor="page-topic" className="order-form__label">Тема обращения *</label>
            <select id="page-topic" name="topic" required className="order-form__select">
              <option value="">Выберите тему</option>
              <option value="order">Оформление заказа</option>
              <option value="consultation">Консультация</option>
              <option value="delivery">Доставка</option>
            </select>
          </div>
          <div className="order-form__field">
            <label htmlFor="page-comment" className="order-form__label">Комментарий</label>
            <textarea
              id="page-comment"
              name="comment"
              rows="5"
              placeholder="Дополнительная информация"
              className="order-form__textarea"
             />
          </div>
          <label className="order-form__agreement">
            <input name="agreement" type="checkbox" required className="order-form__checkbox" />
            Я согласен на обработку данных *
          </label>

  </>);
}
