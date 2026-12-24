import { useState } from 'react'
import type { CatalogProduct, User } from '../../shared/types'
import PageHeader from './components/PageHeader'
import CartPage from './pages/CartPage'
import CatalogPage, { type CatalogFilters } from './pages/CatalogPage'
import LoginPage from './pages/LoginPage'
import ProductPage from './pages/ProductPage'
import type { CartItem } from '../../shared/types'

type Page = 'login' | 'catalog' | 'product' | 'cart'

const PAGE_TITLES: Record<Page, string> = {
  login: 'Вход в систему',
  catalog: 'Каталог товаров',
  product: 'Карточка товара',
  cart: 'Корзина'
}

const EMPTY_FILTERS: CatalogFilters = { search: '', category: '', sortOrder: 'none' }

function App(): React.JSX.Element {
  const [page, setPage] = useState<Page>('login')
  const [user, setUser] = useState<User | null>(null)
  const [products, setProducts] = useState<CatalogProduct[]>([])
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null)
  const [filters, setFilters] = useState<CatalogFilters>(EMPTY_FILTERS)
  const [cart, setCart] = useState<CartItem[]>([])
  const [errorMessage, setErrorMessage] = useState('')

  const selectedProduct = products.find((product) => product.id === selectedProductId)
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

  if (page === 'login') {
    return <LoginPage onLogin={enterCatalog} onGuestEnter={() => enterCatalog(null)} />
  }

  return (
    <>
      <PageHeader
        title={PAGE_TITLES[page]}
        user={user}
        cartQuantity={cartQuantity}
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
    </>
  )
}

export default App