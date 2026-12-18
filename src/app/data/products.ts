export type Category = 'women' | 'men'

export type ProductLabel = 'NEW ARRIVAL' | 'BESTSELLER' | 'LIMITED'

export type Product = {
  id: number
  slug: string
  name: string
  sku: string
  price: number

  category: Category
  label: ProductLabel

  images: {
    main: string
    front: string
    side: string
    back?: string
  }

  sizes: number[]
  description: string
}

export const products: Product[] = [
  {
    id: 1,
    slug: 'elegance-heel',
    name: 'Elegance Heel',
    sku: 'LEV-W-001',
    price: 289,
    category: 'women',
    label: 'NEW ARRIVAL',
    images: {
      main: '/images/catalog/products/elegance-heel/main.png',
      front: '/images/catalog/products/elegance-heel/main.png',
      side: '/images/catalog/products/elegance-heel/main.png',
    },
    sizes: [36, 37, 38, 39, 40],
    description: 'Elegant footwear designed with attention to every detail.',
  },
  {
    id: 2,
    slug: 'classic-leather',
    name: 'Classic Leather',
    sku: 'LEV-W-002',
    price: 349,
    category: 'women',
    label: 'BESTSELLER',
    images: {
      main: '/images/catalog/products/classic-leather/main.png',
      front: '/images/catalog/products/classic-leather/main.png',
      side: '/images/catalog/products/classic-leather/main.png',
    },
    sizes: [36, 37, 38, 39],
    description: 'Timeless leather footwear with a refined silhouette.',
  },
  {
    id: 3,
    slug: 'modern-silhouette',
    name: 'Modern Silhouette',
    sku: 'LEV-W-003',
    price: 259,
    category: 'women',
    label: 'LIMITED',
    images: {
      main: '/images/catalog/products/modern-silhouette/main.png',
      front: '/images/catalog/products/modern-silhouette/main.png',
      side: '/images/catalog/products/modern-silhouette/main.png',
    },
    sizes: [37, 38, 39, 40],
    description: 'A contemporary design for a distinctive look.',
  },
  {
    id: 4,
    slug: 'classic-oxford',
    name: 'Classic Oxford',
    sku: 'LEV-M-001',
    price: 329,
    category: 'men',
    label: 'NEW ARRIVAL',
    images: {
      main: '/images/catalog/products/classic-oxford/main.png',
      front: '/images/catalog/products/classic-oxford/main.png',
      side: '/images/catalog/products/classic-oxford/main.png',
    },
    sizes: [40, 41, 42, 43, 44],
    description: 'Classic Oxford shoes combining elegance and comfort.',
  },
  {
    id: 5,
    slug: 'urban-leather',
    name: 'Urban Leather',
    sku: 'LEV-M-002',
    price: 299,
    category: 'men',
    label: 'BESTSELLER',
    images: {
      main: '/images/catalog/products/urban-leather/main.png',
      front: '/images/catalog/products/urban-leather/main.png',
      side: '/images/catalog/products/urban-leather/main.png',
    },
    sizes: [40, 41, 42, 43],
    description: 'Versatile leather footwear for everyday style.',
  },
  {
    id: 6,
    slug: 'essential-derby',
    name: 'Essential Derby',
    sku: 'LEV-M-003',
    price: 279,
    category: 'men',
    label: 'LIMITED',
    images: {
      main: '/images/catalog/products/essential-derby/main.png',
      front: '/images/catalog/products/essential-derby/main.png',
      side: '/images/catalog/products/essential-derby/main.png',
    },
    sizes: [41, 42, 43, 44],
    description: 'A modern interpretation of the classic Derby shoe.',
  },
]
