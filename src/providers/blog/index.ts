import { wordpress } from './wordpress'
import { rss } from './rss'
import type { BlogSettings } from '../../types/content'

export interface BlogPost {
  title: string
  link: string
  date?: string
  excerpt?: string
  cover?: string
}

export interface BlogResult {
  posts: BlogPost[]
  total: number
}

export interface BlogProvider {
  pagination: 'server' | 'local'
  requestUrl(settings: BlogSettings, page: number): string
  parse(response: Response, settings: BlogSettings): Promise<BlogResult>
}

export const providers: Record<BlogSettings['source']['type'], BlogProvider> = {
  wordpress,
  rss,
}
