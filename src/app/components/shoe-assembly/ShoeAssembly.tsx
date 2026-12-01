'use client'

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import styles from './ShoeAssembly.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function ShoeAssembly() {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current

    if (!section || !stage) return

    const ctx = gsap.context(() => {
      const detailInsole = `.${styles['detail-insole']}`
      const detailTop = `.${styles['detail-top']}`
      const detailSole = `.${styles['detail-sole']}`
      const detailHeel = `.${styles['detail-heel']}`
      const detailLion = `.${styles['detail-lion']}`
      const detailFinal = `.${styles['detail-final']}`

      const parts = [
        '.shoe-insole',
        '.shoe-top',
        '.shoe-sole',
        '.shoe-heel',
        '.shoe-lion',
        '.full-shoe',
      ]

      const details = [
        detailInsole,
        detailTop,
        detailSole,
        detailHeel,
        detailLion,
        detailFinal,
      ]

      // Начальное состояние всех элементов
      gsap.set([...parts, ...details], {
        autoAlpha: 0,
      })

      // Начальные положения деталей
      gsap.set('.shoe-insole', {
        scale: 0.92,
        y: 35,
      })

      gsap.set('.shoe-top', {
        y: -100,
        rotation: -4,
        scale: 0.94,
      })

      gsap.set('.shoe-sole', {
        y: 120,
        scale: 0.9,
      })

      gsap.set('.shoe-heel', {
        x: 100,
        y: 60,
        rotation: 8,
      })

      gsap.set('.shoe-lion', {
        scale: 0.5,
        y: -30,
      })

      gsap.set('.full-shoe', {
        scale: 0.85,
        y: 40,
      })

      gsap.set(details, {
        y: 30,
      })

      // Основная временная шкала
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=6000',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })

      // Универсальная последовательность для каждой детали
      const addScene = (
        imageSelector: string,
        detailSelector: string,
        imageAnimation: gsap.TweenVars,
      ) => {
        // Появление детали
        tl.to(imageSelector, {
          autoAlpha: 1,
          ...imageAnimation,
          duration: 1.3,
          ease: 'power3.out',
        })

        // Появление текста
        tl.to(detailSelector, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        })

        // Время на чтение
        tl.to(
          {},
          {
            duration: 1.5,
          },
        )

        // Исчезновение текста
        tl.to(detailSelector, {
          autoAlpha: 0,
          y: -25,
          duration: 0.7,
          ease: 'power2.in',
        })

        // Исчезновение детали
        tl.to(imageSelector, {
          autoAlpha: 0,
          scale: 0.92,
          y: -30,
          duration: 1,
          ease: 'power2.in',
        })
      }

      // 01 — THE FOUNDATION
      addScene('.shoe-insole', detailInsole, {
        scale: 1,
        y: 0,
      })

      // 02 — THE MATERIAL
      addScene('.shoe-top', detailTop, {
        y: 0,
        rotation: 0,
        scale: 1,
      })

      // 03 — THE STRUCTURE
      addScene('.shoe-sole', detailSole, {
        y: 0,
        scale: 1,
      })

      // 04 — THE BALANCE
      addScene('.shoe-heel', detailHeel, {
        x: 0,
        y: 0,
        rotation: 0,
      })

      // 05 — THE SIGNATURE
      addScene('.shoe-lion', detailLion, {
        scale: 1,
        y: 0,
      })

      // 06 — THE MASTERPIECE
      tl.to('.full-shoe', {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 2,
        ease: 'power3.out',
      })

      tl.to(detailFinal, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
      })

      // Финальная обувь остаётся на экране
      tl.to(
        {},
        {
          duration: 2,
        },
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.assembly}>
      <div className={styles.intro}>
        <span>LEV SHOES — THE ART OF CREATION</span>
        <h2>
          The Birth of
          <br />
          <em>A Masterpiece.</em>
        </h2>
      </div>

      <div ref={stageRef} className={styles.stage}>
        <div className={`${styles.part} ${styles.insole} shoe-insole`}>
          <Image
            src="/images/skeleton/insole.png"
            alt="Leather insole"
            fill
            sizes="100vw"
          />
        </div>

        <div className={`${styles.part} ${styles.top} shoe-top`}>
          <Image
            src="/images/skeleton/top.png"
            alt="Leather upper"
            fill
            sizes="100vw"
          />
        </div>

        <div className={`${styles.part} ${styles.sole} shoe-sole`}>
          <Image
            src="/images/skeleton/sole.png"
            alt="Shoe outsole"
            fill
            sizes="100vw"
          />
        </div>

        <div className={`${styles.part} ${styles.heel} shoe-heel`}>
          <Image
            src="/images/skeleton/heel.png"
            alt="Shoe heel"
            fill
            sizes="100vw"
          />
        </div>

        <div className={`${styles.part} ${styles.lion} shoe-lion`}>
          <Image
            src="/images/skeleton/lion.png"
            alt="Golden lion emblem"
            fill
            sizes="100vw"
          />
        </div>

        <div className={`${styles.fullShoe} full-shoe`}>
          <Image
            src="/images/hero/45left1.png"
            alt="Finished LEV Shoes"
            fill
            sizes="(max-width: 768px) 100vw, 900px"
          />
        </div>
      </div>

      {/* 01 — FOUNDATION */}
      <div className={`${styles.details} ${styles['detail-insole']}`}>
        <span>01 / THE FOUNDATION</span>
        <h3>The First Layer</h3>
        <p>
          Every masterpiece begins with a strong foundation. Carefully selected
          materials form the soul of every shoe.
        </p>
      </div>

      {/* 02 — MATERIAL */}
      <div className={`${styles.details} ${styles['detail-top']}`}>
        <span>02 / THE MATERIAL</span>
        <h3>Italian Leather</h3>
        <p>
          Selected leather, shaped by skilled hands and transformed into
          something timeless.
        </p>
      </div>

      {/* 03 — STRUCTURE */}
      <div className={`${styles.details} ${styles['detail-sole']}`}>
        <span>03 / THE STRUCTURE</span>
        <h3>The Foundation Below</h3>
        <p>
          A carefully crafted sole provides stability, durability and comfort
          with every step.
        </p>
      </div>

      {/* 04 — BALANCE */}
      <div className={`${styles.details} ${styles['detail-heel']}`}>
        <span>04 / THE BALANCE</span>
        <h3>Perfect Balance</h3>
        <p>
          Every curve and proportion is shaped to create elegance, stability and
          confidence.
        </p>
      </div>

      {/* 05 — SIGNATURE */}
      <div className={`${styles.details} ${styles['detail-lion']}`}>
        <span>05 / THE SIGNATURE</span>
        <h3>The Mark of LEV</h3>
        <p>
          The golden lion represents strength, character and the identity of LEV
          Shoes.
        </p>
      </div>

      {/* 06 — MASTERPIECE */}
      <div className={`${styles.details} ${styles['detail-final']}`}>
        <span>06 / THE MASTERPIECE</span>
        <h3>Crafted to Be Timeless</h3>
        <p>
          Every element comes together to create a masterpiece made to last.
        </p>
      </div>

      <div className={styles.bottomNote}>
        <span>LEV SHOES</span>
        <p>THE ART OF CREATION</p>
      </div>
    </section>
  )
}
