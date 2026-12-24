import { useEffect, useState } from 'react'
import type { OrderSummary } from '../../../shared/types'
import { formatDate, formatPrice } from '../utils/format'

interface OrdersPageProps {
  onOpenOrder: (orderId: number) => void
  onAddOrder: () => void
  onBack: () => void
}

function OrdersPage({ onOpenOrder, onAddOrder, onBack }: OrdersPageProps): React.JSX.Element {
  const [orders, setOrders] = useState<OrderSummary[]>([])
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    window.api
      .getOrders()
      .then(setOrders)
      .catch(() => setErrorMessage('Не удалось загрузить заказы. Попробуйте ещё раз.'))
  }, [])

  return (
    <main className="page">
      <div className="page__actions">
        <button type="button" onClick={onBack}>
          ← В каталог
        </button>
        <button type="button" className="button--accent" onClick={onAddOrder}>
          Новый заказ
        </button>
      </div>
      {errorMessage && (
        <p className="message message--error" role="alert">
          {errorMessage}
        </p>
      )}
      <p>Всего заказов: {orders.length}</p>
      <table className="data-table">
        <thead>
          <tr>
            <th>№</th>
            <th>Дата заказа</th>
            <th>ФИО клиента</th>
            <th>Пар</th>
            <th>Сумма</th>
            <th aria-label="Действия" />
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
              <td>
                <button type="button" onClick={() => onOpenOrder(order.id)}>
                  Открыть
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

export default OrdersPage