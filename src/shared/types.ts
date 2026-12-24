export interface CatalogProduct {
  id: number
  category: string
  name: string
  manufacturer: string
  composition: string
  image: string | null
  price: number
  finalPrice: number
  totalQuantity: number
}

export interface AppApi {
  getCatalog: () => Promise<CatalogProduct[]>
}
