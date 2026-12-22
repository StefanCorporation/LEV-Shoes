'use client'

import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

const LABELS: Record<string, string> = {
  en: 'EN',
  ka: 'KA',
  ru: 'RU',
  hy: 'HY',
}

type Props = {
  className?: string
  activeClassName?: string
}

export default function LanguageSwitcher({
  className,
  activeClassName,
}: Props) {
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  return (
    <div className={className} role="group" aria-label="Language">
      {routing.locales.map((item) => (
        <button
          key={item}
          type="button"
          lang={item}
          className={item === locale ? activeClassName : undefined}
          aria-pressed={item === locale}
          onClick={() => {
            if (item !== locale) router.replace(pathname, { locale: item })
          }}
        >
          {LABELS[item] ?? item.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
