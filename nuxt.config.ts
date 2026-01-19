// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/a11y',
    '@nuxt/ui',
    'nuxt-studio',
  ],
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  studio: {
    repository: {
      provider: 'github',
      owner: 'cnaallotey',
      repo: 'studio-example',
      branch: 'main'
    }
  }
})