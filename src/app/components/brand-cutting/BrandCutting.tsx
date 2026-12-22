'use client'

import Image from 'next/image'
import { useRef, useLayoutEffect, type CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './BrandCutting.module.css'
import { useTranslations } from 'next-intl'

gsap.registerPlugin(ScrollTrigger)

// Детерминированные параметры пылинок (без Math.random, чтобы не ломать гидратацию)
const DUST = Array.from({ length: 55 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  size: i % 7 === 0 ? 2 : 1,
  duration: `${7 + (i % 5)}s`,
  delay: `-${((i * 1.3) % 8).toFixed(2)}s`,
}))

export default function BrandCutting() {
  const t = useTranslations('BrandCutting')
  const sectionRef = useRef<HTMLElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const tableRef = useRef<HTMLDivElement>(null)
  const cutterRef = useRef<HTMLDivElement>(null)
  const cutterRaisedRef = useRef<HTMLImageElement>(null)
  const cutterDownRef = useRef<HTMLImageElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Начальные состояния
      gsap.set(backgroundRef.current, { scale: 1.12 })
      gsap.set(tableRef.current, { yPercent: 12 })
      gsap.set(cutterRef.current, { autoAlpha: 0, xPercent: -15 })
      gsap.set(contentRef.current, {
        autoAlpha: 0,
        x: 70,
        filter: 'blur(12px)',
      })
      gsap.set(cutterRaisedRef.current, { opacity: 0 })
      gsap.set(cutterDownRef.current, { opacity: 1 })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=2200',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,

          onEnter: () => {
            window.dispatchEvent(
              new CustomEvent('lev:workshop-sounds', {
                detail: [
                  '/sounds/cutting.mp3',
                  '/sounds/sewiingmachinesound.mp3',
                ],
              }),
            )
          },

          onEnterBack: () => {
            window.dispatchEvent(
              new CustomEvent('lev:workshop-sounds', {
                detail: [
                  '/sounds/cutting.mp3',
                  '/sounds/sewiingmachinesound.mp3',
                ],
              }),
            )
          },

          onLeave: () => {
            window.dispatchEvent(
              new CustomEvent('lev:workshop-sounds', {
                detail: [],
              }),
            )
          },

          onLeaveBack: () => {
            window.dispatchEvent(
              new CustomEvent('lev:workshop-sounds', {
                detail: [],
              }),
            )
          },
        },
      })

      // Мерцание фабричных ламп
      gsap.to(`.${styles.lampOne}`, {
        opacity: 0.85,
        duration: 0.12,
        repeat: -1,
        yoyo: true,
        repeatDelay: 2.2,
      })

      gsap.to(`.${styles.lampTwo}`, {
        opacity: 0.65,
        duration: 0.18,
        repeat: -1,
        yoyo: true,
        repeatDelay: 3.1,
      })

      gsap.to(`.${styles.lampThree}`, {
        opacity: 0.9,
        duration: 0.1,
        repeat: -1,
        yoyo: true,
        repeatDelay: 4,
      })

      // 1. Камера постепенно открывает мастерскую
      timeline.to(
        backgroundRef.current,
        { scale: 1, duration: 5, ease: 'none' },
        0,
      )

      // 2. Стол выдвигается на передний план
      timeline.to(
        tableRef.current,
        { yPercent: 0, duration: 3, ease: 'power2.out' },
        0.5,
      )

      // 3. Появляется кройщик
      timeline.to(
        cutterRef.current,
        { autoAlpha: 1, xPercent: 0, duration: 2, ease: 'power2.out' },
        0.5,
      )

      // 4. Проявляется текст
      timeline.to(
        contentRef.current,
        {
          autoAlpha: 1,
          x: 0,
          filter: 'blur(0px)',
          duration: 1.8,
          ease: 'power2.out',
        },
        2.5,
      )

      // 5. Кройщик поднимает голову
      timeline.to(
        cutterRaisedRef.current,
        { opacity: 1, duration: 2, ease: 'sine.inOut' },
        4.5,
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.brandCutting} id="cutting">
      <div className={styles.scene}>
        {/* Сцена 16:9: фон, лампы, стол и кройщик масштабируются вместе */}
        <div className={styles.stage}>
          {/* Фон мастерской */}
          <div ref={backgroundRef} className={styles.backgroundLayer}>
            <Image
              src="/images/brand/fabric/background.jpeg"
              alt="Leather cutting workshop"
              fill
              priority={false}
              sizes="100vw"
            />
          </div>

          {/* Свет от фабричных ламп */}
          <div className={`${styles.lamp} ${styles.lampOne}`} />
          <div className={`${styles.lamp} ${styles.lampTwo}`} />
          <div className={`${styles.lamp} ${styles.lampThree}`} />

          {/* Рабочий стол */}
          <div ref={tableRef} className={styles.tableLayer}>
            <Image
              src="/images/brand/fabric/table1.png"
              alt="Leather cutting workbench"
              fill
              sizes="100vw"
            />
          </div>

          {/* Кройщик */}
          <div ref={cutterRef} className={styles.cutterLayer}>
            {/* Первый кадр — голова опущена */}
            <Image
              ref={cutterDownRef}
              src="/images/brand/fabric/cutter3.png"
              alt="Leather cutter looking down"
              fill
              sizes="100vw"
              className={styles.cutterFrame}
            />

            {/* Второй кадр — голова поднята */}
            <Image
              ref={cutterRaisedRef}
              src="/images/brand/fabric/head6.png"
              alt="Leather cutter looking at camera"
              fill
              sizes="100vw"
              className={styles.cutterFrameRaised}
            />
          </div>
        </div>

        {/* Пыль в воздухе (на весь экран, поверх сцены) */}
        <div className={styles.dustLayer} aria-hidden="true">
          {DUST.map((d, i) => (
            <span
              key={i}
              className={styles.dustParticle}
              style={
                {
                  left: d.left,
                  top: d.top,
                  width: d.size,
                  height: d.size,
                  animationDuration: d.duration,
                  animationDelay: d.delay,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* Текстовая композиция */}
        <div ref={contentRef} className={styles.content}>
          <span className={styles.eyebrow}>{t('eyebrow')}</span>

          <h2>{t('title')}</h2>

          <p>{t('description')}</p>

          <span className={styles.signature}>{t('signature')}</span>
        </div>
      </div>
    </section>
  )
}
