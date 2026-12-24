const PLACEHOLDER_IMAGE = './images/picture.png'

interface ProductImageProps {
  image: string | null
  name: string
  className: string
}

function showPlaceholder(event: React.SyntheticEvent<HTMLImageElement>): void {
  const image = event.currentTarget
  image.onerror = null
  image.src = PLACEHOLDER_IMAGE
}

function ProductImage({ image, name, className }: ProductImageProps): React.JSX.Element {
  return (
    <img
      className={className}
      src={image ? `./images/${image}` : PLACEHOLDER_IMAGE}
      alt={name}
      onError={showPlaceholder}
    />
  )
}

export default ProductImage