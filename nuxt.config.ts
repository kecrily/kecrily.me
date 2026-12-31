export default defineNuxtConfig({
  compatibilityDate: '2025-05-13',

  modules: ['@nuxt/content', '@unocss/nuxt'],
  app: { rootAttrs: { id: '_' }, buildAssetsDir: 'k' },

  nitro: {
    prerender: {
      routes: [
        '/feed.atom',
        '/feed.json',
        '/feed.xml',
        '/sitemap.xml'
      ]
    }
  },

  content: {
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        highlight: {
          theme: 'nord',
          langs: ['sh', 'json', 'ini']
        },
        rehypePlugins: {
          'rehype-img-size': { options: { dir: 'public' } },
          '@microflash/rehype-figure': {}
        }
      }
    }
  },

  experimental: {
    viewTransition: true,
    writeEarlyHints: true
  },

  devtools: {
    enabled: true
  }
})
