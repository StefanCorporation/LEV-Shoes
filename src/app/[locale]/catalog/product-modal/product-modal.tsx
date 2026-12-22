'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { ShoppingBag, X } from 'lucide-react'
import type { Product as BaseProduct } from '@/app/data/products'
import styles from './product-modal.module.css'

// твой тип + необязательные поля для панели
type Product = BaseProduct & {
  description?: string
  sizes?: number[]
  specs?: { label: string; value: string }[]
}

type Props = {
  product: Product
  open: boolean
  onClose: () => void
}

const DEFAULT_SIZES = [36, 37, 38, 39, 40]

export default function ProductModal({ product, open, onClose }: Props) {
  // Внутренний компонент пересоздаётся при смене туфли (key),
  // поэтому выбранный размер и зум сбрасываются сами, без useEffect
  return (
    <ProductModalContent
      key={product.id}
      product={product}
      open={open}
      onClose={onClose}
    />
  )
}

function ProductModalContent({ product, open, onClose }: Props) {
  const t = useTranslations('ProductModal')
  const tp = useTranslations('Products')

  const [size, setSize] = useState<number | null>(null)
  const [zoomed, setZoomed] = useState(false)

  // перевод описания по slug, а если его нет в messages, берём текст из products.ts
  const description = tp.has(`${product.slug}.description`)
    ? tp(`${product.slug}.description`)
    : product.description

  // сброс при закрытии делаем в обработчике, а не в эффекте
  const handleClose = () => {
    setSize(null)
    setZoomed(false)
    onClose()
  }

  // Esc + блокировка скролла страницы (тут setState нет, только подписки)
  useEffect(() => {
    if (!open) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSize(null)
        setZoomed(false)
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)

    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const sizes = product.sizes ?? DEFAULT_SIZES

  return (
    <div
      className={`${styles.root} ${open ? styles.open : ''}`}
      aria-hidden={!open}
    >
      <div className={styles.overlay} onClick={handleClose} />

      <aside
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        data-lenis-prevent
      >
        <button
          type="button"
          className={styles.close}
          onClick={handleClose}
          aria-label={t('close')}
        >
          <X size={18} strokeWidth={1.4} />
        </button>

        <div
          className={`${styles.photo} ${zoomed ? styles.zoomed : ''}`}
          onClick={() => setZoomed((z) => !z)}
        >
          <Image
            src={product.images.main}
            alt={product.name}
            fill
            sizes="(max-width: 700px) 100vw, 420px"
            className={styles.photoImg}
          />
        </div>

        <div className={styles.info}>
          <div className={styles.titleRow}>
            <h3>{product.name}</h3>
            <span className={styles.price}>₾{product.price}</span>
          </div>
          <span className={styles.sku}>{product.sku}</span>

          {description && <p className={styles.description}>{description}</p>}

          {product.specs && product.specs.length > 0 && (
            <dl className={styles.specs}>
              {product.specs.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className={styles.sizesLabel}>{t('availableSizes')}</p>
          <div className={styles.sizes}>
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                className={`${styles.size} ${size === s ? styles.sizeActive : ''}`}
                onClick={() => setSize(s)}
                aria-pressed={size === s}
              >
                {s}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={styles.addToBag}
            disabled={size === null}
            onClick={() => {
              // TODO: добавить в корзину (product.id, size)
              handleClose()
            }}
          >
            <ShoppingBag size={17} strokeWidth={1.4} />
            {size === null ? t('selectSize') : t('addToBag')}
          </button>
        </div>
      </aside>
    </div>
  )
}
