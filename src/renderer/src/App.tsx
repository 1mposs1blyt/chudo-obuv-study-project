import { useState } from 'react'
import type { CartItem, CatalogProduct, OrderDetails, User } from '../../shared/types'
import PageHeader from './components/PageHeader'
import CartPage from './pages/CartPage'
import CatalogPage, { type CatalogFilters } from './pages/CatalogPage'
import LoginPage from './pages/LoginPage'
import OrderFormPage from './pages/OrderFormPage'
import OrderPage from './pages/OrderPage'
import OrdersPage from './pages/OrdersPage'
import ProductPage from './pages/ProductPage'
import StatisticsPage from './pages/StatisticsPage'

type Page =
  'login' | 'catalog' | 'product' | 'cart' | 'orders' | 'order' | 'orderForm' | 'statistics'

const PAGE_TITLES: Record<Page, string> = {
  login: 'Вход в систему',
  catalog: 'Каталог товаров',
  product: 'Карточка товара',
  cart: 'Корзина',
  orders: 'Заказы',
  order: 'Состав заказа',
  orderForm: 'Оформление заказа',
  statistics: 'Статистика заказов'
}

const EMPTY_FILTERS: CatalogFilters = { search: '', category: '', sortOrder: 'none' }

function App(): React.JSX.Element {
  const [page, setPage] = useState<Page>('login')
  const [user, setUser] = useState<User | null>(null)
  const [products, setProducts] = useState<CatalogProduct[]>([])
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null)
  const [filters, setFilters] = useState<CatalogFilters>(EMPTY_FILTERS)
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null)
  const [editedOrder, setEditedOrder] = useState<OrderDetails | null>(null)
  const [errorMessage, setErrorMessage] = useState('')

  const selectedProduct = products.find((product) => product.id === selectedProductId)
  const canManageOrders = user !== null && user.role !== 'Авторизованный пользователь'
  const cartQuantity = cart.reduce((sum, item) => sum + item.quantity, 0)

  async function loadCatalog(): Promise<void> {
    try {
      setProducts(await window.api.getCatalog())
      setErrorMessage('')
    } catch {
      setErrorMessage('Не удалось загрузить каталог. Проверьте базу данных.')
    }
  }

  function openPage(nextPage: Page): void {
    setPage(nextPage)
    window.scrollTo(0, 0)
  }

  function enterCatalog(nextUser: User | null): void {
    setUser(nextUser)
    loadCatalog()
    openPage('catalog')
  }

  async function handleLogout(): Promise<void> {
    await window.api.logout()
    setUser(null)
    setCart([])
    setFilters(EMPTY_FILTERS)
    openPage('login')
  }

  function addToCart(newItem: CartItem): void {
    setCart((items) => {
      const isInCart = items.some((item) => item.productItemId === newItem.productItemId)
      if (!isInCart) {
        return [...items, newItem]
      }
      return items.map((item) =>
        item.productItemId === newItem.productItemId
          ? { ...item, quantity: item.quantity + newItem.quantity }
          : item
      )
    })
  }

  function changeQuantity(productItemId: number, quantity: number): void {
    setCart((items) =>
      items.map((item) => (item.productItemId === productItemId ? { ...item, quantity } : item))
    )
  }

  function removeFromCart(productItemId: number): void {
    setCart((items) => items.filter((item) => item.productItemId !== productItemId))
  }

  function handleOrderCreated(): void {
    setCart([])
    loadCatalog()
  }

  function openOrder(orderId: number): void {
    setSelectedOrderId(orderId)
    openPage('order')
  }

  function openOrderForm(order: OrderDetails | null): void {
    setEditedOrder(order)
    openPage('orderForm')
  }

  if (page === 'login') {
    return <LoginPage onLogin={enterCatalog} onGuestEnter={() => enterCatalog(null)} />
  }

  return (
    <>
      <PageHeader
        title={PAGE_TITLES[page]}
        user={user}
        cartQuantity={cartQuantity}
        canManageOrders={canManageOrders}
        onOpenOrders={() => openPage('orders')}
        onOpenStatistics={() => openPage('statistics')}
        onOpenCart={() => openPage('cart')}
        onLogout={handleLogout}
      />
      {errorMessage && (
        <p className="message message--error" role="alert">
          {errorMessage}
        </p>
      )}
      {page === 'catalog' && (
        <CatalogPage
          products={products}
          filters={filters}
          canFilter={user !== null}
          onFiltersChange={setFilters}
          onOpenProduct={(productId) => {
            setSelectedProductId(productId)
            openPage('product')
          }}
        />
      )}
      {page === 'product' && selectedProduct && (
        <ProductPage
          product={selectedProduct}
          cart={cart}
          canOrder={user !== null}
          onAddToCart={addToCart}
          onBack={() => openPage('catalog')}
        />
      )}
      {page === 'cart' && (
        <CartPage
          cart={cart}
          onQuantityChange={changeQuantity}
          onRemove={removeFromCart}
          onOrderCreated={handleOrderCreated}
          onBack={() => openPage('catalog')}
        />
      )}
      {page === 'orders' && (
        <OrdersPage
          onOpenOrder={openOrder}
          onAddOrder={() => openOrderForm(null)}
          onBack={() => openPage('catalog')}
        />
      )}
      {page === 'statistics' && <StatisticsPage onBack={() => openPage('catalog')} />}

      {page === 'order' && selectedOrderId !== null && (
        <OrderPage
          orderId={selectedOrderId}
          canEdit={user?.role === 'Администратор'}
          onEdit={openOrderForm}
          onDeleted={() => {
            loadCatalog()
            openPage('orders')
          }}
          onBack={() => openPage('orders')}
        />
      )}
      {page === 'orderForm' && (
        <OrderFormPage
          order={editedOrder}
          products={products}
          onSaved={(orderId) => {
            loadCatalog()
            openOrder(orderId)
          }}
          onCancel={() => (editedOrder ? openOrder(editedOrder.id) : openPage('orders'))}
        />
      )}
    </>
  )
}

export default App