'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import styles from './Collection.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function Collection() {
  const t = useTranslations('Collection')
  const collectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const section = collectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add(
        {
          isMobile: '(max-width: 768px)',
          isDesktop: '(min-width: 769px)',
        },
        (context) => {
          const isMobile = context.conditions?.isMobile
          const shoeImage = section.querySelector(`.${styles.shoeImage}`)
          const background = section.querySelector(`.${styles.backgroundImage}`)

          // === MOBILE ===
          if (isMobile) {
            // Лёгкое появление секции
            gsap.fromTo(
              section,
              { autoAlpha: 0, y: 40 },
              {
                autoAlpha: 1,
                y: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 92%',
                  end: 'top 55%',
                  scrub: true, // true вместо 1 — легче
                },
              },
            )

            // Движение обуви — короче и проще
            if (shoeImage) {
              gsap.fromTo(
                shoeImage,
                { x: '12%', scale: 0.97 },
                {
                  x: 0,
                  scale: 1,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: section,
                    start: 'top 85%',
                    end: 'top 30%',
                    scrub: true,
                  },
                },
              )
            }

            // Фон на мобиле вообще не анимируем
            return
          }

          // === DESKTOP (оставляем как было, чуть подчистили) ===
          gsap.fromTo(
            section,
            {
              clipPath: 'inset(12% 8% 0% 8% round 18px)',
              y: 80,
              scale: 0.96,
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 90%',
                end: 'top 25%',
                scrub: 1,
              },
            },
          )

          if (shoeImage) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            })

            tl.fromTo(
              shoeImage,
              { x: '45%', scale: 0.92 },
              { x: 0, scale: 1, duration: 0.5, ease: 'none' },
            ).to(shoeImage, {
              x: '45%',
              scale: 0.75,
              duration: 0.55,
              ease: 'none',
            })
          }

          if (background) {
            gsap.to(background, {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'top top',
                scrub: 1,
              },
            })
          }
        },
      )
    }, section)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  return (
    <section ref={collectionRef} className={styles.collection} id="collection">
      <div className={styles.backgroundImage}></div>
      <div className={styles.content}>
        <span className={styles.eyebrow}>{t('eyebrow')}</span>

        <h2>
          {t('title')}
          <br />
          <em>{t('highlight')}</em>
        </h2>

        <p>{t('description')}</p>
      </div>

      <div className={styles.shoePanel}>
        <div className={styles.lightRays}></div>
        <div className={styles.shoeImage}>
          <Image
            src="/models/models-images/boot.png"
            alt="LEV shoe"
            fill
            sizes="(max-width: 768px) 80vw, 55vw"
            style={{ objectFit: 'contain' }}
          />
        </div>
      </div>
    </section>
  )
}
