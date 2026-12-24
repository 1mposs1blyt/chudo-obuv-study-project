import type { OrderSummary } from '../../../shared/types'
import { formatDate, formatPrice } from '../utils/format'

interface OrdersTableProps {
  orders: OrderSummary[]
  onOpenOrder?: (orderId: number) => void
}

function OrdersTable({ orders, onOpenOrder }: OrdersTableProps): React.JSX.Element {
  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>№</th>
          <th>Дата заказа</th>
          <th>ФИО клиента</th>
          <th>Пар</th>
          <th>Сумма</th>
          {onOpenOrder && <th aria-label="Действия" />}
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td>{order.id}</td>
            <td>{formatDate(order.orderDate)}</td>
            <td>{order.clientName}</td>
            <td>{order.totalQuantity}</td>
            <td>{formatPrice(order.total)}</td>
            {onOpenOrder && (
              <td>
                <button type="button" onClick={() => onOpenOrder(order.id)}>
                  Открыть
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default OrdersTable