'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCoverflow } from 'swiper/modules'
import Image from 'next/image'
import type { Swiper as SwiperType } from 'swiper'
import type { Product } from '@/app/data/products'
import { useEffect, useRef } from 'react'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import styles from './CatalogCarousel.module.css'

type CatalogCarouselProps = {
  products: Product[]
  activeProduct: Product
  onSelect: (product: Product) => void
}

export default function CatalogCarousel({
  products,
  activeProduct,
  onSelect,
}: CatalogCarouselProps) {
  const handleSlideChange = (swiper: SwiperType) => {
    onSelect(products[swiper.realIndex])
  }

  const swiperRef = useRef<SwiperType | null>(null)

  useEffect(() => {
    const swiper = swiperRef.current
    if (!swiper) return

    const index = products.findIndex(
      (product) => product.id === activeProduct.id,
    )
    if (index >= 0 && swiper.realIndex !== index) {
      swiper.slideToLoop(index)
    }
  }, [activeProduct, products])

  return (
    <section className={styles.carouselSection}>
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper
        }}
        modules={[EffectCoverflow]}
        effect="coverflow"
        centeredSlides
        slidesPerView={3}
        loop
        speed={700}
        grabCursor
        watchSlidesProgress
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 180,
          modifier: 1.5,
          slideShadows: false,
        }}
        breakpoints={{
          320: {
            slidesPerView: 1.8,
            coverflowEffect: {
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: false,
            },
          },
          600: {
            slidesPerView: 3,
          },
        }}
        initialSlide={Math.max(
          products.findIndex((product) => product.id === activeProduct.id),
          0,
        )}
        onSlideChange={handleSlideChange}
        className={styles.swiper}
      >
        {products.map((product, index) => (
          <SwiperSlide key={product.id} className={styles.slide}>
            <button
              type="button"
              className={`${styles.productCard} ${
                product.id === activeProduct.id ? styles.active : ''
              }`}
              style={{
                backgroundImage: `url('/images/catalog/card-backgrounds/card${index + 1}.jpeg')`,
              }}
              onClick={() => onSelect(product)}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={product.images.main}
                  alt={product.name}
                  fill
                  sizes="(max-width: 600px) 45vw, 25vw"
                />
              </div>

              <span className={styles.productName}>{product.name}</span>
              <span className={styles.productPrice}>₾{product.price}</span>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
