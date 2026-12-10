'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll() {
  useEffect(() => {
    // Не обновляем ScrollTrigger при изменении высоты мобильной адресной строки
    ScrollTrigger.config({
      ignoreMobileResize: true,
    })

    const isTouch = window.matchMedia('(pointer: coarse)').matches

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let lenis: Lenis | null = null
    let update: ((time: number) => void) | null = null
    let cancelled = false

    // Плавный скролл только для мыши и трекпада
    if (!isTouch && !reduceMotion) {
      lenis = new Lenis({
        autoRaf: false,
        duration: 1.2,
        smoothWheel: true,
      })

      lenis.on('scroll', ScrollTrigger.update)

      update = (time: number) => {
        lenis?.raf(time * 1000)
      }

      gsap.ticker.add(update)
    }

    // Ждём загрузки страницы и шрифтов перед пересчётом триггеров
    const pageLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener('load', () => resolve(), {
              once: true,
            })
          })

    const fontsLoaded = document.fonts?.ready ?? Promise.resolve()

    Promise.all([pageLoaded, fontsLoaded]).then(() => {
      if (!cancelled) {
        ScrollTrigger.refresh()
      }
    })

    return () => {
      cancelled = true

      if (lenis) {
        lenis.off('scroll', ScrollTrigger.update)
        lenis.destroy()
      }

      if (update) {
        gsap.ticker.remove(update)
      }
    }
  }, [])

  return null
}
