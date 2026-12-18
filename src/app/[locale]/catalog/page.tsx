'use client'

import { useState } from 'react'
import { Link } from '@/i18n/navigation'
import { ShoppingBag } from 'lucide-react'
import { products } from '@/app/data/products'
import CatalogShowcase from './catalog-showcase/catalog-showcase'
import CatalogCarousel from './catalog-carousel/catalog-carousel'
import CategoryFilter from './category-filter/category-filter' // <-- 1. новый импорт
import styles from './Catalog.module.css'
import type { Category } from '@/app/data/products'

export default function CatalogPage() {
  const [activeProduct, setActiveProduct] = useState(products[0])

  const [activeCategory, setActiveCategory] = useState<'all' | Category>('all')

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((product) => product.category === activeCategory)

  const handleCategoryChange = (category: 'all' | Category) => {
    setActiveCategory(category)

    const nextProducts =
      category === 'all'
        ? products
        : products.filter((product) => product.category === category)

    setActiveProduct(nextProducts[0])
  }

  return (
    <main className={styles.catalog}>
      <div className={styles.background} />

      <div className={styles.content}>
        <header className={styles.header}>
          <div className={`${styles.side} ${styles.sideLeft}`}>
            <div className={styles.languages}>
              <span className={styles.langActive}>EN</span>
              <span>KA</span>
              <span>RU</span>
              <span>HY</span>
            </div>
            <i className={styles.ornament} aria-hidden="true" />
          </div>

          <Link href="/" className={styles.logo}>
            <span>LEV</span>
            <small>SHOES</small>
          </Link>

          <div className={`${styles.side} ${styles.sideRight}`}>
            <i
              className={`${styles.ornament} ${styles.ornamentRight}`}
              aria-hidden="true"
            />
            <nav className={styles.navigation}>
              <Link href="/">HOME</Link>
              <Link href="/catalog">COLLECTION</Link>
              <Link href="/#brand-story">OUR STORY</Link>
              <Link href="/#contact">CONTACT</Link>

              <Link
                href="/cart"
                className={styles.bagIcon}
                aria-label="Shopping bag"
              >
                <ShoppingBag size={19} strokeWidth={1.3} />
              </Link>
            </nav>
          </div>
        </header>

        <section className={styles.showcase}>
          <div className={styles.showcaseHeading}>
            <span className={styles.eyebrow}>
              THE ART OF ITALIAN CRAFTSMANSHIP
            </span>
            <h1>THE COLLECTION</h1>
            <p>Elegance in every step</p>
          </div>

          <CatalogShowcase
            products={filteredProducts}
            product={activeProduct}
            onSelect={setActiveProduct}
          />

          {/* 2. старый <div className={styles.categoryFilter}> с тремя кнопками заменён одной строкой */}
          <CategoryFilter
            value={activeCategory}
            onChange={handleCategoryChange}
          />

          <CatalogCarousel
            products={filteredProducts}
            activeProduct={activeProduct}
            onSelect={setActiveProduct}
          />

          <div className={styles.scrollHint}>
            <span>SCROLL TO DISCOVER</span>
            <div className={styles.scrollLine}>
              <div className={styles.scrollLineInner} />
            </div>
            <span className={styles.scrollArrow}>↓</span>
          </div>
        </section>
      </div>
    </main>
  )
}
