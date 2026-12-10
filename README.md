# Техногусь — учебный интернет-магазин

Контрольная работа №1 по дисциплине «Фронтенд и бэкенд разработка».
Практические занятия №5–8: многостраничность, Flexbox/Grid, БЭМ и итоговая проверка.

## Текущая версия

Техногусь — магазин компьютерных аксессуаров на React. Главная, каталог, «О нас», контакты, форма заявки и 20 карточек товара используют общие компоненты. Старые адреса страниц сохранены.

- `src/app.jsx` — выбор страницы, тема и состояние магазина.
- `src/pages.jsx` — каталог, карточки товаров и оформление.
- `src/store.jsx` — хранение состояния, сравнение и корзина.
- `src/navigation.jsx` и `src/sections.jsx` — меню и общие разделы.
- `src/products.js` — данные всех 20 товаров, включая фото и характеристики.
- `css/` и `images/` — стили, фото и маски для прозрачного фона.
- `docs/WORKS_05_08.md` — описание первоначальной версии контрольной работы.

Поиск, фильтрация по категории и цене, сортировка, избранное, сравнение и корзина выполняются в браузере. Тема, избранное, сравнение и корзина сохраняются в `localStorage`. Заявка учебная: данные не отправляются, оплата не проводится.

## Запуск

Чтобы посмотреть готовую сборку, откройте проект через Live Server или запустите `npm start` и перейдите на http://127.0.0.1:8080. Зависимости нужны только для пересборки:

```sh
npm ci
npm run build
npm start
```

Пересборка обновляет 25 HTML-страницы и JavaScript в `assets/`. Коммит с собранными файлами можно публиковать через GitHub Pages без npm на сервере.

Опубликованная версия: https://l1m3ow.github.io/kr1-html-css-shop/

## Автор

Лукьянов Илья Михайлович  
Группа ЭФБО-10-25, ИРИП

## История первой версии: цветовая палитра и кнопка возврата

Сайт использует тёплую терракотовую и песочную палитру: кремовый фон, тёмно-коричневый
текст, терракотовые кнопки и золотистые акценты. В той же гамме оформлены SVG-иллюстрации.

На каждой странице есть одна фиксированная ссылка «Наверх» с доступной подписью.
Она ведёт к `body#top`, поэтому возвращает к самому началу страницы, включая шапку.
При запросе уменьшенного движения плавная прокрутка отключается.
Уведомление демо-формы располагается выше стрелки.

Проверка: прокрутите каждую из пяти страниц вниз и нажмите стрелку; повторите на
узком экране и с клавиатуры. Проверьте новую гамму у карточек, форм, таблицы и подвала.

## Практические работы 13–15

- **13. Доступность.** У информативных изображений есть текстовые альтернативы, у декоративного изображения — пустой `alt`. ARIA дополняет нативную разметку там, где нужны имя области или состояние элемента.
- **14. Адаптация.** Тёмная графитово-фиолетовая палитра; гибкая вёрстка для телефона, планшета и компьютера. Для фотографии клавиатуры `<picture>` и `srcset` дают браузеру выбор размера, остальные фотографии масштабируются в карточках. Поля формы помещаются в узкую колонку; ячейки таблицы переносят текст, и при необходимости таблицу можно прокрутить отдельно.
- **15. Go.** `cmd/product/main.go` описывает товар через `struct` со строками, числами и логическими значениями. Операторы вычисляют скидку и определяют статус, а отдельные функции форматируют цену и составляют краткое описание. Результаты выводятся в терминал.

```sh
go run ./cmd/product
go test ./...
```

Для запуска нужна Go 1.22 или новее. Сборка проверена для Windows, macOS и Linux (x86-64 и ARM64). Исполняемый код на Go запускается отдельно от статического сайта. Чтобы открыть сам сайт, откройте `index.html` или запустите Live Server в корне проекта.

### Проверка доступности и адаптивности

[Lighthouse: полные отчёты по пяти страницам](lighthouse/reports.zip). Распакуйте архив и откройте JSON в Lighthouse Viewer. Замер: Lighthouse 13.6.0, мобильная конфигурация Chromium, локальный HTTP-сервер. Первый прогон выявил недостаточный контраст акцентов в подвале и баннерах; результаты ниже получены после его исправления.

| Страница | Доступность |
| --- | --- |
| `index.html` | 100/100 |
| `catalog.html` | 100/100 |
| `product.html` | 100/100 |
| `order.html` | 100/100 |
| `contacts.html` | 100/100 |

Автоматический балл не заменяет ручную проверку со скринридером. В Chromium проверены пять страниц на 320, 375, 768 и 1440 px: изображения загружаются, страница не прокручивается по горизонтали, видимые поля форм и таблица не выходят за края экрана. Браузер выбирает разные файлы изображения в карточке товара в зависимости от ширины.

## Фотографии и цены каталога

Цены зафиксированы для учебного проекта по открытым предложениям, доступным при обновлении 3 декабря 2026 года. Цена и наличие могут измениться. Отчёты Lighthouse из архива относятся к версии до обновления дизайна.

| Товар | Цена | Источник цены | Исходное фото |
| --- | ---: | --- | --- |
| Клавиатура Logitech K120 | 1 140 ₽ | [Ситилинк](https://www.citilink.ru/product/klaviatura-logitech-k120-for-business-usb-chernyi-920-002522-581696/) | [Фото](https://www.jbhifi.com.au/cdn/shop/products/394698-Product-0-I_92f5e9a0-1bff-47f3-a08d-5b92c3fdbbe4_1024x1024.png) |
| Мышь Logitech M185 | 1 039 ₽ | [KNS](https://www.knsneva.ru/product/mish-logitech-910-002238/) | [Фото](https://gland.vn/media/product/7781__logitech_m185_grey_wireless_mouse_1_.jpg) |
| Гарнитура Logitech H390 | 3 180 ₽ | [Ситилинк](https://www.citilink.ru/product/garnitura-logitech-h390-dlya-kontaktnyh-centrov-nakladnye-provodnye-ch-1978823/) | [Фото](https://static-media.laptopoutlet.co.uk/catalog/product/5/c/5c76546776f2e6fecf896c4ff55d598f.jpg?height=650) |
| Веб-камера Logitech C270 | 1 700 ₽ | [Ситилинк](https://www.citilink.ru/product/web-kamera-logitech-hd-webcam-c270-chernyi-960-000999-1896993/) | [Фото](https://resource.logitech.com/c_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/products/logitech/webcams/c270-hd-webcam/gallery/c270-hd-webcam-3-0224.png) |
| Лампа Xiaomi Mi LED Desk Lamp 1S | 5 590 ₽ | [Xiaomi Exclusive Store](https://tara.xiaomiexclusive.ru/item/nastolnaya-lampa-xiaomi-mi-led-desk-lamp-1s-belyi/) | [Фото](https://img.pccomponentes.com/articles/1070/10707993/1692-xiaomi-mi-led-desk-lamp-1s-lampara-inteligente-wifi.jpg) |
| USB-хаб TP-Link UH400 | 1 199 ₽ | [Ситилинк](https://www.citilink.ru/catalog/haby-razvetviteli/TPA5LINK/) | [Фото](https://static.tp-link.com/upload/image-header/UH400_UN_5.0_overview_normal_20250313031556h.png) |

После обновления тёмной темы Lighthouse снова показал 100/100 за доступность на всех пяти страницах. Загрузку фотографий и отсутствие горизонтальной прокрутки проверили в Chromium на ширинах 320, 375, 768 и 1440 px.

## Источники технических характеристик

- Logitech K120 — [DNS](https://www.dns-shop.ru/product/characteristics/5272a8b6985dd9cb/klaviatura-provodnaa-logitech-k120/).
- Logitech M185 — [DNS](https://www.dns-shop.ru/product/01eb2ca2a93530b0/mys-besprovodnaa-logitech-m185-910-002238-seryj/).
- Logitech H390 — [Ситилинк](https://www.citilink.ru/product/garnitura-logitech-h390-dlya-kontaktnyh-centrov-nakladnye-provodnye-ch-1978823/properties/).
- Logitech C270 — [DNS](https://dns-shop.kg/ru/product/fac0624d2244d582/veb-kamera-logitech-c270/).
- Xiaomi Mi LED Desk Lamp 1S — [Ситилинк](https://www.citilink.ru/product/umnyi-svetilnik-xiaomi-mi-led-desk-lamp-1s-nastolnyi-mue4105gl-1209212/).
- TP-Link UH400 — [DNS](https://www.dns-shop.ru/product/5935aced16433330/usb-razvetvitel-tp-link-uh400/).

## Каталог из 20 товаров

Светлая тема, избранное, сравнение (до трёх товаров) и корзина сохраняются в браузере. В каталоге работают поиск, фильтры категорий и цены, сортировка. Форма заказа учебная: не отправляет данные и не принимает оплату. Цены для 14 новых позиций указаны как учебные примеры.

Источники фотографий новых товаров:

- [Samsung T7](https://www.ldlc.com/en/product/PB00334797.html)
- [HyperX Cloud II](https://ca.hyperx.com/products/hyperx-cloud-ii)
- [Anker 341](https://thunderboltlaptop.com/best-usb-c-hubs/)
- [Logitech Brio 300](https://newworld.co.za/products/logitech-brio-300-full-hd-webcam-graphite)
- [Logitech G305](https://www.pccasegear.com/products/51647/logitech-g305-lightspeed-wireless-gaming-mouse-black)
- [Logitech K380](https://www.ergostyle.co.nz/products/logitech-k380-bluetooth-keyboard)
- [Xiaomi Monitor Light Bar 1S](https://gearybd.com/product/mi-computer-monitor-light-bar-remote-control)
- [Logitech C920](https://www.purplepanda.ie/logitech-c920-hd-pro-webcam-15-mp-1920-x-1080-pixels-usb-2-0-black)
- [Logitech MX Keys Mini](https://www.coolshop.se/produkt/logitech-mx-keys-mini-minimalistisk-traadloest-belyst-tangentbord-nordisk-layout/2394YC/)
- [Kingston Exodia](https://stylecom.ua/ua/product/usb-128gb-kingston-usb-3-2-dt-exodia-black-yellow)
- [Logitech M650](https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/248738_0_qqhsid.png)
- [BenQ ScreenBar](https://www.benq.com/ja-jp/lighting/monitor-light/screenbar/buy.html)
- [Logitech G435](https://cyccomputer.pe/38467-large_default/audifono-logitech-g-g435-lightspeed-wireless-black-con-microfono-pn981-001049.jpg)
- [TP-Link UH700](https://www.ravate.com/img/p/2/2/9/3/0/2/229302.jpg)

Обновлённые фото первых пяти товаров:

- [Logitech K120](https://www.palser.com/imgs/productos/productos35_6800.jpg)
- [Logitech M185](https://www.logitech.com/en-us/products/mice/m185-wireless-mouse.910-002225.html)
- [Logitech H390](https://www.ultrapc.ma/33380-large_default/logitech-usb-headset-h390-black.jpg)
- [Logitech C270](https://www.logitech.com/en-us/products/webcams/c270-hd-webcam.960-000694.html)
- [Xiaomi Mi LED Desk Lamp 1S](https://www.firstshop.co.za/cdn/shop/products/mue4105gl-other-accessories-42685786652836.png)
