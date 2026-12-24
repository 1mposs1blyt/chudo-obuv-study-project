import { useEffect, useState } from 'react'
import { getToday } from '../../../shared/date'
import type { CatalogProduct, Client, OrderDetails, OrderItem } from '../../../shared/types'
import ItemsTable from '../components/ItemsTable'
import { formatPrice, formatSize } from '../utils/format'

interface OrderFormPageProps {
  order: OrderDetails | null
  products: CatalogProduct[]
  onSaved: (orderId: number) => void
  onCancel: () => void
}

function OrderFormPage({
  order,
  products,
  onSaved,
  onCancel
}: OrderFormPageProps): React.JSX.Element {
  const [clients, setClients] = useState<Client[]>([])
  const [clientId, setClientId] = useState(order?.clientId ?? 0)
  const [orderDate, setOrderDate] = useState(order?.orderDate ?? getToday())
  const [items, setItems] = useState<OrderItem[]>(order?.items ?? [])
  const [productId, setProductId] = useState(0)
  const [productItemId, setProductItemId] = useState(0)
  const [errorMessage, setErrorMessage] = useState('')

  const product = products.find(({ id }) => id === productId)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  useEffect(() => {
    window.api
      .getClients()
      .then(setClients)
      .catch(() => setErrorMessage('Не удалось загрузить список клиентов.'))
  }, [])

  function findOriginalItem(itemId: number): OrderItem | undefined {
    return order?.items.find((item) => item.productItemId === itemId)
  }

  function addItem(): void {
    const productItem = product?.items.find(({ id }) => id === productItemId)
    if (!product || !productItem) {
      setErrorMessage('Выберите товар и размер.')
      return
    }
    if (items.some((item) => item.productItemId === productItemId)) {
      setErrorMessage('Этот товар уже есть в заказе. Измените его количество в таблице.')
      return
    }
    const newItem: OrderItem = findOriginalItem(productItemId) ?? {
      productItemId,
      title: `${product.manufacturer} | ${product.name}`,
      size: productItem.size,
      price: product.finalPrice,
      quantity: 1,
      available: productItem.quantity
    }
    setItems([...items, newItem])
    setProductItemId(0)
    setErrorMessage('')
  }

  function changeQuantity(itemId: number, quantity: number): void {
    setItems(items.map((item) => (item.productItemId === itemId ? { ...item, quantity } : item)))
    setErrorMessage('')
  }

  function removeItem(itemId: number): void {
    setItems(items.filter((item) => item.productItemId !== itemId))
  }

  async function handleSave(): Promise<void> {
    if (clientId === 0) {
      setErrorMessage('Выберите клиента.')
      return
    }
    try {
      const result = await window.api.saveOrderForm({
        orderId: order?.id ?? null,
        clientId,
        orderDate,
        items: items.map(({ productItemId: id, quantity }) => ({ productItemId: id, quantity }))
      })
      if (result.success) {
        onSaved(result.orderId)
      } else {
        setErrorMessage(result.message)
      }
    } catch {
      setErrorMessage('Не удалось сохранить заказ. Попробуйте ещё раз.')
    }
  }

  return (
    <main className="page">
      <div className="order-form__row">
        <label>
          Клиент
          <select value={clientId} onChange={(event) => setClientId(Number(event.target.value))}>
            <option value={0}>Выберите клиента</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.fullName}
              </option>
            ))}
          </select>
        </label>
        <label>
          Дата заказа
          <input
            type="date"
            value={orderDate}
            onChange={(event) => setOrderDate(event.target.value)}
          />
        </label>
      </div>

      <div className="order-form__row">
        <label className="order-form__product">
          Товар
          <select
            value={productId}
            onChange={(event) => {
              setProductId(Number(event.target.value))
              setProductItemId(0)
            }}
          >
            <option value={0}>Выберите товар</option>
            {products.map(({ id, manufacturer, name }) => (
              <option key={id} value={id}>
                {manufacturer} | {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Размер
          <select
            value={productItemId}
            disabled={!product}
            onChange={(event) => setProductItemId(Number(event.target.value))}
          >
            <option value={0}>Размер</option>
            {product?.items.map((item) => (
              <option
                key={item.id}
                value={item.id}
                disabled={item.quantity === 0 && !findOriginalItem(item.id)}
              >
                {formatSize(item.size)} (пар: {item.quantity})
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={addItem}>
          Добавить
        </button>
      </div>

      {items.length === 0 ? (
        <p>В заказе пока нет товаров.</p>
      ) : (
        <ItemsTable items={items} onQuantityChange={changeQuantity} onRemove={removeItem} />
      )}
      {errorMessage && (
        <p className="message message--error" role="alert">
          {errorMessage}
        </p>
      )}
      <div className="page__actions">
        <strong className="page__total">Итого: {formatPrice(total)}</strong>
        <button type="button" className="button--accent" onClick={handleSave}>
          Сохранить
        </button>
        <button type="button" onClick={onCancel}>
          Отмена
        </button>
      </div>
    </main>
  )
}

export default OrderFormPage