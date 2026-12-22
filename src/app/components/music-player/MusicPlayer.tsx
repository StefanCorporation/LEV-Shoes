'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import gsap from 'gsap'
import styles from './MusicPlayer.module.css'

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const workshopAudioRefs = useRef<(HTMLAudioElement | null)[]>([])

  const [isPlaying, setIsPlaying] = useState(false)

  const promoActiveRef = useRef(false)
  const musicEnabledRef = useRef(false)
  const workshopSoundsRef = useRef<string[]>([])

  const syncAudio = useCallback(async () => {
    const music = audioRef.current
    if (!music) return

    const enabled = musicEnabledRef.current && !promoActiveRef.current
    const sounds = workshopSoundsRef.current

    if (enabled) {
      try {
        if (music.paused) await music.play()

        gsap.to(music, {
          volume: sounds.length > 0 ? 0.1 : 0.18,
          duration: 1,
          ease: 'power2.out',
          overwrite: true,
        })
      } catch (error) {
        console.error('Music playback failed:', error)
      }
    } else {
      gsap.to(music, {
        volume: 0,
        duration: 0.8,
        overwrite: true,
        onComplete: () => {
          if (!musicEnabledRef.current || promoActiveRef.current) {
            music.pause()
          }
        },
      })
    }

    workshopAudioRefs.current.forEach((audio, index) => {
      if (!audio) return

      const soundPath = sounds[index]

      if (!enabled || !soundPath) {
        gsap.to(audio, {
          volume: 0,
          duration: 0.6,
          overwrite: true,
          onComplete: () => {
            audio.pause()
          },
        })
        return
      }

      if (audio.dataset.soundSrc !== soundPath) {
        gsap.killTweensOf(audio)
        audio.pause()
        audio.src = soundPath
        audio.dataset.soundSrc = soundPath
        audio.currentTime = 0
        audio.volume = 0
      }

      if (audio.paused) {
        audio
          .play()
          .then(() => {
            gsap.to(audio, {
              volume: 0.35,
              duration: 0.8,
              ease: 'power2.out',
              overwrite: true,
            })
          })
          .catch((error) => {
            console.error('Workshop sound playback failed:', error)
          })
      } else {
        gsap.to(audio, {
          volume: 0.35,
          duration: 0.8,
          ease: 'power2.out',
          overwrite: true,
        })
      }
    })
  }, [])

  useEffect(() => {
    const music = audioRef.current
    if (!music) return

    music.volume = 0

    const handlePromoChange = (event: Event) => {
      const customEvent = event as CustomEvent<boolean>
      promoActiveRef.current = customEvent.detail
      syncAudio()
    }

    const handleWorkshopSounds = (event: Event) => {
      const customEvent = event as CustomEvent<string[]>
      workshopSoundsRef.current = customEvent.detail ?? []
      syncAudio()
    }

    window.addEventListener('lev:promo-active', handlePromoChange)
    window.addEventListener('lev:workshop-sounds', handleWorkshopSounds)

    return () => {
      window.removeEventListener('lev:promo-active', handlePromoChange)
      window.removeEventListener('lev:workshop-sounds', handleWorkshopSounds)

      gsap.killTweensOf(music)
      music.pause()

      workshopAudioRefs.current.forEach((audio) => {
        if (!audio) return
        gsap.killTweensOf(audio)
        audio.pause()
      })
    }
  }, [syncAudio])

  const toggleMusic = async () => {
    musicEnabledRef.current = !musicEnabledRef.current
    setIsPlaying(musicEnabledRef.current)

    await syncAudio()
  }

  return (
    <>
      <audio ref={audioRef} src="/music/background.mp3" loop preload="none" />

      {[0, 1, 2].map((index) => (
        <audio
          key={index}
          ref={(element) => {
            workshopAudioRefs.current[index] = element
          }}
          loop
          preload="none"
        />
      ))}

      <button
        type="button"
        className={styles.button}
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Turn sound off' : 'Turn sound on'}
        title={isPlaying ? 'Sound on' : 'Sound off'}
      >
        {isPlaying ? (
          <Volume2 size={19} strokeWidth={1.4} />
        ) : (
          <VolumeX size={19} strokeWidth={1.4} />
        )}

        <span>{isPlaying ? 'SOUND ON' : 'SOUND OFF'}</span>
      </button>
    </>
  )
}
