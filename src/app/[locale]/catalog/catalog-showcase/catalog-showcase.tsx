'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Product } from '@/app/data/products'
import styles from './CatalogShowcase.module.css'
import { useTranslations } from 'next-intl'

type CatalogShowcaseProps = {
  products: Product[]
  product: Product
  onSelect: (product: Product) => void
  onOpen?: () => void
}

const DOTS = 5
const SWIPE_MIN = 50

export default function CatalogShowcase({
  products,
  product,
  onSelect,
  onOpen,
}: CatalogShowcaseProps) {
  const t = useTranslations('CatalogPage')
  const [direction, setDirection] = useState<1 | -1>(1)
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const total = products.length
  const index = Math.max(
    products.findIndex((item) => item.id === product.id),
    0,
  )

  const prev = products[(index - 1 + total) % total]
  const next = products[(index + 1) % total]

  const go = (step: 1 | -1) => {
    setDirection(step)
    onSelect(products[(index + step + total) % total])
  }

  const selectDot = (item: Product) => {
    const itemIndex = products.findIndex((p) => p.id === item.id)
    setDirection(itemIndex >= index ? 1 : -1)
    onSelect(item)
  }

  // свайп на телефоне
  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current
    touchStart.current = null
    if (!start || total < 2) return

    const t = e.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y

    // горизонтальный жест, а не вертикальная прокрутка страницы
    if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5) {
      go(dx < 0 ? 1 : -1)
    }
  }

  // окно из 5 точек вокруг активной
  const dotsCount = Math.min(DOTS, total)
  const start = Math.min(
    Math.max(index - Math.floor(dotsCount / 2), 0),
    total - dotsCount,
  )
  const dots = products.slice(start, start + dotsCount)

  return (
    <section
      className={styles.showcase}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className={styles.archLight} aria-hidden="true" />

      {total > 1 && (
        <>
          <div
            className={`${styles.ghost} ${styles.ghostLeft}`}
            aria-hidden="true"
          >
            <Image
              key={prev.id}
              src={prev.images.main}
              alt=""
              fill
              sizes="25vw"
              className={styles.ghostImage}
            />
          </div>
          <div
            className={`${styles.ghost} ${styles.ghostRight}`}
            aria-hidden="true"
          >
            <Image
              key={next.id}
              src={next.images.main}
              alt=""
              fill
              sizes="25vw"
              className={styles.ghostImage}
            />
          </div>

          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowLeft}`}
            onClick={() => go(-1)}
            aria-label={t('previous')}
          >
            <ArrowLeft size={20} strokeWidth={1.2} />
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowRight}`}
            onClick={() => go(1)}
            aria-label={t('next')}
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
          className={`${styles.productImage} ${
            direction === 1 ? styles.enterNext : styles.enterPrev
          }`}
        />
      </div>

      <div className={styles.productDetails}>
        <div className={styles.caption} key={product.id}>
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
            <span>{t('details')}</span>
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
                onClick={() => selectDot(item)}
                aria-label={item.name}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
