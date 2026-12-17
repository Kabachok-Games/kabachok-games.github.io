<div align="center">

<img src="assets/hero-greenhouse.jpg" alt="Kabachok Games — The Game Greenhouse" width="100%" />

<h1>Kabachok Games</h1>

<p>
  <strong>Выращиваем браузерные игры</strong> &nbsp;/&nbsp; <strong>We Grow Browser Games</strong>
</p>

<p>
  <a href="https://kabachok-games.github.io">
    <img src="https://img.shields.io/badge/Live%20Site-kabachok--games.github.io-FFD34D?style=for-the-badge&labelColor=0B3D27" alt="Live Site" />
  </a>
  <img src="https://img.shields.io/badge/Languages-RU%20%2F%20EN-CFF46A?style=for-the-badge&labelColor=0B3D27" alt="Languages RU and EN" />
  <img src="https://img.shields.io/badge/Stack-HTML5%20%2B%20CSS3%20%2B%20ES6-4CAF50?style=for-the-badge&labelColor=0B3D27" alt="Static HTML5 CSS3 ES6" />
  <img src="https://img.shields.io/badge/Motion-GPU%20Only%2060%20FPS-FFF8E6?style=for-the-badge&labelColor=0B3D27" alt="GPU Only 60 FPS Motion" />
</p>

</div>

---

Официальный двуязычный сайт-визитка независимой инди-студии **Kabachok Games** на GitHub Pages: **[kabachok-games.github.io](https://kabachok-games.github.io)**.

### Что внутри сайта

- **Мгновенный `RU / EN`:** переключение без перезагрузки страницы, автоопределение языка браузера и сохранение выбора.
- **Реальная витрина «Штурмобилей»:** интерактивный переключатель живых скриншотов 3D-игры (гараж, бой, пустыня).
- **Живой сплеш-кит студии:** интерактивный бегущий кабачок на полосе загрузки прямо в секции и в полноэкранном режиме.
- **Тактильный отклик:** опциональный процедурный Web Audio клик, мягкий GPU-параллакс теплицы и полная поддержка `prefers-reduced-motion`.
- **Нулевой вес фреймворков:** чистый HTML5 + CSS3 (дизайн-токены в `styles/tokens.css`) + Vanilla ES6 JS.

---

## Витрина первого проекта — Штурмобили (Siege Rigs)

<table>
  <tr>
    <td align="center" width="33%">
      <img src="assets/games/siege-rigs-garage.jpg" alt="Штурмобили — 3D гараж" width="100%" /><br />
      <sub><b>3D Гараж</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="assets/games/siege-rigs-combat.jpg" alt="Штурмобили — бой на острове" width="100%" /><br />
      <sub><b>Штурм башен</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="assets/games/siege-rigs-desert.jpg" alt="Штурмобили — тактическая пустыня" width="100%" /><br />
      <sub><b>Выбор колонны</b></sub>
    </td>
  </tr>
</table>

---

## Структура проекта

```text
kabachok-games.github.io/
├── index.html                  # Семантическая двуязычная разметка (RU / EN)
├── .nojekyll                   # Прямая раздача статики на GitHub Pages
├── .gitignore                  # Исключает исходники FigCraft, ОС-мусор и кэш
├── styles/
│   ├── tokens.css              # Единые дизайн-токены студии Kabachok Games
│   ├── base.css                # Сброс, фокус-кольца, prefers-reduced-motion
│   └── main.css                # Композиция, адаптив 375px–1920px и GPU-анимации
├── scripts/
│   └── app.js                  # i18n, галерея скринов, сплеш-контроллер, Web Audio, параллакс
└── assets/
    ├── hero-greenhouse.jpg     # Иллюстрация теплицы-студии
    ├── logo-mark-clean.png     # Логотип для сплеш-экрана
    ├── emblem.png              # Эмблема в шапке и favicon.png
    ├── mascot-gamer.png        # Маскот Кабачок с геймпадом
    ├── mascot-running.png      # Бегущий маскот для прогресс-бара
    └── games/                  # Реальные скриншоты «Штурмобилей»
```

---

## Локальный запуск

```sh
git clone git@github.com:Kabachok-Games/kabachok-games.github.io.git
cd kabachok-games.github.io
npx serve .
```

---

<div align="center">
  <sub><b>Kabachok Games</b> — Выращиваем игры / We Grow Games</sub>
</div>
