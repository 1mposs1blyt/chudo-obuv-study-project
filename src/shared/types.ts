export type UserRole = 'Администратор' | 'Менеджер' | 'Авторизованный пользователь'

export interface User {
  id: number
  login: string
  fullName: string
  role: UserRole
}

export interface ProductItem {
  id: number
  size: number
  quantity: number
}

export interface CatalogProduct {
  id: number
  category: string
  name: string
  manufacturer: string
  description: string
  composition: string
  image: string | null
  price: number
  finalPrice: number
  totalQuantity: number
  items: ProductItem[]
}

export interface OrderRequestItem {
  productItemId: number
  quantity: number
}

export type CreateOrderResult =
  { success: true; orderId: number; total: number } | { success: false; message: string }

export interface AppApi {
  login: (login: string) => Promise<User | null>
  logout: () => Promise<void>
  getCatalog: () => Promise<CatalogProduct[]>
  createOrder: (items: OrderRequestItem[]) => Promise<CreateOrderResult>
}

export interface CartItem {
  productItemId: number
  title: string
  size: number
  price: number
  quantity: number
  available: number
}