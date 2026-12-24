export function formatPrice(price: number): string {
  return `${price.toLocaleString('ru-RU')}\u00a0₽`
}

export function formatSize(size: number): string {
  return size.toLocaleString('ru-RU')
}