'use client'

import { useState, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from './FeaturedCollection.module.css'
import ProductCard from '../products/ProductCard'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

import { products, type Category } from '../../data/products'

export default function FeaturedCollection() {
  const t = useTranslations('FeaturedCollection')

  const [category, setCategory] = useState<Category>('women')

  const sectionRef = useRef<HTMLElement>(null)

  const filteredProducts = products.filter(
    (product) => product.category === category,
  )

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll('article')

      gsap.fromTo(
        cards,
        {
          y: 35,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
        },
      )
    }, section)

    return () => ctx.revert()
  }, [category])

  return (
    <section
      className={styles.featuredCollection}
      id="featured"
      ref={sectionRef}
    >
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>{t('eyebrow')}</span>

          <h2>{t('title')}</h2>
        </div>

        <Link href="/catalog" className={styles.viewAll}>
          {t('viewAll')}
          <span>↗</span>
        </Link>
      </div>

      <div className={styles.categories}>
        <button
          className={category === 'women' ? styles.active : ''}
          onClick={() => setCategory('women')}
        >
          {t('women')}
        </button>

        <button
          className={category === 'men' ? styles.active : ''}
          onClick={() => setCategory('men')}
        >
          {t('men')}
        </button>
      </div>

      <div className={styles.products}>
        {filteredProducts.length > 0 && (
          <>
            <ProductCard {...filteredProducts[0]} featured />

            <div className={styles.secondaryProducts}>
              {filteredProducts.slice(1).map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
