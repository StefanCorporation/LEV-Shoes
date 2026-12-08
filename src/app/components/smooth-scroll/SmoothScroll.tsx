'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll() {
  useEffect(() => {
    // адресная строка мобильного браузера не должна вызывать refresh
    ScrollTrigger.config({ ignoreMobileResize: true })

    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let lenis: Lenis | null = null
    let update: ((time: number) => void) | null = null

    // плавный скролл только для мыши/трекпада
    if (!isTouch && !reduceMotion) {
      lenis = new Lenis({
        autoRaf: false,
        duration: 1.2,
        smoothWheel: true,
      })
      lenis.on('scroll', ScrollTrigger.update)

      update = (time: number) => lenis!.raf(time * 1000)
      gsap.ticker.add(update)
      gsap.ticker.lagSmoothing(0)
    }

    // пересчёт триггеров, когда раскладка стала финальной
    let cancelled = false
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh()
    }
    if (document.readyState !== 'complete') {
      window.addEventListener('load', refresh, { once: true })
    }
    document.fonts?.ready.then(refresh)

    return () => {
      cancelled = true
      window.removeEventListener('load', refresh)
      if (lenis && update) {
        lenis.off('scroll', ScrollTrigger.update)
        gsap.ticker.remove(update)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.destroy()
      }
    }
  }, [])

  return null
}
