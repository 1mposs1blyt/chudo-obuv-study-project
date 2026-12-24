import type { OrderItem } from '../../../shared/types'
import { formatPrice, formatSize } from '../utils/format'

interface ItemsTableProps {
  items: OrderItem[]
  onQuantityChange?: (productItemId: number, quantity: number) => void
  onRemove?: (productItemId: number) => void
}

function ItemsTable({ items, onQuantityChange, onRemove }: ItemsTableProps): React.JSX.Element {
  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>Товар</th>
          <th>Размер</th>
          <th>Цена</th>
          <th>Количество</th>
          <th>Сумма</th>
          {onRemove && <th aria-label="Действия" />}
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.productItemId}>
            <td>{item.title}</td>
            <td>{formatSize(item.size)}</td>
            <td>{formatPrice(item.price)}</td>
            <td>
              {onQuantityChange ? (
                <div className="quantity">
                  <button
                    type="button"
                    aria-label="Уменьшить количество"
                    disabled={item.quantity <= 1}
                    onClick={() => onQuantityChange(item.productItemId, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Увеличить количество"
                    disabled={item.quantity >= item.available}
                    onClick={() => onQuantityChange(item.productItemId, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              ) : (
                item.quantity
              )}
            </td>
            <td>{formatPrice(item.price * item.quantity)}</td>
            {onRemove && (
              <td>
                <button type="button" onClick={() => onRemove(item.productItemId)}>
                  Удалить
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default ItemsTable