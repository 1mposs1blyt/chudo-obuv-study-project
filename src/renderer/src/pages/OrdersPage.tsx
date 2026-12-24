import { useEffect, useState } from 'react'
import type { OrderSummary } from '../../../shared/types'
import OrdersTable from '../components/OrdersTable'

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
      <OrdersTable orders={orders} onOpenOrder={onOpenOrder} />
    </main>
  )
}

export default OrdersPage