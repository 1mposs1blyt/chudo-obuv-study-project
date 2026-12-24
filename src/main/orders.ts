import type { CreateOrderResult, OrderRequestItem } from '../shared/types'
import { getCurrentUser } from './auth'
import { getCatalog } from './catalog'
import { db } from './db'

class OrderError extends Error {}

function getToday(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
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

function saveOrder(userId: number, items: OrderRequestItem[]): { orderId: number; total: number } {
  const prices = getCurrentPrices()
  const order = db
    .prepare('INSERT INTO orders (user_id, order_date) VALUES (?, ?)')
    .run(userId, getToday())
  const orderId = Number(order.lastInsertRowid)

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
      throw new OrderError('Товар из корзины не найден. Обновите каталог и повторите заказ.')
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new OrderError('Количество должно быть целым числом больше нуля.')
    }
    // Остаток уменьшится, только если пар на складе достаточно
    const { changes } = reduceStock.run(quantity, productItemId, quantity)
    if (Number(changes) === 0) {
      throw new OrderError('Недостаточно товара на складе. Уменьшите количество в корзине.')
    }
    insertItem.run(orderId, productItemId, quantity, price)
    total += price * quantity
  }
  return { orderId, total }
}

export function createOrder(items: OrderRequestItem[]): CreateOrderResult {
  const user = getCurrentUser()
  if (!user) {
    return { success: false, message: 'Чтобы оформить заказ, войдите в систему.' }
  }
  if (items.length === 0) {
    return { success: false, message: 'Корзина пуста. Добавьте товары из каталога.' }
  }

  db.exec('BEGIN IMMEDIATE')
  try {
    const order = saveOrder(user.id, items)
    db.exec('COMMIT')
    return { success: true, ...order }
  } catch (error) {
    // Ошибка в любой строке отменяет весь заказ
    db.exec('ROLLBACK')
    console.error(error)
    return {
      success: false,
      message:
        error instanceof OrderError
          ? error.message
          : 'Не удалось сохранить заказ. Попробуйте ещё раз.'
    }
  }
}