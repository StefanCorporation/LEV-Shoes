'use client'

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ShoppingBag,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MapPin,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'
import styles from './Hero.module.css'

gsap.registerPlugin(ScrollTrigger)

// ≥901px: десктоп/ноутбук/планшет в ландшафте (пин + 3 колонки)
const DESKTOP_QUERY = '(min-width: 901px)'
// Видео дыма только там, где есть мышь и широкий экран
const SMOKE_QUERY =
  '(min-width: 901px) and (hover: hover) and (prefers-reduced-motion: no-preference)'

function subscribeSmoke(callback: () => void) {
  const mq = window.matchMedia(SMOKE_QUERY)
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}
const getSmokeSnapshot = () => window.matchMedia(SMOKE_QUERY).matches
const getSmokeServerSnapshot = () => false

const products = [
  { image: '/images/hero/45left1.png', alt: 'LEV shoe, 45-degree left view' },
  { image: '/images/hero/right1.png', alt: 'LEV shoe, right side view' },
  { image: '/images/hero/back1.png', alt: 'LEV shoe, rear view' },
  { image: '/images/hero/left1.png', alt: 'LEV shoe, left side view' },
  { image: '/images/hero/top1.png', alt: 'LEV shoe, top view' },
  { image: '/images/hero/down1.png', alt: 'LEV shoe, bottom view' },
]

export default function Hero() {
  const t = useTranslations('Hero')
  const nav = useTranslations('Navigation')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  const languages = [
    { code: 'en', label: 'EN', flag: '🇬🇧' },
    { code: 'ka', label: 'KA', flag: '🇬🇪' },
    { code: 'ru', label: 'RU', flag: '🇷🇺' },
    { code: 'hy', label: 'HY', flag: '🇦🇲' },
  ] as const

  const changeLanguage = (nextLocale: (typeof languages)[number]['code']) => {
    if (nextLocale === locale) return

    router.replace(pathname, { locale: nextLocale })
  }

  const navLinks = [
    { href: '#home', label: nav('home') },
    { href: '#collection', label: nav('collection') },
    { href: '#story', label: nav('ourStory') },
    { href: '#contact', label: nav('contact') },
  ]

  const heroRef = useRef<HTMLElement>(null)

  // Индекс выбранного изображения
  const [activeProduct, setActiveProduct] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)
  const touchStartX = useRef<number | null>(null)

  const transitionTimeline = useRef<gsap.core.Timeline | null>(null)

  // На сервере false, поэтому гидратация не расходится
  const showSmoke = useSyncExternalStore(
    subscribeSmoke,
    getSmokeSnapshot,
    getSmokeServerSnapshot,
  )

  const changeProduct = (index: number) => {
    if (index === activeProduct) return

    transitionTimeline.current?.kill()

    const image = heroRef.current?.querySelector(`.${styles.productImage}`)
    const glow = heroRef.current?.querySelector(`.${styles.revealGlow}`)
    const flash = heroRef.current?.querySelector(`.${styles.revealFlash}`)

    if (!image || !glow || !flash) {
      setActiveProduct(index)
      return
    }

    transitionTimeline.current = gsap.timeline()

    transitionTimeline.current
      .to(image, {
        opacity: 0,
        scale: 0.72,
        filter: 'blur(12px)',
        duration: 0.4,
        ease: 'power2.in',
      })
      .to(glow, { opacity: 1, scale: 1.5, duration: 0.35 }, '<')
      .to(flash, { opacity: 0.6, duration: 0.2 }, '<0.1')
      .call(() => {
        setActiveProduct(index)
      })
      .to(flash, { opacity: 0, duration: 0.5 })
      .to(glow, { opacity: 0, scale: 0.7, duration: 0.7 }, '<')
  }

  const nextProduct = () => {
    changeProduct((activeProduct + 1) % products.length)
  }

  const previousProduct = () => {
    changeProduct((activeProduct - 1 + products.length) % products.length)
  }

  // Свайп по обуви на тач-экранах
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(dx) < 50) return
    if (dx < 0) {
      nextProduct()
    } else {
      previousProduct()
    }
  }

  useLayoutEffect(() => {
    const image = imageRef.current

    if (!image) return

    gsap.killTweensOf(image)

    const animation = gsap.fromTo(
      image,
      { opacity: 0, scale: 0.78, filter: 'blur(10px)' },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.8,
        ease: 'power3.out',
      },
    )

    return () => {
      animation.kill()
    }
  }, [activeProduct])

  useLayoutEffect(() => {
    const hero = heroRef.current

    if (!hero) return

    const ctx = gsap.context(() => {
      gsap.set('.hero-brand, .hero-navigation, .hero-copy > *', {
        autoAlpha: 0,
      })
    }, hero)

    // Вступительная анимация стартует, когда закрылся Preloader
    let introStarted = false

    const startIntro = () => {
      if (introStarted) return
      introStarted = true

      ctx.add(() => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })

        intro
          .fromTo(
            '.hero-brand',
            { autoAlpha: 0, y: 45 },
            { autoAlpha: 1, y: 0, duration: 1.2 },
          )
          .fromTo(
            '.hero-navigation',
            { autoAlpha: 0, y: -20 },
            { autoAlpha: 1, y: 0, duration: 0.9 },
            '-=0.8',
          )
          .fromTo(
            '.hero-copy > *',
            { autoAlpha: 0, y: 45 },
            { autoAlpha: 1, y: 0, stagger: 0.18, duration: 1 },
            '-=0.5',
          )
      })
    }

    if (document.documentElement.dataset.loaded === 'true') {
      startIntro()
    } else {
      window.addEventListener('preloader:done', startIntro, { once: true })
    }

    // Страховка: больше, чем максимум прелоадера (6с + 0.6с затухания)
    const introFallback = window.setTimeout(startIntro, 8000)

    // Анимация Hero при прокрутке только на широких экранах
    const mm = gsap.matchMedia()

    mm.add(DESKTOP_QUERY, () => {
      const transition = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '+=100%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      transition
        .to('.hero-product', { scale: 1.35, y: 70, duration: 1 }, 0)
        .to('.hero-copy', { opacity: 0, x: -80, duration: 0.5 }, 0)
      transition
        .fromTo(
          '.hero-navigation, .hero-brand, .hero-bottom',
          { opacity: 1, y: 0 },
          { opacity: 0, y: -25, duration: 0.4, immediateRender: false },
          0,
        )
        .to('.hero-background', { scale: 1.08, opacity: 0.35, duration: 1 }, 0)
    })

    return () => {
      window.removeEventListener('preloader:done', startIntro)
      window.clearTimeout(introFallback)

      transitionTimeline.current?.kill()
      transitionTimeline.current = null

      mm.revert()
      ctx.revert()
    }
  }, [])

  // Мобильное меню: блокировка скролла, Escape, закрытие при росте окна
  useEffect(() => {
    if (!menuOpen) return

    const root = document.documentElement
    root.style.overflow = 'hidden'

    const close = () => setMenuOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const mq = window.matchMedia(DESKTOP_QUERY)
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) close()
    }

    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onChange)

    return () => {
      root.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onChange)
    }
  }, [menuOpen])

  return (
    <section className={styles.hero} id="home" ref={heroRef}>
      {/* Фоновая фотография и затемнение */}
      <div className={`${styles.background} hero-background`}>
        <Image
          src="/images/hero/background.png"
          alt="background"
          fill
          priority
          sizes="100vw"
          className={styles.backgroundImage}
        />
      </div>

      {/* Дым: только десктоп, на телефоне видео даже не скачивается */}
      {showSmoke && (
        <div className={styles.smokeAtmosphere}>
          <video
            className={styles.smokeVideo}
            src="/videos/hero/smoke5.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        </div>
      )}

      {/* Верхняя навигация */}
      <header className={styles.header}>
        <a href="#home" className={`${styles.brand} hero-brand`}>
          <Image
            src="/images/brand/logo.png"
            alt="LEV golden lion emblem"
            width={110}
            height={145}
            priority
          />

          <span className={styles.brandName}>
            LEV
            <small>SHOES</small>
          </span>
        </a>

        <nav className={`${styles.navigation} hero-navigation`}>
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              className={index === 0 ? styles.activeLink : undefined}
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.headerActions}>
          <div className={styles.languageSwitcher}>
            <button
              type="button"
              className={styles.languageButton}
              onClick={() => setLanguageOpen((open) => !open)}
              aria-label="Select language"
              aria-expanded={languageOpen}
            >
              {locale.toUpperCase()}
              <ChevronDown size={14} />
            </button>

            {languageOpen && (
              <div className={styles.languageDropdown}>
                {languages.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    className={
                      locale === language.code ? styles.selectedLanguage : ''
                    }
                    onClick={() => {
                      changeLanguage(language.code)
                      setLanguageOpen(false)
                    }}
                  >
                    <span>{language.flag}</span> {language.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button aria-label="Shopping bag">
            <ShoppingBag />
          </button>

          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="hero-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Мобильное меню (виден только ≤900px) */}
      <div
        id="hero-mobile-menu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        inert={!menuOpen}
      >
        <nav aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className={styles.content}>
        <div className={`${styles.copy} hero-copy`}>
          <span className={styles.eyebrow}>
            <span />
            {t('eyebrow')}
          </span>

          <h1>{t('title')}</h1>

          <p>{t('description')}</p>

          <a href="#collection" className={styles.cta}>
            {t('cta')}
            <span>→</span>
          </a>
        </div>

        <div
          className={`${styles.product} hero-product`}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className={`${styles.orbit} hero-orbit`}>
            <span className={styles.orbitPoint} />
          </div>

          <div className={styles.productDisplay}>
            <Image
              ref={imageRef}
              key={products[activeProduct].image}
              src={products[activeProduct].image}
              alt={products[activeProduct].alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.productImage}
            />

            <div className={styles.revealGlow} />
            <div className={styles.revealFlash} />
          </div>

          <div className={styles.rotationLabel}>
            <span>↶</span>
            360°
            <span>↷</span>
          </div>
        </div>

        <div className={styles.thumbnails}>
          {products.map((product, index) => (
            <button
              key={product.image}
              className={
                activeProduct === index
                  ? styles.thumbnailActive
                  : styles.thumbnail
              }
              onClick={() => changeProduct(index)}
              aria-label={`Show shoe view ${index + 1}`}
              aria-pressed={activeProduct === index}
            >
              <Image
                src={product.image}
                alt=""
                fill
                sizes="(max-width: 900px) 18vw, 100px"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Нижняя информационная панель */}
      <footer className={`${styles.bottom} hero-bottom`}>
        <div className={styles.location}>
          <span>ITALIAN HERITAGE</span>
          <div className={styles.locationLine} />

          <p>
            <MapPin />
            {`GEORGIA · WOMEN'S COLLECTION`}
          </p>
        </div>
        <a className={styles.scroll} href="#collection">
          {t('scroll')}
          <span>↓</span>
        </a>

        <div className={styles.galleryControls}>
          <span>
            {String(activeProduct + 1).padStart(2, '0')} /{' '}
            {String(products.length).padStart(2, '0')}
          </span>

          <button onClick={previousProduct} aria-label="Previous shoe view">
            <ChevronLeft />
          </button>

          <button onClick={nextProduct} aria-label="Next shoe view">
            <ChevronRight />
          </button>
        </div>
      </footer>
    </section>
  )
}
