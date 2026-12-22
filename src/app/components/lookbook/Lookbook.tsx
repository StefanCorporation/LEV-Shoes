'use client'

import { useLayoutEffect, useRef, useState } from 'react'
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

const FEATURED = [
  'elegance-heel',
  'classic-oxford',
  'modern-silhouette',
  'urban-leather',
]

const pad = (n: number) => String(n).padStart(2, '0')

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
  const backgroundRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)

  const [current, setCurrent] = useState(0)

  const items = FEATURED.map((slug) =>
    products.find((p) => p.slug === slug),
  ).filter((p): p is Product => Boolean(p))

  useLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const background = backgroundRef.current

    if (!section || !track || !background || items.length === 0) return

    const mm = gsap.matchMedia()

    mm.add(
      '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      () => {
        track.dataset.pinned = 'true'

        const distance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth)

        const scrollLength = () => Math.min(distance(), window.innerHeight * 3)

        const scroller = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${scrollLength()}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            invalidateOnRefresh: true,

            onUpdate: (self) => {
              if (barRef.current) {
                barRef.current.style.transform = `scaleX(${self.progress})`
              }

              setCurrent(
                Math.min(
                  items.length - 1,
                  Math.round(self.progress * items.length),
                ),
              )
            },
          },
        })

        scroller
          .to(
            track,
            {
              x: () => -distance(),
              ease: 'none',
            },
            0,
          )
          .to(
            background,
            {
              x: 500,
              ease: 'none',
            },
            0,
          )
        const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', track)

        panels.forEach((panel, index) => {
          const trigger =
            index === 0
              ? {
                  trigger: section,
                  start: 'top 60%',
                }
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

    mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
      gsap.from(section.querySelectorAll('[data-reveal]'), {
        yPercent: 115,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.05,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          once: true,
        },
      })
    })

    ScrollTrigger.refresh()

    return () => mm.revert()
  }, [items.length])

  return (
    <section ref={sectionRef} className={styles.section} id="lookbook">
      <div
        ref={backgroundRef}
        className={styles.background}
        aria-hidden="true"
      />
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

              <div
                className={styles.visual}
                style={{
                  backgroundImage: `url('/images/lookbook/card-backgrounds/card${index + 1}.jpeg')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }}
              >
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
