import { queryCollection } from '@nuxt/content/server'
import { defineHandler } from 'nuxt/server'
import { SitemapStream, streamToPromise } from 'sitemap'
import { site } from '~/composables'

export default defineHandler(async(event) => {
  const routes = await queryCollection(event, 'posts').select('path').all()
  const sitemap = new SitemapStream({ hostname: site.canonical })

  sitemap.write({ url: '/', changefreq: 'daily' })

  for (const route of routes)
    sitemap.write({ url: route.path, changefreq: 'monthly' })

  sitemap.end()

  event.res.headers.set('Content-Type', 'application/xml')

  return streamToPromise(sitemap)
})
