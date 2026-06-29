# Game List — Pragmatic Play

SPA-приложение со списком игр Pragmatic Play. Реализовано как тестовое задание для позиции Middle Frontend Developer.

## Возможности

- Отображение списка игр с превью и названием
- Поиск по названию игры (по кнопке **SEARCH** или Enter)
- Фильтрация по типу игры (`gameTypeID`)
- Ленивая подгрузка списка при скролле (`IntersectionObserver`, без сторонних библиотек)
- Адаптивная сетка карточек

## Стек

- React 19 + TypeScript
- Webpack 5
- Redux Toolkit + RTK Query
- React Router v6
- SCSS (CSS Modules)
- ESLint, Prettier, Stylelint

## Требования

- Node.js 18+
- npm

## Установка и запуск

### Разработка

```bash
npm install
npm start
```

Приложение откроется на [http://localhost:3000](http://localhost:3000).

В режиме разработки запросы к API проксируются через `webpack-dev-server`:

```
/api/pragmatic/* → https://belparyaj.com/pragmatic/*
```

### Production

```bash
npm run build
npm run serve
```

`server.js` раздаёт статику из `dist/` и проксирует `/api` на `belparyaj.com`.

## Скрипты

| Команда | Описание |
|---------|----------|
| `npm start` | Dev-сервер с hot reload |
| `npm run build` | Production-сборка в `dist/` |
| `npm run serve` | Запуск production-сервера |
| `npm run lint` | Проверка TypeScript/React (ESLint) |
| `npm run lint:fix` | Автоисправление ESLint |
| `npm run lint:styles` | Проверка SCSS (Stylelint) |
| `npm run format` | Форматирование Prettier |
| `npm run format:check` | Проверка форматирования |

## API

**Список игр:**

```
GET https://belparyaj.com/pragmatic/game/list?partner_name=belparyaj
```

**Превью игры:**

```
https://bsw-dk1.pragmaticplay.net/game_pic/square/200/{gameID}.png
```

## Структура проекта

```
src/
├── app/              # Роутинг, store, провайдеры
├── entities/         # Сущности (game: API, типы, GameCard)
├── features/         # Фичи (поиск, фильтр)
├── widgets/          # Виджеты (GameList, GamesToolbar)
├── pages/            # Страницы
└── shared/           # UI-компоненты, стили, конфиг
```

Архитектура близка к Feature-Sliced Design.

## Дизайн

Макет: [Figma — Test task](https://www.figma.com/file/jhRZhD6IhW88nKmigScPro/Test-task?type=design&node-id=0%3A1&mode=design)

## Лицензия

ISC
