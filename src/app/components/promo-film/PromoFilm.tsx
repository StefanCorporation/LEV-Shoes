'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import styles from './PromoFilm.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function PromoFilm() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [isMuted, setIsMuted] = useState(true)
  const soundEnabledRef = useRef(false)

  const fadeSound = (targetVolume: number) => {
    const video = videoRef.current

    if (!video) return

    // При включении звука снимаем muted
    if (targetVolume > 0) {
      video.muted = false
    }

    gsap.to(video, {
      volume: targetVolume,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: true,
      onComplete: () => {
        if (targetVolume === 0) {
          video.muted = true
        }
      },
    })
  }

  const toggleSound = () => {
    const video = videoRef.current

    if (!video) return

    if (isMuted) {
      soundEnabledRef.current = true
      video.muted = false

      // Пользовательское действие разрешает звук
      video.play().catch(() => {
        video.muted = true
        soundEnabledRef.current = false
        setIsMuted(true)
      })

      setIsMuted(false)
      fadeSound(1)
    } else {
      soundEnabledRef.current = false
      fadeSound(0)
      setIsMuted(true)
    }
  }

  useLayoutEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    const video = videoRef.current

    if (!section || !content || !video) return

    const ctx = gsap.context(() => {
      // Плавное появление текста
      gsap.fromTo(
        content,
        {
          autoAlpha: 0,
          y: 40,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        },
      )

      // Автоматическое управление звуком
      ScrollTrigger.create({
        trigger: section,
        start: 'top 70%',
        end: 'bottom 30%',

        onEnter: () => {
          if (soundEnabledRef.current) {
            setIsMuted(false)
            fadeSound(1)
          }
        },

        onEnterBack: () => {
          if (soundEnabledRef.current) {
            setIsMuted(false)
            fadeSound(1)
          }
        },

        onLeave: () => {
          fadeSound(0)
          setIsMuted(true)
        },

        onLeaveBack: () => {
          fadeSound(0)
          setIsMuted(true)
        },
      })
    }, section)

    return () => {
      ctx.revert()
      gsap.killTweensOf(video)
    }
  }, [])

  return (
    <section ref={sectionRef} className={styles.promo}>
      <video
        ref={videoRef}
        className={styles.video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/videos/promo/promo.mp4" type="video/mp4" />
      </video>

      <div className={styles.overlay} />

      <div ref={contentRef} className={styles.content}>
        <span>LEV SHOES — THE ART OF CREATION</span>

        <h2>
          Crafted to
          <br />
          <em>Be Timeless.</em>
        </h2>

        <p>Every detail has its purpose.</p>
      </div>

      <button
        type="button"
        className={styles.soundButton}
        onClick={toggleSound}
        aria-label={isMuted ? 'Включить звук' : 'Выключить звук'}
        aria-pressed={!isMuted}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        <span>{isMuted ? 'SOUND OFF' : 'SOUND ON'}</span>
      </button>
    </section>
  )
}
