import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import MusicPlayer from '../components/music-player/MusicPlayer'
import { routing } from '@/i18n/routing'
import SmoothScroll from '../components/smooth-scroll/SmoothScroll'

import 'lenis/dist/lenis.css'
import {
  Cormorant_Garamond,
  Noto_Sans_Georgian,
  Noto_Serif_Georgian,
} from 'next/font/google'

import '../globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f7f3eb',
}

const displayFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-display',
})

const georgianSans = Noto_Sans_Georgian({
  subsets: ['georgian'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-georgian-sans',
})

const georgianSerif = Noto_Serif_Georgian({
  subsets: ['georgian'],
  weight: ['400', '500', '600'],
  variable: '--font-georgian-serif',
})

export const metadata: Metadata = {
  title: 'LEV Shoes — The Art of Every Step',
  description: 'Discover the world of LEV Shoes.',
  manifest: '/images/favicon/site.webmanifest',
  icons: {
    icon: [
      {
        url: '/images/favicon/favicon.ico',
        sizes: 'any',
      },
      {
        url: '/images/favicon/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        url: '/images/favicon/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
    apple: [
      {
        url: '/images/favicon/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
}

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)

  const messages = await getMessages()

  return (
    <html lang={locale}>
      <body
        className={`${displayFont.variable} ${georgianSans.variable} ${georgianSerif.variable}`}
      >
        <NextIntlClientProvider messages={messages}>
          <SmoothScroll />
          {children}
          <MusicPlayer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
