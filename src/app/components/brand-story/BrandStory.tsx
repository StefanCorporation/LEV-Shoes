'use client'

import Image from 'next/image'
import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useTranslations } from 'next-intl'
import styles from './BrandStory.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function BrandStory() {
  const t = useTranslations('BrandStory')

  const sectionRef = useRef<HTMLElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const shoemakerRef = useRef<HTMLDivElement>(null)
  const armRef = useRef<HTMLDivElement>(null)
  const workGroupRef = useRef<HTMLDivElement>(null)
  const tableRef = useRef<HTMLDivElement>(null)
  const atmosphereRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const background = backgroundRef.current
    const workGroup = workGroupRef.current
    const arm = armRef.current
    const content = contentRef.current

    if (!section || !background || !workGroup || !arm || !content) return

    const mm = gsap.matchMedia()

    const build = (
      scrollLength: number,
      bgScale: number,
      groupScale: number,
    ) => {
      const ctx = gsap.context(() => {
        gsap.set(content, { autoAlpha: 0, y: 60, filter: 'blur(10px)' })

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: `+=${scrollLength}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,

            onEnter: () => {
              window.dispatchEvent(
                new CustomEvent('lev:workshop-sounds', {
                  detail: ['/sounds/hammer.mp3'],
                }),
              )
            },

            onEnterBack: () => {
              window.dispatchEvent(
                new CustomEvent('lev:workshop-sounds', {
                  detail: ['/sounds/hammer.mp3'],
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

        timeline.to(
          content,
          {
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 1.5,
            ease: 'power2.out',
          },
          0.5,
        )

        timeline.to(
          background,
          { scale: bgScale, xPercent: -3, duration: 3, ease: 'none' },
          0,
        )

        timeline.to(
          workGroup,
          { scale: groupScale, yPercent: -3, duration: 3, ease: 'none' },
          0,
        )

        timeline
          .to(arm, { rotation: -25, duration: 1, ease: 'power1.inOut' }, 1.5)
          .to(arm, { rotation: 15, duration: 0.25, ease: 'power2.in' })
          .to(arm, { rotation: 0, duration: 0.5, ease: 'power2.out' })
      }, section)

      return () => ctx.revert()
    }

    mm.add('(min-width: 769px)', () => build(2200, 1.16, 1.08))
    mm.add('(max-width: 768px)', () => build(1600, 1.1, 1.05))

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.brandStory} id="story">
      <div className={styles.scene}>
        {/* Сцена 16:9: фон, мастер, стол и рука масштабируются вместе */}
        <div ref={workGroupRef} className={styles.workGroup}>
          <div className={styles.stage}>
            {/* Layer 1 — Workshop background */}
            <div ref={backgroundRef} className={styles.backgroundLayer}>
              <Image
                src="/images/brand/mastery/workshopT.png"
                alt="Traditional shoemaking workshop"
                fill
                priority={false}
                sizes="100vw"
              />
            </div>

            {/* Layer 2 — Shoemaker */}
            <div ref={shoemakerRef} className={styles.shoemakerLayer}>
              <Image
                src="/images/brand/mastery/shoemaker.png"
                alt="Shoemaker working at his bench"
                fill
                sizes="100vw"
              />
            </div>

            {/* Layer 3 — Workbench */}
            <div ref={tableRef} className={styles.tableLayer}>
              <Image
                src="/images/brand/mastery/table5.png"
                alt="Traditional shoemaker workbench with tools"
                fill
                sizes="100vw"
              />
            </div>

            {/* Layer 4 — Arm */}
            <div className={styles.armPivot}>
              <div ref={armRef} className={styles.armLayer}>
                <Image
                  src="/images/brand/mastery/hend.png"
                  alt="Shoemaker's hand holding a hammer"
                  fill
                  sizes="100vw"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Atmospheric effects — sunlight and dust */}
        <div ref={atmosphereRef} className={styles.atmosphereLayer}>
          <div className={styles.lightBeam} />
          <div className={styles.dustParticle}>
            {Array.from({ length: 12 }).map((_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>

        {/* Text overlay */}
        <div ref={contentRef} className={styles.content}>
          <span className={styles.eyebrow}>{t('eyebrow')}</span>

          <h2>
            {t('title')}
            <br />
            {t('titleSecond')} <em>{t('highlight')}</em>
          </h2>

          <div className={styles.divider} />

          <p>{t('description')}</p>

          <span className={styles.signature}>{t('signature')}</span>
        </div>
      </div>
    </section>
  )
}
