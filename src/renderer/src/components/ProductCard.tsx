import type { CatalogProduct } from '../../../shared/types'
import ProductImage from './ProductImage'
import ProductPrice from './ProductPrice'

const LOW_STOCK_LIMIT = 3
const MANY_LIMIT = 5

interface ProductCardProps {
  product: CatalogProduct
  onOpen: (productId: number) => void
}

function ProductCard({ product, onOpen }: ProductCardProps): React.JSX.Element {
  const isLowStock = product.totalQuantity <= LOW_STOCK_LIMIT

  return (
    <article className={isLowStock ? 'product-card product-card--low' : 'product-card'}>
      <ProductImage className="product-card__image" image={product.image} name={product.name} />
      <div className="product-card__info">
        <h2 className="product-card__title">
          {product.manufacturer} | {product.name}
        </h2>
        <p>Категория: {product.category}</p>
        <p>Количество: {product.totalQuantity > MANY_LIMIT ? 'много' : 'мало'}</p>
        <p className="product-card__composition">Состав: {product.composition}</p>
      </div>
      <div className="product-card__side">
        <ProductPrice price={product.price} finalPrice={product.finalPrice} />
        <button type="button" onClick={() => onOpen(product.id)}>
          Подробнее
        </button>
      </div>
    </article>
  )
}

export default ProductCard