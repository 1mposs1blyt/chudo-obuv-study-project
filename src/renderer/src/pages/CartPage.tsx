import { useState } from 'react'
import type { CartItem } from '../../../shared/types'
import { formatPrice, formatSize } from '../utils/format'

interface CartPageProps {
  cart: CartItem[]
  onQuantityChange: (productItemId: number, quantity: number) => void
  onRemove: (productItemId: number) => void
  onOrderCreated: () => void
  onBack: () => void
}

function CartPage({
  cart,
  onQuantityChange,
  onRemove,
  onOrderCreated,
  onBack
}: CartPageProps): React.JSX.Element {
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  async function handleCreateOrder(): Promise<void> {
    setIsSaving(true)
    setErrorMessage('')
    try {
      const result = await window.api.createOrder(
        cart.map(({ productItemId, quantity }) => ({ productItemId, quantity }))
      )
      if (result.success) {
        setSuccessMessage(
          `Заказ № ${result.orderId} оформлен. Сумма: ${formatPrice(result.total)}.`
        )
        onOrderCreated()
      } else {
        setErrorMessage(result.message)
      }
    } catch {
      setErrorMessage('Не удалось оформить заказ. Попробуйте ещё раз.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <main className="cart-page">
      <button type="button" onClick={onBack}>
        ← В каталог
      </button>
      {successMessage && (
        <p className="message" role="status">
          {successMessage}
        </p>
      )}
      {errorMessage && (
        <p className="message message--error" role="alert">
          {errorMessage}
        </p>
      )}
      {cart.length === 0 ? (
        !successMessage && <p>Корзина пуста. Добавьте товары из каталога.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Товар</th>
                <th>Размер</th>
                <th>Цена</th>
                <th>Количество</th>
                <th>Сумма</th>
                <th aria-label="Действия" />
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.productItemId}>
                  <td>{item.title}</td>
                  <td>{formatSize(item.size)}</td>
                  <td>{formatPrice(item.price)}</td>
                  <td>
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
                  </td>
                  <td>{formatPrice(item.price * item.quantity)}</td>
                  <td>
                    <button type="button" onClick={() => onRemove(item.productItemId)}>
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-page__total">
            <strong>Итого: {formatPrice(total)}</strong>
            <button
              type="button"
              className="button--accent"
              disabled={isSaving}
              onClick={handleCreateOrder}
            >
              Оформить заказ
            </button>
          </div>
        </>
      )}
    </main>
  )
}

export default CartPage