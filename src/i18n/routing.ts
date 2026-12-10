import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'ka', 'ru', 'hy'],
  defaultLocale: 'en',
  localePrefix: 'always',
})
