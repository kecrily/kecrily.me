import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    posts: defineCollection({
      type: 'page',
      source: 'post/**/*.md',
      schema: z.object({
        date: z.string(),
        tags: z.array(z.string()).optional(),
        cover: z.string().optional()
      })
    })
  }
})
