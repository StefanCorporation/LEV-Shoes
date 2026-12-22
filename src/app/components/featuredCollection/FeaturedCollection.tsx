'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from '@/i18n/navigation'
import { products } from '@/app/data/products'
import type { Product } from '@/app/data/products'
import styles from './Lookbook.module.css'

gsap.registerPlugin(ScrollTrigger)

// какие модели показываем (по slug), порядок = порядок разворотов
const FEATURED = [
  'elegance-heel',
  'classic-oxford',
  'modern-silhouette',
  'urban-leather',
]

const pad = (n: number) => String(n).padStart(2, '0')

// Разбивает текст на слова, каждое в своей «маске» для выезда снизу
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span key={i} className={styles.mask}>
          <span className={styles.word} data-reveal>
            {word}
          </span>{' '}
        </span>
      ))}
    </>
  )
}

export default function Lookbook() {
  const t = useTranslations('Lookbook')
  const tp = useTranslations('Products')
  const tc = useTranslations('FeaturedCollection')

  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(0)

  const items = FEATURED.map((slug) =>
    products.find((p) => p.slug === slug),
  ).filter((p): p is Product => Boolean(p))

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const mm = gsap.matchMedia()

    // ДЕСКТОП: пин секции и горизонтальный скролл
    mm.add(
      '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      () => {
        track.dataset.pinned = 'true'

        const distance = () => track.scrollWidth - window.innerWidth

        const scroller = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (barRef.current) {
                barRef.current.style.transform = `scaleX(${self.progress})`
              }
              const panels = items.length // + финальный экран
              setCurrent(
                Math.min(items.length - 1, Math.round(self.progress * panels)),
              )
            },
          },
        })

        const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', track)

        panels.forEach((panel, index) => {
          // первый разворот проявляется, когда секция въезжает в экран,
          // остальные, когда разворот подъезжает по горизонтали
          const trigger =
            index === 0
              ? { trigger: section, start: 'top 60%' }
              : {
                  trigger: panel,
                  containerAnimation: scroller,
                  start: 'left 75%',
                }

          gsap.from(panel.querySelectorAll('[data-reveal]'), {
            yPercent: 115,
            duration: 1.1,
            ease: 'power4.out',
            stagger: 0.07,
            scrollTrigger: {
              ...trigger,
              toggleActions: 'play none none reverse',
            },
          })

          gsap.from(panel.querySelectorAll('[data-fade]'), {
            opacity: 0,
            y: 26,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.12,
            delay: 0.25,
            scrollTrigger: {
              ...trigger,
              toggleActions: 'play none none reverse',
            },
          })

          // параллакс: кадр медленнее, цифра быстрее
          const image = panel.querySelector('[data-parallax]')
          if (image) {
            gsap.fromTo(
              image,
              { xPercent: -9 },
              {
                xPercent: 9,
                ease: 'none',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: scroller,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              },
            )
          }

          const numeral = panel.querySelector('[data-numeral]')
          if (numeral) {
            gsap.fromTo(
              numeral,
              { xPercent: 22 },
              {
                xPercent: -22,
                ease: 'none',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: scroller,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              },
            )
          }
        })

        return () => {
          delete track.dataset.pinned
        }
      },
    )

    // ТЕЛЕФОН / «уменьшить анимацию»: обычная лента, тексты проявляются один раз
    mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
      gsap.from(section.querySelectorAll('[data-reveal]'), {
        yPercent: 115,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.05,
        scrollTrigger: { trigger: section, start: 'top 70%', once: true },
      })
    })

    return () => mm.revert()
  }, [items.length])

  return (
    <section ref={sectionRef} className={styles.section} id="lookbook">
      <div className={styles.header} aria-hidden="true">
        <span>{t('eyebrow')}</span>
        <span>{t('issue')}</span>
      </div>

      <div className={styles.spine} aria-hidden="true">
        LEV SHOES — LOOKBOOK 26
      </div>

      <div ref={trackRef} className={styles.track}>
        {items.map((product, index) => {
          const description = tp.has(`${product.slug}.description`)
            ? tp(`${product.slug}.description`)
            : product.description

          return (
            <article key={product.id} className={styles.panel} data-panel>
              <span className={styles.numeral} data-numeral aria-hidden="true">
                {pad(index + 1)}
              </span>

              <div className={styles.copy}>
                <span className={styles.kicker} data-fade>
                  {tc(product.category)} · {product.sku}
                </span>

                <h3 className={styles.title}>
                  <Words text={product.name} />
                </h3>

                <p className={styles.description} data-fade>
                  {description}
                </p>

                <div className={styles.meta} data-fade>
                  <span className={styles.price}>₾{product.price}</span>
                  <Link
                    href={{
                      pathname: '/catalog',
                      query: { product: product.slug },
                    }}
                    className={styles.link}
                  >
                    <span>{t('view')}</span>
                    <ArrowUpRight size={15} strokeWidth={1.4} />
                  </Link>
                </div>
              </div>

              <div className={styles.visual}>
                <div className={styles.imageWrap} data-parallax>
                  <Image
                    src={product.images.main}
                    alt={product.name}
                    fill
                    sizes="(max-width: 900px) 80vw, 48vw"
                    className={styles.image}
                  />
                </div>
                <span className={styles.caption} data-fade>
                  Nº {pad(index + 1)} — {product.sku}
                </span>
              </div>
            </article>
          )
        })}

        <article className={`${styles.panel} ${styles.panelCta}`} data-panel>
          <span className={styles.kicker} data-fade>
            {t('ctaEyebrow')}
          </span>
          <h3 className={`${styles.title} ${styles.titleCta}`}>
            <Words text={t('ctaTitle')} />
          </h3>
          <Link href="/catalog" className={styles.ctaButton} data-fade>
            <span>{t('ctaButton')}</span>
            <ArrowUpRight size={18} strokeWidth={1.3} />
          </Link>
        </article>
      </div>

      <div className={styles.counter} aria-hidden="true">
        <span>
          {pad(current + 1)} / {pad(items.length)}
        </span>
        <div className={styles.progress}>
          <span ref={barRef} className={styles.progressBar} />
        </div>
      </div>
    </section>
  )
}
