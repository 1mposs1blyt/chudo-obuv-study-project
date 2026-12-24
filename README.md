# Чудо Обувь

Настольное приложение для заказа обуви: каталог, корзина, управление заказами и статистика.
Учебный проект по заданию КИМ 09.02.07-2-2027.

## Технологии

Electron, React, TypeScript, SQLite (встроенный модуль `node:sqlite`).

## Запуск

Нужен Node.js 24.

```bash
npm install
node scripts/import.mts
npm run dev
```

`scripts/import.mts` создаёт базу `database/chudo-obuv.db` заново и загружает в неё данные из
`database/import`. Готовая база с данными есть и в виде скрипта `database/chudo-obuv.sql`.

## Вход

Пароль не нужен, только логин.

| Логин    | Роль                                              |
| ------------- | ----------------------------------------------------- |
| `aalekseev` | авторизованный пользователь |
| `papetrov`  | менеджер                                      |
| `isivanov`  | администратор                            |

Каталог можно посмотреть и без входа, как гость.

## Возможности

- **Гость:** просмотр каталога.
- **Пользователь:** поиск, фильтр по категории, сортировка по цене, корзина, оформление заказа.
- **Менеджер:** то же, а также список и состав заказов, добавление и удаление, статистика.
- **Администратор:** то же, а также редактирование заказа.

Скидка 25% действует на товары, которые не заказывали в апреле текущего года. Товары, которых
осталось не больше трёх пар, выделены цветом.

## Структур

# chudo-obuv

An Electron application with React and TypeScript

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) + [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) + [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

## Project Setup

### Install

```bash
$ npm install
```

### Development

```bash
$ npm run dev
```

### Build

```bash
# For windows
$ npm run build:win

# For macOS
$ npm run build:mac

# For Linux
$ npm run build:linux
```
