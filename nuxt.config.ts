export default defineNuxtConfig({
  // To uciszy ostrzeżenie o compatibilityDate
  compatibilityDate: '2026-01-11',

  modules: ['@nuxtjs/i18n'],

  i18n: {
    locales: [
      { code: 'pl', iso: 'pl-PL', name: 'Polski' },
      { code: 'en', iso: 'en-US', name: 'English' },
    ],
    defaultLocale: 'pl',
    strategy: 'prefix_except_default',
  },

  build: {
    transpile: ['gsap'],
  },

  devtools: { enabled: false },
});
