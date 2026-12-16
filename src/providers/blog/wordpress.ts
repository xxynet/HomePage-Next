import type { BlogProvider } from './index'
import { parseHtml, webUrl } from './content'

interface WordPressPost {
  title: { rendered: string }
  link: string
  date?: string
  excerpt?: { rendered: string }
  _embedded?: { 'wp:featuredmedia'?: { source_url?: string }[] }
}

export const wordpress: BlogProvider = {
  pagination: 'server',
  requestUrl(settings, page) {
    const url = new URL(settings.source.url, document.baseURI)
    const fields = ['title', 'link']
    if (settings.showDate) fields.push('date')
    if (settings.showExcerpt) fields.push('excerpt')
    if (settings.showCover) {
      fields.push('_links', '_embedded')
      url.searchParams.set('_embed', 'wp:featuredmedia')
    }
    url.searchParams.set('_fields', fields.join(','))
    url.searchParams.set('page', String(page))
    url.searchParams.set('per_page', String(settings.pageSize))
    return url.href
  },
  async parse(response) {
    const posts: WordPressPost[] = await response.json()
    return {
      total: Number(response.headers.get('X-WP-TotalPages')) || 1,
      posts: posts.map(post => {
        const link = webUrl(post.link)
        if (!link) throw new Error('Invalid post URL')
        return {
          link,
          title: parseHtml(post.title.rendered).text,
          date: post.date?.slice(0, 10),
          excerpt: parseHtml(post.excerpt?.rendered ?? '').text,
          cover: webUrl(post._embedded?.['wp:featuredmedia']?.[0]?.source_url),
        }
      }),
    }
  },
}
