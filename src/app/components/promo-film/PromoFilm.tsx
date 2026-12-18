'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLocale, useTranslations } from 'next-intl'
import styles from './PromoFilm.module.css'


gsap.registerPlugin(ScrollTrigger)

export default function PromoFilm() {
  const t = useTranslations('PromoFilm')
  const locale = useLocale()
const useEnglishAudio = locale !== 'ru'

  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  const [isMuted, setIsMuted] = useState(true)
  const soundEnabledRef = useRef(false)

  const fadeSound = (targetVolume: number) => {
  const media = useEnglishAudio ? audioRef.current : videoRef.current

  if (!media) return

  if (targetVolume > 0) {
    media.muted = false
  }

  gsap.to(media, {
    volume: targetVolume,
    duration: 0.8,
    ease: 'power2.out',
    overwrite: true,
    onComplete: () => {
      if (targetVolume === 0) {
        media.muted = true
      }
    },
  })
}

 const toggleSound = () => {
  const media = useEnglishAudio ? audioRef.current : videoRef.current

  if (!media) return

  if (isMuted) {
    soundEnabledRef.current = true
    if (useEnglishAudio && videoRef.current) {
  media.currentTime = videoRef.current.currentTime
}
    media.muted = false

    media.play().catch(() => {
      media.muted = true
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
    if (useEnglishAudio && !audioRef.current) return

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
  if (audioRef.current) {
    gsap.killTweensOf(audioRef.current)
  }
}
}, [useEnglishAudio])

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

{useEnglishAudio && (
  <audio
    ref={audioRef}
    src="/videos/promo-language/en.mp3"
    preload="auto"
    loop
  />
)}

      <div className={styles.overlay} />

      <div ref={contentRef} className={styles.content}>
        <span>{t('eyebrow')}</span>

        <h2>
          {t('title')}
          <br />
          <em>{t('highlight')}</em>
        </h2>

        <p>{t('description')}</p>
      </div>

      <button
        type="button"
        className={styles.soundButton}
        onClick={toggleSound}
        aria-label={isMuted ? t('soundOn') : t('soundOff')}
        aria-pressed={!isMuted}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        <span>{isMuted ? t('soundOff') : t('soundOn')}</span>
      </button>
    </section>
  )
}
