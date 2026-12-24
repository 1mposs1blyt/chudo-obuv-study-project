import { getToday } from '../shared/date'
import type {
  Client,
  DeleteOrderResult,
  OrderDetails,
  OrderForm,
  OrderItem,
  OrderRequestItem,
  OrderSummary,
  SaveOrderResult,
  UserRole
} from '../shared/types'
import { getCurrentUser } from './auth'
import { getCatalog } from './catalog'
import { db } from './db'

const STAFF_ROLES: UserRole[] = ['Менеджер', 'Администратор']
const ADMIN_ROLES: UserRole[] = ['Администратор']

class OrderError extends Error {}

function checkRole(roles: UserRole[]): void {
  const user = getCurrentUser()
  if (!user || !roles.includes(user.role)) {
    throw new OrderError('Недостаточно прав для этого действия.')
  }
}

function runInTransaction<Result>(action: () => Result): Result {
  db.exec('BEGIN IMMEDIATE')
  try {
    const result = action()
    db.exec('COMMIT')
    return result
  } catch (error) {
    // Ошибка на любом шаге отменяет все изменения
    db.exec('ROLLBACK')
    throw error
  }
}

function getErrorMessage(error: unknown): string {
  console.error(error)
  return error instanceof OrderError
    ? error.message
    : 'Не удалось сохранить изменения. Попробуйте ещё раз.'
}

function getCurrentPrices(): Map<number, number> {
  const prices = new Map<number, number>()
  for (const product of getCatalog()) {
    for (const item of product.items) {
      prices.set(item.id, product.finalPrice)
    }
  }
  return prices
}

function insertOrder(clientId: number, orderDate: string): number {
  const result = db
    .prepare('INSERT INTO orders (user_id, order_date) VALUES (?, ?)')
    .run(clientId, orderDate)
  return Number(result.lastInsertRowid)
}

function insertItems(
  orderId: number,
  items: OrderRequestItem[],
  prices: Map<number, number>
): number {
  const reduceStock = db.prepare(
    'UPDATE product_items SET quantity = quantity - ? WHERE id = ? AND quantity >= ?'
  )
  const insertItem = db.prepare(
    `INSERT INTO order_items (order_id, product_item_id, quantity, unit_price)
     VALUES (?, ?, ?, ?)`
  )

  let total = 0
  for (const { productItemId, quantity } of items) {
    const price = prices.get(productItemId)
    if (price === undefined) {
      throw new OrderError('Товар не найден. Обновите каталог и повторите заказ.')
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new OrderError('Количество должно быть целым числом больше нуля.')
    }
    // Остаток уменьшится, только если пар на складе достаточно
    const { changes } = reduceStock.run(quantity, productItemId, quantity)
    if (Number(changes) === 0) {
      throw new OrderError('Недостаточно товара на складе. Уменьшите количество.')
    }
    insertItem.run(orderId, productItemId, quantity, price)
    total += price * quantity
  }
  return total
}

function returnItemsToStock(orderId: number): void {
  db.prepare(
    `UPDATE product_items
     SET quantity = quantity + (
       SELECT order_items.quantity
       FROM order_items
       WHERE order_items.order_id = ? AND order_items.product_item_id = product_items.id
     )
     WHERE id IN (SELECT product_item_id FROM order_items WHERE order_id = ?)`
  ).run(orderId, orderId)
}

export function createOrder(items: OrderRequestItem[]): SaveOrderResult {
  const user = getCurrentUser()
  if (!user) {
    return { success: false, message: 'Чтобы оформить заказ, войдите в систему.' }
  }
  if (items.length === 0) {
    return { success: false, message: 'Корзина пуста. Добавьте товары из каталога.' }
  }

  try {
    return runInTransaction(() => {
      const prices = getCurrentPrices()
      const orderId = insertOrder(user.id, getToday())
      return { success: true, orderId, total: insertItems(orderId, items, prices) }
    })
  } catch (error) {
    return { success: false, message: getErrorMessage(error) }
  }
}

export function getOrders(): OrderSummary[] {
  checkRole(STAFF_ROLES)
  return db
    .prepare(
      `SELECT
         orders.id,
         orders.order_date AS orderDate,
         users.last_name || ' ' || users.first_name
           || COALESCE(' ' || users.middle_name, '') AS clientName,
         SUM(order_items.quantity) AS totalQuantity,
         SUM(order_items.quantity * order_items.unit_price) AS total
       FROM orders
       JOIN users ON users.id = orders.user_id
       JOIN order_items ON order_items.order_id = orders.id
       GROUP BY orders.id
       ORDER BY orders.order_date DESC, orders.id DESC`
    )
    .all() as unknown as OrderSummary[]
}

export function getOrder(orderId: number): OrderDetails | null {
  checkRole(STAFF_ROLES)
  const order = db
    .prepare(
      `SELECT
         orders.id,
         orders.order_date AS orderDate,
         orders.user_id AS clientId,
         users.last_name || ' ' || users.first_name
           || COALESCE(' ' || users.middle_name, '') AS clientName
       FROM orders
       JOIN users ON users.id = orders.user_id
       WHERE orders.id = ?`
    )
    .get(orderId) as unknown as Omit<OrderDetails, 'items'> | undefined
  if (!order) {
    return null
  }

  const items = db
    .prepare(
      `SELECT
         order_items.product_item_id AS productItemId,
         products.manufacturer || ' | ' || products.name AS title,
         sizes.value AS size,
         order_items.unit_price AS price,
         order_items.quantity,
         product_items.quantity + order_items.quantity AS available
       FROM order_items
       JOIN product_items ON product_items.id = order_items.product_item_id
       JOIN products ON products.id = product_items.product_id
       JOIN sizes ON sizes.id = product_items.size_id
       WHERE order_items.order_id = ?
       ORDER BY order_items.id`
    )
    .all(orderId) as unknown as OrderItem[]
  return { ...order, items }
}

export function getClients(): Client[] {
  checkRole(STAFF_ROLES)
  return db
    .prepare(
      `SELECT
         id,
         last_name || ' ' || first_name || COALESCE(' ' || middle_name, '') AS fullName
       FROM users
       ORDER BY last_name, first_name`
    )
    .all() as unknown as Client[]
}

function updateOrder(orderId: number, form: OrderForm): number {
  const order = getOrder(orderId)
  if (!order) {
    throw new OrderError('Заказ не найден. Возможно, его уже удалили.')
  }
  // У товаров, которые уже были в заказе, цена не меняется
  const prices = getCurrentPrices()
  for (const item of order.items) {
    prices.set(item.productItemId, item.price)
  }

  returnItemsToStock(orderId)
  db.prepare('DELETE FROM order_items WHERE order_id = ?').run(orderId)
  db.prepare('UPDATE orders SET user_id = ?, order_date = ? WHERE id = ?').run(
    form.clientId,
    form.orderDate,
    orderId
  )
  return insertItems(orderId, form.items, prices)
}

export function saveOrderForm(form: OrderForm): SaveOrderResult {
  try {
    // Добавлять заказы может менеджер, а редактировать — только администратор
    checkRole(form.orderId === null ? STAFF_ROLES : ADMIN_ROLES)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.orderDate)) {
      throw new OrderError('Укажите дату заказа.')
    }
    if (form.items.length === 0) {
      throw new OrderError('Добавьте в заказ хотя бы один товар.')
    }

    return runInTransaction(() => {
      if (form.orderId !== null) {
        const total = updateOrder(form.orderId, form)
        return { success: true, orderId: form.orderId, total }
      }
      const prices = getCurrentPrices()
      const orderId = insertOrder(form.clientId, form.orderDate)
      return { success: true, orderId, total: insertItems(orderId, form.items, prices) }
    })
  } catch (error) {
    return { success: false, message: getErrorMessage(error) }
  }
}

export function deleteOrder(orderId: number): DeleteOrderResult {
  try {
    checkRole(STAFF_ROLES)
    runInTransaction(() => {
      returnItemsToStock(orderId)
      // Строки заказа удалятся сами: в схеме стоит ON DELETE CASCADE
      const { changes } = db.prepare('DELETE FROM orders WHERE id = ?').run(orderId)
      if (Number(changes) === 0) {
        throw new OrderError('Заказ не найден. Возможно, его уже удалили.')
      }
    })
    return { success: true }
  } catch (error) {
    return { success: false, message: getErrorMessage(error) }
  }
}