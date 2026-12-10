'use client'

import { useEffect, useState } from 'react'
import styles from './Preloader.module.css'

const MIN_TIME = 3000
const MAX_TIME = 6000
const FADE_TIME = 600

export default function Preloader() {
  const [visible, setVisible] = useState(true)
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const previousOverflow = root.style.overflow

    root.style.overflow = 'hidden'

    let cancelled = false
    let finished = false
    let maxTimer = 0
    let fadeTimer = 0

    const restoreScroll = () => {
      root.style.overflow = previousOverflow
    }

    const finish = () => {
      if (cancelled || finished) return

      finished = true

      window.clearTimeout(maxTimer)

      setHiding(true)

      fadeTimer = window.setTimeout(() => {
        restoreScroll()
        root.dataset.loaded = 'true'
        window.dispatchEvent(new Event('preloader:done'))
        setVisible(false)
      }, FADE_TIME)
    }

    const minDelay = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MIN_TIME)
    })

    let loadHandler: (() => void) | null = null

    const pageLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            const handleLoad = () => resolve()

            loadHandler = handleLoad
            window.addEventListener('load', handleLoad, { once: true })
          })
    const fontsLoaded = document.fonts?.ready ?? Promise.resolve()

    Promise.all([minDelay, pageLoaded, fontsLoaded]).then(finish)

    maxTimer = window.setTimeout(finish, MAX_TIME)

    return () => {
      cancelled = true

      window.clearTimeout(maxTimer)
      window.clearTimeout(fadeTimer)

      if (loadHandler) {
        window.removeEventListener('load', loadHandler)
      }

      restoreScroll()
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`${styles.preloader} ${hiding ? styles.hiding : ''}`}>
      <div className={styles.content}>
        <div className={styles.logo}>LEV</div>
        <span className={styles.subtitle}>SHOES</span>

        <div className={styles.progress}>
          <div className={styles.progressBar} />
        </div>

        <p className={styles.caption}>CRAFTING YOUR EXPERIENCE</p>
      </div>
    </div>
  )
}
