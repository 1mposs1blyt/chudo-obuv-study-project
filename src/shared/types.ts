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

export interface OrderSummary {
  id: number
  orderDate: string
  clientName: string
  totalQuantity: number
  total: number
}

export interface OrderItem {
  productItemId: number
  title: string
  size: number
  price: number
  quantity: number
  available: number
}

export interface OrderDetails {
  id: number
  orderDate: string
  clientId: number
  clientName: string
  items: OrderItem[]
}

export interface Client {
  id: number
  fullName: string
}

export interface OrderForm {
  orderId: number | null
  clientId: number
  orderDate: string
  items: OrderRequestItem[]
}

export type SaveOrderResult =
  { success: true; orderId: number; total: number } | { success: false; message: string }

export type DeleteOrderResult = { success: true } | { success: false; message: string }

export interface AppApi {
  login: (login: string) => Promise<User | null>
  logout: () => Promise<void>
  getCatalog: () => Promise<CatalogProduct[]>
  createOrder: (items: OrderRequestItem[]) => Promise<SaveOrderResult>
  getOrders: () => Promise<OrderSummary[]>
  getOrder: (orderId: number) => Promise<OrderDetails | null>
  getClients: () => Promise<Client[]>
  saveOrderForm: (form: OrderForm) => Promise<SaveOrderResult>
  deleteOrder: (orderId: number) => Promise<DeleteOrderResult>
}

export type CartItem = OrderItem