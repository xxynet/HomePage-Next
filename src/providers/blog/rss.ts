import type { BlogPost, BlogProvider } from './index'
import { parseHtml, webUrl } from './content'

function dateOnly(value: string) {
  const timestamp = Date.parse(value)
  if (Number.isFinite(timestamp)) return new Date(timestamp).toISOString().slice(0, 10)
}

function xmlBase(element: Element, responseUrl: string) {
  const bases: string[] = []
  for (let node: Element | null = element; node; node = node.parentElement) {
    const base = node.getAttributeNS('http://www.w3.org/XML/1998/namespace', 'base')
    if (base) bases.push(base)
  }
  return bases.reduceRight((parent, base) => webUrl(base, parent) ?? parent, responseUrl)
}

function atomText(element?: Element) {
  const text = element?.textContent?.trim() ?? ''
  const type = element?.getAttribute('type')
  if (type === 'html' || type === 'text/html') return parseHtml(text)
  const image = type === 'xhtml' ? element?.querySelector('img[src]')?.getAttribute('src') : undefined
  return { text, image: image ?? undefined }
}

function imageUrl(element: Element | undefined, base: string) {
  if (!element) return
  const value = element.getAttribute('url') || element.getAttribute('href')
  return webUrl(value ?? undefined, xmlBase(element, base))
}

function parseItem(item: Element, base: string): BlogPost | undefined {
  const children = Array.from(item.children)
  const text = (name: string) => children.find(node => node.localName === name)?.textContent?.trim() ?? ''
  const alternate = children.find(node => node.localName === 'link' &&
    (!node.hasAttribute('rel') || node.getAttribute('rel') === 'alternate'))
  const linkBase = alternate ? xmlBase(alternate, base) : base
  const link = webUrl(alternate?.getAttribute('href') || alternate?.textContent || '', linkBase)
    ?? webUrl(text('guid'))
  if (!link) return

  const atom = item.localName === 'entry'
  const field = (name: string) => children.find(node =>
    node.localName === name && node.namespaceURI === item.namespaceURI)
  const title = atom ? atomText(field('title')).text : text('title')
  const description = atom ? atomText(field('summary')) : parseHtml(text('description') || text('summary'))
  const content = atom ? atomText(field('content')) : parseHtml(text('encoded') || text('content'))
  const media = children.find(node =>
    (node.localName === 'thumbnail' || node.localName === 'content') && node.hasAttribute('url') &&
    (!node.hasAttribute('medium') || node.getAttribute('medium') === 'image') &&
    (!node.hasAttribute('type') || node.getAttribute('type')?.startsWith('image/')))
  const enclosure = children.find(node =>
    (node.localName === 'enclosure' || node.getAttribute('rel') === 'enclosure') &&
    node.getAttribute('type')?.startsWith('image/'))

  return {
    title,
    link,
    date: dateOnly(text('pubDate') || text('published') || text('updated') || text('date')),
    excerpt: description.text || content.text.slice(0, 300),
    cover: imageUrl(media, base) ?? imageUrl(enclosure, base) ??
      webUrl(description.image || content.image, link),
  }
}

export const rss: BlogProvider = {
  pagination: 'local',
  requestUrl: settings => new URL(settings.source.url, document.baseURI).href,
  async parse(response, settings) {
    const xml = new DOMParser().parseFromString(await response.text(), 'application/xml')
    const root = xml.documentElement
    const atom = root.localName === 'feed'
    if (xml.querySelector('parsererror') || (!atom && !root.querySelector('channel'))) {
      throw new Error('Invalid RSS or Atom feed')
    }
    const posts: BlogPost[] = []
    for (const item of Array.from(root.getElementsByTagNameNS('*', atom ? 'entry' : 'item'))) {
      const post = parseItem(item, response.url)
      if (post) posts.push(post)
    }
    return { posts, total: Math.max(1, Math.ceil(posts.length / settings.pageSize)) }
  },
}
