import type { CatalogProduct } from '../../../shared/types'
import ProductCard from '../components/ProductCard'

export type SortOrder = 'none' | 'ascending' | 'descending'

export interface CatalogFilters {
  search: string
  category: string
  sortOrder: SortOrder
}

interface CatalogPageProps {
  products: CatalogProduct[]
  filters: CatalogFilters
  canFilter: boolean
  onFiltersChange: (filters: CatalogFilters) => void
  onOpenProduct: (productId: number) => void
}

function getCategories(products: CatalogProduct[]): string[] {
  const categories = new Set<string>()
  for (const { category } of products) {
    const [parentCategory] = category.split(' / ')
    categories.add(parentCategory)
    categories.add(category)
  }
  return [...categories].sort((first, second) => first.localeCompare(second, 'ru'))
}

function filterProducts(products: CatalogProduct[], filters: CatalogFilters): CatalogProduct[] {
  const search = filters.search.trim().toLowerCase()
  const filtered = products.filter((product) => {
    const text = [product.name, product.manufacturer, product.description, product.composition]
      .join(' ')
      .toLowerCase()
    const isCategoryMatched =
      filters.category === '' ||
      product.category === filters.category ||
      product.category.startsWith(`${filters.category} / `)
    return isCategoryMatched && text.includes(search)
  })

  if (filters.sortOrder === 'ascending') {
    filtered.sort((first, second) => first.finalPrice - second.finalPrice)
  }
  if (filters.sortOrder === 'descending') {
    filtered.sort((first, second) => second.finalPrice - first.finalPrice)
  }
  return filtered
}

function CatalogPage({
  products,
  filters,
  canFilter,
  onFiltersChange,
  onOpenProduct
}: CatalogPageProps): React.JSX.Element {
  const visibleProducts = canFilter ? filterProducts(products, filters) : products

  return (
    <main className="catalog">
      {canFilter && (
        <div className="catalog__filters">
          <label>
            Поиск
            <input
              type="search"
              placeholder="Название, производство, описание, состав"
              value={filters.search}
              onChange={(event) => onFiltersChange({ ...filters, search: event.target.value })}
            />
          </label>
          <label>
            Категория
            <select
              value={filters.category}
              onChange={(event) => onFiltersChange({ ...filters, category: event.target.value })}
            >
              <option value="">Все категории</option>
              {getCategories(products).map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label>
            Сортировка
            <select
              value={filters.sortOrder}
              onChange={(event) =>
                onFiltersChange({ ...filters, sortOrder: event.target.value as SortOrder })
              }
            >
              <option value="none">Без сортировки</option>
              <option value="ascending">Сначала дешевле</option>
              <option value="descending">Сначала дороже</option>
            </select>
          </label>
        </div>
      )}
      <p>
        Показано товаров: {visibleProducts.length} из {products.length}
      </p>
      {products.length > 0 && visibleProducts.length === 0 && (
        <p className="message">Ничего не найдено. Измените поиск или категорию.</p>
      )}
      {visibleProducts.map((product) => (
        <ProductCard key={product.id} product={product} onOpen={onOpenProduct} />
      ))}
    </main>
  )
}

export default CatalogPage