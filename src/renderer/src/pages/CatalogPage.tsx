import { useEffect, useState } from 'react'
import type { CatalogProduct } from '../../../shared/types'
import ProductCard from '../components/ProductCard'

function CatalogPage(): React.JSX.Element {
  const [products, setProducts] = useState<CatalogProduct[]>([])
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    document.title = 'Чудо Обувь — каталог товаров'
    window.api
      .getCatalog()
      .then(setProducts)
      .catch(() => {
        setErrorMessage(
          'Не удалось загрузить каталог. Проверьте базу данных и перезапустите приложение.'
        )
      })
  }, [])

  return (
    <>
      <header className="page-header">
        <img className="page-header__logo" src="./logo.png" alt="Логотип «Чудо Обувь»" />
        <h1>Каталог товаров</h1>
      </header>
      <main className="catalog">
        {errorMessage && <p role="alert">{errorMessage}</p>}
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>
    </>
  )
}

export default CatalogPage
