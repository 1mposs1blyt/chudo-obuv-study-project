import { readFileSync, rmSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import * as XLSX from 'xlsx'

const DB_PATH = 'database/chudo-obuv.db'

// В файле товаров название длиннее, чем в файлах остатков и заказов
const PRODUCT_NAME_FIXES: Record<string, string> = {
  'Черные туфли в классическом стиле — база для деловых образов':
    'Черные туфли в классическом стиле'
}

function readRows(fileName: string): string[][] {
  const workbook = XLSX.read(readFileSync(`database/import/${fileName}`))
  const sheet = workbook.Sheets[workbook.SheetNames[0]]
  const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: '' })
  return rows
    .slice(1)
    .map((row) => row.map((cell) => String(cell).replace(/\s+/g, ' ').trim()))
    .filter((row) => row[0] !== '')
}

rmSync(DB_PATH, { force: true })
const db = new DatabaseSync(DB_PATH)
db.exec(readFileSync('database/schema.sql', 'utf-8'))

function importUsers(): void {
  const insertRole = db.prepare('INSERT OR IGNORE INTO roles (name) VALUES (?)')
  const insertUser = db.prepare(`
    INSERT INTO users (role_id, login, last_name, first_name, middle_name)
    VALUES ((SELECT id FROM roles WHERE name = ?), ?, ?, ?, ?)
  `)
  for (const [lastName, firstName, middleName, login, role] of readRows('Users_import.xlsx')) {
    insertRole.run(role)
    insertUser.run(role, login, lastName, firstName, middleName || null)
  }
}

function getCategoryId(name: string, parentId: number | null): number {
  const found = db
    .prepare('SELECT id FROM categories WHERE name = ? AND parent_id IS ?')
    .get(name, parentId)
  if (found) {
    return Number(found.id)
  }
  const result = db
    .prepare('INSERT INTO categories (name, parent_id) VALUES (?, ?)')
    .run(name, parentId)
  return Number(result.lastInsertRowid)
}

function importProducts(): void {
  const insertProduct = db.prepare(`
    INSERT INTO products
      (category_id, name, manufacturer, description, composition, price, image)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  for (const row of readRows('Products_import.xlsx')) {
    const [category, subcategory, image, name, manufacturer, description, composition, price] = row
    const categoryId = getCategoryId(subcategory, getCategoryId(category, null))
    const productName = PRODUCT_NAME_FIXES[name] ?? name
    insertProduct.run(
      categoryId,
      productName,
      manufacturer,
      description,
      composition,
      Number(price),
      image || null
    )
  }
}

function importSizes(): void {
  const insertSize = db.prepare('INSERT INTO sizes (value) VALUES (?)')
  for (const [size] of readRows('Sizes_import.xlsx')) {
    insertSize.run(Number(size))
  }
}

function importStockItems(): void {
  const insertItem = db.prepare(`
    INSERT INTO product_items (product_id, size_id, quantity)
    VALUES (
      (SELECT id FROM products WHERE name = ? AND manufacturer = ?),
      (SELECT id FROM sizes WHERE value = ?),
      ?
    )
  `)
  for (const [name, manufacturer, size, quantity] of readRows('Stock_Items_import.xlsx')) {
    insertItem.run(name, manufacturer, Number(size), Number(quantity))
  }
}

function toIsoDate(excelDate: number): string {
  const daysFrom1900To1970 = 25569
  const milliseconds = (excelDate - daysFrom1900To1970) * 24 * 60 * 60 * 1000
  return new Date(milliseconds).toISOString().slice(0, 10)
}

function importOrders(): void {
  const insertOrder = db.prepare(`
    INSERT OR IGNORE INTO orders (id, user_id, order_date)
    VALUES (?, (
      SELECT id FROM users
      WHERE last_name || ' ' || first_name || ' ' || middle_name = ?
    ), ?)
  `)
  const insertOrderItem = db.prepare(`
    INSERT INTO order_items (order_id, product_item_id, quantity, unit_price)
    VALUES (?, (
      SELECT product_items.id
      FROM product_items
      JOIN products ON products.id = product_items.product_id
      JOIN sizes ON sizes.id = product_items.size_id
      WHERE products.name = ? AND products.manufacturer = ? AND sizes.value = ?
    ), ?, ?)
  `)

  for (const row of readRows('Orders_import.xlsx')) {
    const [orderId, date, clientName, , productName, manufacturer, size, quantity, price] = row
    const orderDate = toIsoDate(Number(date))
    insertOrder.run(Number(orderId), clientName, orderDate)
    insertOrderItem.run(
      Number(orderId),
      productName,
      manufacturer,
      Number(size),
      Number(quantity),
      Number(price)
    )
  }
}

db.exec('BEGIN')
importUsers()
importProducts()
importSizes()
importStockItems()
importOrders()
db.exec('COMMIT')

for (const table of [
  'users',
  'categories',
  'products',
  'sizes',
  'product_items',
  'orders',
  'order_items'
]) {
  const row = db.prepare(`SELECT COUNT(*) AS total FROM ${table}`).get()
  console.log(`${table}: ${row?.total}`)
}
