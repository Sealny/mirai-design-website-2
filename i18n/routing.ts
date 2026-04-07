import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'pl', 'de', 'fr', 'zh', 'ja'],
  defaultLocale: 'en',
});
