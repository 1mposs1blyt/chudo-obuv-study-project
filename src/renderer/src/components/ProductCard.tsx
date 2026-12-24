import type { CatalogProduct } from '../../../shared/types'

const LOW_STOCK_LIMIT = 3
const MANY_LIMIT = 5
const PLACEHOLDER_IMAGE = './images/picture.png'

interface ProductCardProps {
  product: CatalogProduct
}

function formatPrice(price: number): string {
  return `${price.toLocaleString('ru-RU')} ₽`
}

function showPlaceholder(event: React.SyntheticEvent<HTMLImageElement>): void {
  const image = event.currentTarget
  image.onerror = null
  image.src = PLACEHOLDER_IMAGE
}

function ProductCard({ product }: ProductCardProps): React.JSX.Element {
  const isLowStock = product.totalQuantity <= LOW_STOCK_LIMIT
  const hasDiscount = product.finalPrice < product.price
  const imagePath = product.image ? `./images/${product.image}` : PLACEHOLDER_IMAGE

  return (
    <article className={isLowStock ? 'product-card product-card--low' : 'product-card'}>
      <img
        className="product-card__image"
        src={imagePath}
        alt={product.name}
        onError={showPlaceholder}
      />
      <div className="product-card__info">
        <h2 className="product-card__title">
          {product.manufacturer} | {product.name}
        </h2>
        <p>Категория: {product.category}</p>
        <p>Количество: {product.totalQuantity > MANY_LIMIT ? 'много' : 'мало'}</p>
        <p className="product-card__composition">Состав: {product.composition}</p>
      </div>
      <div className="product-card__price">
        {hasDiscount && <s>{formatPrice(product.price)}</s>}
        <strong>{formatPrice(product.finalPrice)}</strong>
      </div>
    </article>
  )
}

export default ProductCard
