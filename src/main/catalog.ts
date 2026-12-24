import type { CatalogProduct, ProductItem } from '../shared/types'
import { db } from './db'

const DISCOUNT_PERCENT = 25

interface ProductRow extends Omit<CatalogProduct, 'finalPrice' | 'items'> {
  aprilOrders: number
}

export function calculateFinalPrice(price: number, aprilOrders: number): number {
  if (aprilOrders > 0) {
    return price
  }
  return Math.round((price * (100 - DISCOUNT_PERCENT)) / 100)
}
function getItemsByProduct(): Map<number, ProductItem[]> {
  const rows = db
    .prepare(
      `SELECT
         product_items.product_id AS productId,
         product_items.id,
         sizes.value AS size,
         product_items.quantity
       FROM product_items
       JOIN sizes ON sizes.id = product_items.size_id
       ORDER BY sizes.value`
    )
    .all() as unknown as (ProductItem & { productId: number })[]

  const itemsByProduct = new Map<number, ProductItem[]>()
  for (const { productId, ...item } of rows) {
    const items = itemsByProduct.get(productId) ?? []
    items.push(item)
    itemsByProduct.set(productId, items)
  }
  return itemsByProduct
}
export function getCatalog(): CatalogProduct[] {
  const april = `${new Date().getFullYear()}-04-%`
  const rows = db
    .prepare(
      `SELECT
         products.id,
         parent.name || ' / ' || categories.name AS category,
         products.name,
         products.manufacturer,
         products.composition,
         products.image,
         products.price,
         (SELECT COALESCE(SUM(quantity), 0)
          FROM product_items
          WHERE product_id = products.id) AS totalQuantity,
         (SELECT COUNT(*)
          FROM order_items
          JOIN orders ON orders.id = order_items.order_id
          JOIN product_items ON product_items.id = order_items.product_item_id
          WHERE product_items.product_id = products.id
            AND orders.order_date LIKE ?) AS aprilOrders
       FROM products
       JOIN categories ON categories.id = products.category_id
       JOIN categories AS parent ON parent.id = categories.parent_id
       ORDER BY products.id`
    )
    .all(april) as unknown as ProductRow[]

  const itemsByProduct = getItemsByProduct()

  return rows.map(({ aprilOrders, ...product }) => ({
    ...product,
    finalPrice: calculateFinalPrice(product.price, aprilOrders),
    items: itemsByProduct.get(product.id) ?? []
  }))
}