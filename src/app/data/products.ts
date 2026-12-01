export type Category = 'women' | 'men'

export type Product = {
  id: number
  name: string
  slug: string
  sku: string
  price: number
  image: string
  hoverImage: string
  category: Category
  label: 'NEW ARRIVAL' | 'BESTSELLER' | 'LIMITED'
  sizes: number[]
  description: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Elegance Heel',
    slug: 'elegance-heel',
    sku: 'LEV-W-001',
    price: 289,
    image: '/images/products/vitrin/vitin.webp',
    hoverImage: '/images/products/vitrin/vitin.webp',
    category: 'women',
    label: 'NEW ARRIVAL',
    sizes: [36, 37, 38, 39, 40],
    description: 'Elegant footwear designed with attention to every detail.',
  },
  {
    id: 2,
    name: 'Classic Leather',
    slug: 'classic-leather',
    sku: 'LEV-W-002',
    price: 349,
    image: '/images/products/vitrin/leather.webp',
    hoverImage: '/images/products/vitrin/vitin.webp',
    category: 'women',
    label: 'BESTSELLER',
    sizes: [36, 37, 38, 39],
    description: 'Timeless leather footwear with a refined silhouette.',
  },
  {
    id: 3,
    name: 'Modern Silhouette',
    slug: 'modern-silhouette',
    sku: 'LEV-W-003',
    price: 259,
    image: '/images/products/vitrin/modern.webp',
    hoverImage: '/images/products/vitrin/vitin.webp',
    category: 'women',
    label: 'LIMITED',
    sizes: [37, 38, 39, 40],
    description: 'A contemporary design for a distinctive look.',
  },
  {
    id: 4,
    name: 'Classic Oxford',
    slug: 'classic-oxford',
    sku: 'LEV-M-001',
    price: 329,
    image: '/images/products/vitrin/oxford.webp',
    hoverImage: '/images/products/vitrin/vitin.webp',
    category: 'men',
    label: 'NEW ARRIVAL',
    sizes: [40, 41, 42, 43, 44],
    description: 'Classic Oxford shoes combining elegance and comfort.',
  },
  {
    id: 5,
    name: 'Urban Leather',
    slug: 'urban-leather',
    sku: 'LEV-M-002',
    price: 299,
    image: '/images/products/vitrin/boots.webp',
    hoverImage: '/images/products/vitrin/vitin.webp',
    category: 'men',
    label: 'BESTSELLER',
    sizes: [40, 41, 42, 43],
    description: 'Versatile leather footwear for everyday style.',
  },
  {
    id: 6,
    name: 'Essential Derby',
    slug: 'essential-derby',
    sku: 'LEV-M-003',
    price: 279,
    image: '/images/products/vitrin/green.webp',
    hoverImage: '/images/products/vitrin/vitin.webp',
    category: 'men',
    label: 'LIMITED',
    sizes: [41, 42, 43, 44],
    description: 'A modern interpretation of the classic Derby shoe.',
  },
]
