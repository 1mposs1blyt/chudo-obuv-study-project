import { useEffect, useState } from 'react'
import type { OrderSummary } from '../../../shared/types'
import OrdersTable from '../components/OrdersTable'
import { formatPrice } from '../utils/format'

interface StatisticsPageProps {
  onBack: () => void
}

function StatisticsPage({ onBack }: StatisticsPageProps): React.JSX.Element {
  const [orders, setOrders] = useState<OrderSummary[]>([])
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    window.api
      .getOrders()
      .then(setOrders)
      .catch(() => setErrorMessage('Не удалось загрузить статистику. Попробуйте ещё раз.'))
  }, [])

  const revenue = orders.reduce((sum, order) => sum + order.total, 0)
  // Без заказов средний чек равен нулю, иначе получилось бы деление на ноль
  const averageTotal = orders.length === 0 ? 0 : Math.round(revenue / orders.length)

  return (
    <main className="page">
      <button type="button" onClick={onBack}>
        ← В каталог
      </button>
      {errorMessage && (
        <p className="message message--error" role="alert">
          {errorMessage}
        </p>
      )}
      <dl className="statistics">
        <div>
          <dt>Количество заказов</dt>
          <dd>{orders.length}</dd>
        </div>
        <div>
          <dt>Общая выручка</dt>
          <dd>{formatPrice(revenue)}</dd>
        </div>
        <div>
          <dt>Средняя стоимость заказа</dt>
          <dd>{formatPrice(averageTotal)}</dd>
        </div>
      </dl>
      <OrdersTable orders={orders} />
    </main>
  )
}

export default StatisticsPage