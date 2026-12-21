'use client'

import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Product } from '@/app/data/products'
import styles from './CatalogShowcase.module.css'

type CatalogShowcaseProps = {
  products: Product[]
  product: Product
  onSelect: (product: Product) => void
  onOpen?: () => void
}

const DOTS = 5

export default function CatalogShowcase({
  products,
  product,
  onSelect,
  onOpen,
}: CatalogShowcaseProps) {
  const total = products.length
  const index = Math.max(
    products.findIndex((item) => item.id === product.id),
    0,
  )

  const prev = products[(index - 1 + total) % total]
  const next = products[(index + 1) % total]

  const go = (step: number) =>
    onSelect(products[(index + step + total) % total])

  // окно из 5 точек вокруг активной
  const dotsCount = Math.min(DOTS, total)
  const start = Math.min(
    Math.max(index - Math.floor(dotsCount / 2), 0),
    total - dotsCount,
  )
  const dots = products.slice(start, start + dotsCount)

  return (
    <section className={styles.showcase}>
      <div className={styles.archLight} aria-hidden="true" />

      {total > 1 && (
        <>
          <div
            className={`${styles.ghost} ${styles.ghostLeft}`}
            aria-hidden="true"
          >
            <Image src={prev.images.main} alt="" fill sizes="25vw" />
          </div>
          <div
            className={`${styles.ghost} ${styles.ghostRight}`}
            aria-hidden="true"
          >
            <Image src={next.images.main} alt="" fill sizes="25vw" />
          </div>

          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowLeft}`}
            onClick={() => go(-1)}
            aria-label="Previous product"
          >
            <ArrowLeft size={20} strokeWidth={1.2} />
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowRight}`}
            onClick={() => go(1)}
            aria-label="Next product"
          >
            <ArrowRight size={20} strokeWidth={1.2} />
          </button>
        </>
      )}

      <div
        className={styles.productVisual}
        onClick={onOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen?.()}
        aria-label="View details"
      >
        <Image
          key={product.id}
          src={product.images.main}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 768px) 90vw, 55vw"
          className={styles.productImage}
        />
      </div>

      <div className={styles.productDetails}>
        <div className={styles.caption}>
          <h2>{product.name}</h2>
          <span className={styles.separator} aria-hidden="true" />
          <span className={styles.productSku}>{product.sku}</span>
          <span className={styles.productPrice}>₾{product.price}</span>

          <span className={styles.lineBreak} aria-hidden="true" />

          <button
            type="button"
            className={styles.detailsButton}
            onClick={onOpen}
          >
            <span>DETAILS</span>
            <ArrowUpRight size={14} strokeWidth={1.4} />
          </button>
        </div>

        {total > 1 && (
          <div className={styles.dots}>
            {dots.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.dot} ${
                  item.id === product.id ? styles.dotActive : ''
                }`}
                onClick={() => onSelect(item)}
                aria-label={item.name}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
