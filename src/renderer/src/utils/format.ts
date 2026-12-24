export function formatPrice(price: number): string {
  return `${price.toLocaleString('ru-RU')}\u00a0₽`
}

export function formatSize(size: number): string {
  return size.toLocaleString('ru-RU')
}

export function formatDate(date: string): string {
  return date.split('-').reverse().join('.')
}