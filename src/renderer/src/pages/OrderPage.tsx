import { useEffect, useState } from 'react'
import type { OrderDetails } from '../../../shared/types'
import ItemsTable from '../components/ItemsTable'
import { formatDate, formatPrice } from '../utils/format'

interface OrderPageProps {
  orderId: number
  canEdit: boolean
  onEdit: (order: OrderDetails) => void
  onDeleted: () => void
  onBack: () => void
}

function OrderPage({
  orderId,
  canEdit,
  onEdit,
  onDeleted,
  onBack
}: OrderPageProps): React.JSX.Element {
  const [order, setOrder] = useState<OrderDetails | null>(null)
  const [isConfirming, setIsConfirming] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    window.api
      .getOrder(orderId)
      .then((loadedOrder) => {
        setOrder(loadedOrder)
        if (!loadedOrder) {
          setErrorMessage('Заказ не найден. Возможно, его уже удалили.')
        }
      })
      .catch(() => setErrorMessage('Не удалось загрузить заказ. Попробуйте ещё раз.'))
  }, [orderId])

  async function handleDelete(): Promise<void> {
    try {
      const result = await window.api.deleteOrder(orderId)
      if (result.success) {
        onDeleted()
      } else {
        setErrorMessage(result.message)
      }
    } catch {
      setErrorMessage('Не удалось удалить заказ. Попробуйте ещё раз.')
    }
  }

  return (
    <main className="page">
      <button type="button" onClick={onBack}>
        ← К заказам
      </button>
      {errorMessage && (
        <p className="message message--error" role="alert">
          {errorMessage}
        </p>
      )}
      {order && (
        <>
          <h2>
            Заказ № {order.id} от {formatDate(order.orderDate)}
          </h2>
          <p>Клиент: {order.clientName}</p>
          <ItemsTable items={order.items} />
          <strong className="page__total">
            Итого:{' '}
            {formatPrice(order.items.reduce((sum, item) => sum + item.price * item.quantity, 0))}
          </strong>
          {isConfirming ? (
            <div className="page__actions message message--error">
              <span>Удалить заказ № {order.id}? Товары вернутся на склад.</span>
              <button type="button" onClick={handleDelete}>
                Да, удалить
              </button>
              <button type="button" onClick={() => setIsConfirming(false)}>
                Отмена
              </button>
            </div>
          ) : (
            <div className="page__actions">
              {canEdit && (
                <button type="button" className="button--accent" onClick={() => onEdit(order)}>
                  Редактировать
                </button>
              )}
              <button type="button" onClick={() => setIsConfirming(true)}>
                Удалить заказ
              </button>
            </div>
          )}
        </>
      )}
    </main>
  )
}

export default OrderPage