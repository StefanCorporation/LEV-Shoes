'use client'

import type { Category } from '@/app/data/products'
import styles from './category-filter.module.css'

type FilterValue = 'all' | Category

interface CategoryFilterProps {
  value: FilterValue
  onChange: (value: FilterValue) => void
}

const items: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'ALL' },
  { value: 'women', label: 'WOMEN' },
  { value: 'men', label: 'MEN' },
]

function Cap({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={`${styles.cap} ${flip ? styles.capFlip : ''}`}
      viewBox="0 0 26 48"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M26 1H15L2 24l13 23h11"
        fill="rgba(25,10,7,0.85)"
        stroke="#c69b60"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M15 5L6 24l9 19"
        fill="none"
        stroke="#c69b60"
        strokeOpacity="0.55"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

function Divider() {
  return (
    <svg className={styles.divider} viewBox="0 0 14 32" aria-hidden="true">
      <path
        d="M1 2l6 14-6 14M13 2l-6 14 6 14"
        fill="none"
        stroke="#c69b60"
        strokeOpacity="0.7"
        strokeWidth="1"
      />
    </svg>
  )
}

export default function CategoryFilter({
  value,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className={styles.wrapper}>
      <span
        className={`${styles.line} ${styles.lineLeft}`}
        aria-hidden="true"
      />

      <div className={styles.filter} role="tablist" aria-label="Category">
        <Cap />

        <div className={styles.track}>
          {items.map((item, index) => {
            const isActive = value === item.value
            const prevActive = items[index - 1]?.value === value

            return (
              <div key={item.value} className={styles.cell}>
                {index > 0 && !isActive && !prevActive && <Divider />}

                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.button} ${
                    isActive ? styles.active : ''
                  }`}
                  onClick={() => onChange(item.value)}
                >
                  <span>{item.label}</span>
                </button>
              </div>
            )
          })}
        </div>

        <Cap flip />
      </div>

      <span
        className={`${styles.line} ${styles.lineRight}`}
        aria-hidden="true"
      />
    </div>
  )
}
