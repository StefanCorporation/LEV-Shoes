'use client'

import { useState } from 'react'
import type { Category, Product } from '../data/products'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Link from 'next/link'
import Image from 'next/image'
import { products } from '../data/products'
import styles from './Catalog.module.css'

export default function CatalogPage() {
  const [category, setCategory] = useState<'all' | Category>('all')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [selectedSize, setSelectedSize] = useState<number | null>(null)

  const gridRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.product-card')

      gsap.fromTo(
        cards,
        {
          autoAlpha: 0,
          y: 35,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            once: true,
          },
        },
      )
    }, gridRef)

    return () => ctx.revert()
  }, [category])

  const filteredProducts = products.filter((product) => {
    return category === 'all' || product.category === category
  })
  return (
    <main className={styles.catalog}>
      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          ← BACK TO HOME
        </Link>

        <span className={styles.brand}>LEV SHOES</span>

        <span className={styles.headerNote}>CRAFTED WITH PURPOSE</span>
      </header>

      <section className={styles.intro}>
        <span className={styles.eyebrow}>LEV SHOES — COLLECTION</span>

        <h1>
          Our <em>Collection.</em>
        </h1>

        <p>
          Discover footwear shaped by craftsmanship, timeless design and
          attention to detail.
        </p>

        <span className={styles.productCount}>
          {filteredProducts.length} PRODUCTS
        </span>
      </section>

      <section className={styles.shopLayout}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeading}>
            <span>EXPLORE</span>
            <h2>Categories</h2>
          </div>

          <div className={styles.categoryList}>
            <button
              className={category === 'all' ? styles.active : ''}
              onClick={() => setCategory('all')}
            >
              All Shoes
            </button>

            <button
              className={category === 'women' ? styles.active : ''}
              onClick={() => setCategory('women')}
            >
              Women
            </button>

            <button
              className={category === 'men' ? styles.active : ''}
              onClick={() => setCategory('men')}
            >
              Men
            </button>
          </div>

          <div className={styles.sidebarNote}>
            <span>LEV SHOES</span>
            <p>Crafted with purpose. Designed to last.</p>
          </div>
        </aside>

        <div className={styles.shopContent}>
          <div className={styles.shopToolbar}>
            <span>{filteredProducts.length} PRODUCTS</span>
            <span>CURATED COLLECTION</span>
          </div>

          <section ref={gridRef} className={styles.productGrid}>
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className={`${styles.card} product-card`}
              >
                <div className={styles.imageWrapper}>
                  <span className={styles.label}>{product.label}</span>

                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 33vw"
                    className={styles.productImage}
                  />

                  <button
                    onClick={() => setSelectedProduct(product)}
                    className={styles.quickView}
                  >
                    QUICK VIEW
                    <span>↗</span>
                  </button>
                </div>

                <div className={styles.productInfo}>
                  <div>
                    <h2>{product.name}</h2>
                    <span className={styles.sku}>{product.sku}</span>
                  </div>

                  <span className={styles.price}>₾{product.price}</span>
                </div>
              </article>
            ))}
          </section>
        </div>
      </section>

      {selectedProduct && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className={styles.modal}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className={styles.modalClose}
              onClick={() => {
                setSelectedProduct(null)
                setSelectedSize(null)
              }}
              aria-label="Close product preview"
            >
              ×
            </button>

            <div className={styles.modalImage}>
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                fill
                sizes="(max-width: 700px) 90vw, 45vw"
              />
            </div>

            <div className={styles.modalInfo}>
              <span className={styles.modalEyebrow}>{selectedProduct.sku}</span>

              <h2>{selectedProduct.name}</h2>

              <span className={styles.modalPrice}>
                ₾{selectedProduct.price}
              </span>

              <p>{selectedProduct.description}</p>

              <div className={styles.sizeHeading}>
                <span>AVAILABLE SIZES</span>
              </div>

              <div className={styles.sizeList}>
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    className={selectedSize === size ? styles.selectedSize : ''}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <button className={styles.addToCart}>
                ADD TO BAG
                <span>↗</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
