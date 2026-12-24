import { useEffect } from 'react'
import type { User } from '../../../shared/types'

interface PageHeaderProps {
  title: string
  user: User | null
  cartQuantity: number
  canManageOrders: boolean
  onOpenCart: () => void
  onOpenOrders: () => void
  onOpenStatistics: () => void
  onLogout: () => void
}

function PageHeader({
  title,
  user,
  cartQuantity,
  canManageOrders,
  onOpenCart,
  onOpenOrders,
  onOpenStatistics,
  onLogout
}: PageHeaderProps): React.JSX.Element {
  useEffect(() => {
    document.title = `Чудо Обувь — ${title.toLowerCase()}`
  }, [title])

  return (
    <header className="page-header">
      <img className="page-header__logo" src="./logo.png" alt="Логотип «Чудо Обувь»" />
      <h1>{title}</h1>
      <div className="page-header__user">
        <span>
          {user ? user.fullName : 'Гость'}
          {user && <small>{user.role}</small>}
        </span>
        {canManageOrders && (
          <>
            <button type="button" onClick={onOpenOrders}>
              Заказы
            </button>
            <button type="button" onClick={onOpenStatistics}>
              Статистика
            </button>
          </>
        )}
        {user && (
          <button type="button" className="button--accent" onClick={onOpenCart}>
            Корзина ({cartQuantity})
          </button>
        )}
        <button type="button" onClick={onLogout}>
          {user ? 'Выйти' : 'Войти'}
        </button>
      </div>
    </header>
  )
}

export default PageHeader