import { defineHandler } from 'nuxt/server'
import { generateFeed } from '../utils/feed'

export default defineHandler(async(event) => {
  event.res.headers.set('Content-Type', 'application/json')

  return (await generateFeed(event)).json1()
})
