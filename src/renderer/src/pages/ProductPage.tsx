import { useState } from 'react'
import type { CatalogProduct } from '../../../shared/types'
import ProductImage from '../components/ProductImage'
import ProductPrice from '../components/ProductPrice'
import type { CartItem } from '../../../shared/types'
import { formatSize } from '../utils/format'

interface ProductPageProps {
  product: CatalogProduct
  cart: CartItem[]
  canOrder: boolean
  onAddToCart: (item: CartItem) => void
  onBack: () => void
}

function ProductPage({
  product,
  cart,
  canOrder,
  onAddToCart,
  onBack
}: ProductPageProps): React.JSX.Element {
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  const selectedItem = product.items.find((item) => item.id === selectedItemId)
  const cartItem = cart.find((item) => item.productItemId === selectedItemId)
  const available = selectedItem ? selectedItem.quantity - (cartItem?.quantity ?? 0) : 0
  const isQuantityValid = Number.isInteger(quantity) && quantity >= 1 && quantity <= available

  function selectSize(itemId: number): void {
    setSelectedItemId(itemId)
    setQuantity(1)
    setMessage('')
  }

  function handleAdd(): void {
    if (!selectedItem || !isQuantityValid) {
      return
    }
    onAddToCart({
      productItemId: selectedItem.id,
      title: `${product.manufacturer} | ${product.name}`,
      size: selectedItem.size,
      price: product.finalPrice,
      quantity,
      available: selectedItem.quantity
    })
    setMessage(`Добавлено в корзину: размер ${formatSize(selectedItem.size)}, пар: ${quantity}.`)
    setQuantity(1)
  }

  return (
    <main className="product-page">
      <button type="button" onClick={onBack}>
        ← В каталог
      </button>
      <div className="product-page__content">
        <ProductImage className="product-page__image" image={product.image} name={product.name} />
        <div className="product-page__info">
          <h2>
            {product.manufacturer} | {product.name}
          </h2>
          <p>Категория: {product.category}</p>
          <p>{product.description}</p>
          <p>Состав: {product.composition}</p>
          <ProductPrice price={product.price} finalPrice={product.finalPrice} />

          <fieldset className="sizes">
            <legend>Размер</legend>
            {product.items.map((item) => (
              <label key={item.id} className="sizes__option">
                <input
                  type="radio"
                  name="size"
                  disabled={item.quantity === 0 || !canOrder}
                  checked={item.id === selectedItemId}
                  onChange={() => selectSize(item.id)}
                />
                {formatSize(item.size)} (пар: {item.quantity})
              </label>
            ))}
            {product.items.length === 0 && <p>Нет в наличии.</p>}
          </fieldset>

          {canOrder ? (
            <div className="product-page__order">
              <label>
                Количество
                <input
                  type="number"
                  min={1}
                  max={available}
                  disabled={available === 0}
                  value={Number.isNaN(quantity) ? '' : quantity}
                  onChange={(event) => setQuantity(event.target.valueAsNumber)}
                />
              </label>
              <button
                type="button"
                className="button--accent"
                disabled={!isQuantityValid}
                onClick={handleAdd}
              >
                В корзину
              </button>
            </div>
          ) : (
            <p className="message">Чтобы заказать товар, войдите в систему.</p>
          )}
          {selectedItem && !isQuantityValid && (
            <p className="message message--error" role="alert">
              {available === 0
                ? 'Все доступные пары этого размера уже в корзине.'
                : `Введите целое число от 1 до ${available}.`}
            </p>
          )}
          {message && (
            <p className="message" role="status">
              {message}
            </p>
          )}
        </div>
      </div>
    </main>
  )
}

export default ProductPage