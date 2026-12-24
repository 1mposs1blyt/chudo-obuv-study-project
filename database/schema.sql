PRAGMA foreign_keys = ON;

CREATE TABLE roles (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE users (
  id          INTEGER PRIMARY KEY,
  role_id     INTEGER NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
  login       TEXT NOT NULL UNIQUE,
  last_name   TEXT NOT NULL,
  first_name  TEXT NOT NULL,
  middle_name TEXT
);

CREATE TABLE categories (
  id        INTEGER PRIMARY KEY,
  parent_id INTEGER REFERENCES categories(id) ON DELETE RESTRICT,
  name      TEXT NOT NULL,
  UNIQUE (parent_id, name)
);

CREATE TABLE products (
  id           INTEGER PRIMARY KEY,
  category_id  INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  name         TEXT NOT NULL,
  manufacturer TEXT NOT NULL,
  description  TEXT NOT NULL,
  composition  TEXT NOT NULL,
  price        INTEGER NOT NULL CHECK (price >= 0),
  image        TEXT
);

CREATE TABLE sizes (
  id    INTEGER PRIMARY KEY,
  value REAL NOT NULL UNIQUE CHECK (value > 0)
);

CREATE TABLE product_items (
  id         INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  size_id    INTEGER NOT NULL REFERENCES sizes(id) ON DELETE RESTRICT,
  quantity   INTEGER NOT NULL CHECK (quantity >= 0),
  UNIQUE (product_id, size_id)
);

CREATE TABLE orders (
  id         INTEGER PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  order_date TEXT NOT NULL
);

CREATE TABLE order_items (
  id              INTEGER PRIMARY KEY,
  order_id        INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_item_id INTEGER NOT NULL REFERENCES product_items(id) ON DELETE RESTRICT,
  quantity        INTEGER NOT NULL CHECK (quantity > 0),
  unit_price      INTEGER NOT NULL CHECK (unit_price >= 0),
  UNIQUE (order_id, product_item_id)
);
