'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

import Link from 'next/link'
import Image from 'next/image'
import styles from './Footer.module.css'

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const footer = footerRef.current

    if (!footer) return

    const ctx = gsap.context(() => {
      // Последовательное появление основных блоков
      gsap.fromTo(
        [
          `.${styles.brand}`,
          `.${styles.navigation}`,
          `.${styles.contacts}`,
          `.${styles.location}`,
          `.${styles.bottom}`,
        ],
        {
          autoAlpha: 0,
          y: 35,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 85%',
            once: true,
            invalidateOnRefresh: true,
          },
        },
      )

      // Отдельное появление золотого логотипа
      gsap.fromTo(
        `.${styles.brand} img`,
        {
          opacity: 0,
          scale: 0.8,
          filter: 'drop-shadow(0 0 0px rgba(198, 155, 96, 0))',
        },
        {
          opacity: 1,
          scale: 1,
          filter: 'drop-shadow(0 0 18px rgba(198, 155, 96, 0.3))',
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 85%',
            once: true,
            invalidateOnRefresh: true,
          },
        },
      )
    }, footer)

    return () => ctx.revert()
  }, [])
  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className={styles.topLine} />

      <div className={styles.container}>
        <div className={styles.brand}>
          <Image
            src="/images/brand/logo.png"
            alt="LEV Shoes"
            width={110}
            height={110}
          />

          <h2>
            LEV <span>SHOES</span>
          </h2>

          <p>
            Crafted with purpose.
            <br />
            Created to be timeless.
          </p>
        </div>

        <div className={styles.navigation}>
          <span className={styles.label}>EXPLORE</span>
          <Link href="/">Home</Link>
          <Link href="/catalog">Collection</Link>
          <Link href="/#story">Our Story</Link>
          <Link href="/#contact">Contact</Link>
        </div>

        <div className={styles.contacts}>
          <span className={styles.label}>GET IN TOUCH</span>
          <a href="mailto:info@levshoes.ge">info@levshoes.ge</a>
          <a href="tel:+995000000000">+995 000 00 00 00</a>
          <p>Tbilisi, Georgia</p>
        </div>

        <div className={styles.map}>
          <iframe
            title="LEV Shoes location in Tbilisi"
            src="https://www.openstreetmap.org/export/embed.html?bbox=44.8000%2C41.6850%2C44.8200%2C41.7010&layer=mapnik&marker=41.6932%2C44.8100"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href="https://www.openstreetmap.org/?mlat=41.6932&mlon=44.8100#map=16/41.6932/44.8100"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mapLink}
          >
            VIEW ON MAP
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>
          © 2026 LEV SHOES. ALL RIGHTS RESERVED.{' '}
          <a href="https://github.com/StefanCorporation">StefanCorporation</a>
        </span>
        <span>GEORGIAN CRAFT</span>
      </div>
    </footer>
  )
}
