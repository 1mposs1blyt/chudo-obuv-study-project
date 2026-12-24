import { formatPrice } from '../utils/format'

interface ProductPriceProps {
  price: number
  finalPrice: number
}

function ProductPrice({ price, finalPrice }: ProductPriceProps): React.JSX.Element {
  return (
    <div className="product-price">
      {finalPrice < price && <s>{formatPrice(price)}</s>}
      <strong>{formatPrice(finalPrice)}</strong>
    </div>
  )
}

export default ProductPrice