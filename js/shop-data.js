/* Данные для поиска, сравнения и корзины. */
const shopProducts = [
  {
    "id": "keyboard",
    "path": "product.html",
    "title": "Клавиатура Logitech K120",
    "category": "keyboard",
    "description": "Полноразмерная мембранная клавиатура с цифровым блоком и подключением по USB.",
    "price": 1140,
    "spec": [
      [
        "Тип",
        "Мембранная"
      ],
      [
        "Подключение",
        "Проводное, USB-A"
      ],
      [
        "Размер раскладки",
        "100%"
      ],
      [
        "Подсветка",
        "Нет"
      ]
    ]
  },
  {
    "id": "mouse",
    "path": "product-mouse.html",
    "title": "Мышь Logitech M185",
    "category": "mouse",
    "description": "Оптическая беспроводная мышь с USB-приёмником и разрешением 1000 dpi.",
    "price": 1039,
    "spec": [
      [
        "Подключение",
        "Радиоканал, USB-приёмник"
      ],
      [
        "Сенсор",
        "Оптический, 1000 dpi"
      ],
      [
        "Кнопки",
        "3, включая колесо"
      ],
      [
        "Питание",
        "1 батарейка AA"
      ]
    ]
  },
  {
    "id": "headphones",
    "path": "product-headphones.html",
    "title": "Гарнитура Logitech H390",
    "category": "headphones",
    "description": "Проводная USB-гарнитура с микрофоном для звонков и видеовстреч.",
    "price": 3180,
    "spec": [
      [
        "Подключение",
        "Проводное, USB-A"
      ],
      [
        "Тип наушников",
        "Накладные"
      ],
      [
        "Микрофон",
        "На поворотной штанге"
      ],
      [
        "Цвет",
        "Чёрный"
      ]
    ]
  },
  {
    "id": "camera",
    "path": "product-camera.html",
    "title": "Веб-камера Logitech C270",
    "category": "camera",
    "description": "Камера HD 720p со встроенным микрофоном и креплением на монитор.",
    "price": 1700,
    "spec": [
      [
        "Разрешение видео",
        "1280 × 720"
      ],
      [
        "Частота кадров",
        "До 30 кадров/с"
      ],
      [
        "Подключение",
        "Проводное, USB-A"
      ],
      [
        "Крепление",
        "Зажим для экрана"
      ]
    ]
  },
  {
    "id": "lamp",
    "path": "product-lamp.html",
    "title": "Лампа Xiaomi Mi LED Desk Lamp 1S",
    "category": "lighting",
    "description": "Настольная LED-лампа с регулировкой яркости и цветовой температуры.",
    "price": 5590,
    "spec": [
      [
        "Источник света",
        "Светодиоды"
      ],
      [
        "Цветовая температура",
        "2600–5000 К"
      ],
      [
        "Управление",
        "Ручка на основании"
      ],
      [
        "Цвет корпуса",
        "Белый"
      ]
    ]
  },
  {
    "id": "hub",
    "path": "product-hub.html",
    "title": "USB-хаб TP-Link UH400",
    "category": "hub",
    "description": "Компактный хаб с четырьмя портами USB 3.0.",
    "price": 1199,
    "spec": [
      [
        "Вход",
        "USB-A"
      ],
      [
        "Выходы",
        "USB-A 3.2 Gen 1 (USB 3.0)"
      ],
      [
        "Питание",
        "От USB-порта компьютера"
      ],
      [
        "Цвет",
        "Чёрный"
      ]
    ]
  },
  {
    "id": "k380",
    "path": "product-k380.html",
    "title": "Клавиатура Logitech K380",
    "category": "keyboard",
    "description": "Компактная Bluetooth-клавиатура с круглыми клавишами. Кнопки переключения помогают работать с несколькими устройствами.",
    "price": 3490,
    "spec": [
      [
        "Связь",
        "Bluetooth"
      ],
      [
        "Питание",
        "2 батарейки AAA"
      ],
      [
        "Переключение",
        "до 3 устройств"
      ]
    ]
  },
  {
    "id": "mx-keys-mini",
    "path": "product-mx-keys-mini.html",
    "title": "Клавиатура Logitech MX Keys Mini",
    "category": "keyboard",
    "description": "Компактная клавиатура с подсветкой для рабочего стола и поездок. Заряжается через USB-C.",
    "price": 9990,
    "spec": [
      [
        "Связь",
        "Bluetooth Low Energy"
      ],
      [
        "Зарядка",
        "USB-C"
      ],
      [
        "Подсветка",
        "есть"
      ]
    ]
  },
  {
    "id": "g305",
    "path": "product-g305.html",
    "title": "Мышь Logitech G305 LIGHTSPEED",
    "category": "mouse",
    "description": "Беспроводная игровая мышь с датчиком HERO и USB-приёмником LIGHTSPEED.",
    "price": 4590,
    "spec": [
      [
        "Сенсор",
        "HERO"
      ],
      [
        "Разрешение",
        "до 12 000 dpi"
      ],
      [
        "Питание",
        "1 батарейка AA"
      ]
    ]
  },
  {
    "id": "m650",
    "path": "product-m650.html",
    "title": "Мышь Logitech Signature M650",
    "category": "mouse",
    "description": "Беспроводная мышь с тихими кнопками и колесом SmartWheel для работы с длинными документами.",
    "price": 3290,
    "spec": [
      [
        "Связь",
        "Bluetooth LE или Logi Bolt"
      ],
      [
        "Колесо",
        "SmartWheel"
      ],
      [
        "Питание",
        "1 батарейка AA"
      ]
    ]
  },
  {
    "id": "g435",
    "path": "product-g435.html",
    "title": "Гарнитура Logitech G435",
    "category": "headphones",
    "description": "Лёгкая беспроводная гарнитура с двумя встроенными микрофонами и подключением по Bluetooth или LIGHTSPEED.",
    "price": 6490,
    "spec": [
      [
        "Связь",
        "LIGHTSPEED и Bluetooth"
      ],
      [
        "Динамики",
        "40 мм"
      ],
      [
        "Микрофоны",
        "встроенные"
      ]
    ]
  },
  {
    "id": "cloud-ii",
    "path": "product-cloud-ii.html",
    "title": "Гарнитура HyperX Cloud II",
    "category": "headphones",
    "description": "Проводная полноразмерная гарнитура со съёмным микрофоном и амбушюрами с эффектом памяти.",
    "price": 7990,
    "spec": [
      [
        "Подключение",
        "3,5 мм и USB-аудиоблок"
      ],
      [
        "Динамики",
        "53 мм"
      ],
      [
        "Микрофон",
        "съёмный"
      ]
    ]
  },
  {
    "id": "c920",
    "path": "product-c920.html",
    "title": "Веб-камера Logitech C920 HD Pro",
    "category": "camera",
    "description": "Камера для видеовстреч и записи Full HD с автофокусом и двумя микрофонами.",
    "price": 7490,
    "spec": [
      [
        "Видео",
        "1080p при 30 кадрах/с"
      ],
      [
        "Фокус",
        "автоматический"
      ],
      [
        "Подключение",
        "USB-A"
      ]
    ]
  },
  {
    "id": "brio-300",
    "path": "product-brio-300.html",
    "title": "Веб-камера Logitech Brio 300",
    "category": "camera",
    "description": "Компактная камера Full HD с микрофоном и встроенной шторкой приватности.",
    "price": 5290,
    "spec": [
      [
        "Видео",
        "1080p при 30 кадрах/с"
      ],
      [
        "Подключение",
        "USB-C"
      ],
      [
        "Шторка",
        "встроенная"
      ]
    ]
  },
  {
    "id": "screenbar",
    "path": "product-screenbar.html",
    "title": "Лампа BenQ ScreenBar",
    "category": "lighting",
    "description": "Световая панель крепится сверху монитора и освещает клавиатуру и рабочую поверхность.",
    "price": 12490,
    "spec": [
      [
        "Крепление",
        "на монитор"
      ],
      [
        "Питание",
        "USB"
      ],
      [
        "Регулировка",
        "яркость и цветовая температура"
      ]
    ]
  },
  {
    "id": "mi-light-bar",
    "path": "product-mi-light-bar.html",
    "title": "Лампа Xiaomi Mi Computer Monitor Light Bar 1S",
    "category": "lighting",
    "description": "Лампа для монитора с асимметричным светом. Яркость и оттенок света можно настроить с пульта.",
    "price": 5990,
    "spec": [
      [
        "Крепление",
        "на монитор"
      ],
      [
        "Управление",
        "беспроводной пульт"
      ],
      [
        "Питание",
        "USB-C"
      ]
    ]
  },
  {
    "id": "uh700",
    "path": "product-uh700.html",
    "title": "USB-хаб TP-Link UH700",
    "category": "hub",
    "description": "Хаб с семью USB-портами и внешним питанием для рабочего места с несколькими устройствами.",
    "price": 3590,
    "spec": [
      [
        "Порты",
        "7 × USB-A"
      ],
      [
        "Интерфейс",
        "USB 3.0"
      ],
      [
        "Питание",
        "внешний адаптер"
      ]
    ]
  },
  {
    "id": "anker-341",
    "path": "product-anker-341.html",
    "title": "USB-C хаб Anker 341",
    "category": "hub",
    "description": "Многопортовый адаптер для ноутбука с USB-C: подключает монитор по HDMI и поддерживает карты памяти.",
    "price": 5490,
    "spec": [
      [
        "Подключение",
        "USB-C"
      ],
      [
        "Видео",
        "HDMI"
      ],
      [
        "Карты",
        "SD и microSD"
      ]
    ]
  },
  {
    "id": "t7",
    "path": "product-t7.html",
    "title": "Внешний SSD Samsung T7 1 ТБ",
    "category": "storage",
    "description": "Портативный SSD в алюминиевом корпусе для резервных копий и переноса больших файлов.",
    "price": 10990,
    "spec": [
      [
        "Объём",
        "1 ТБ"
      ],
      [
        "Интерфейс",
        "USB 3.2 Gen 2"
      ],
      [
        "Чтение",
        "до 1050 МБ/с"
      ]
    ]
  },
  {
    "id": "exodia",
    "path": "product-exodia.html",
    "title": "Флешка Kingston DataTraveler Exodia 128 ГБ",
    "category": "storage",
    "description": "Флешка с защитным колпачком и петлёй для крепления на ключах.",
    "price": 990,
    "spec": [
      [
        "Объём",
        "128 ГБ"
      ],
      [
        "Разъём",
        "USB-A"
      ],
      [
        "Интерфейс",
        "USB 3.2 Gen 1"
      ]
    ]
  }
];
