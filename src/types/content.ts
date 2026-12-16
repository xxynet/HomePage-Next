export type RichText = Array<string | {
  text: string
  href?: string
  style?: 'gradient' | 'accent' | 'badge' | 'highlight'
}>

type Block =
  | { kind: 'list'; items: RichText[] }
  | { kind: 'paragraph' | 'heading'; text: RichText }

export interface BlogSettings {
  kind: 'blog'
  url: string
  source: { type: 'wordpress' | 'rss'; url: string }
  pageSize: number
  cacheDuration: number
  timeoutMs: number
  showDate: boolean
  showExcerpt: boolean
  showCover: boolean
  openInNewTab: boolean
  labels: Record<
    'visit' | 'loading' | 'empty' | 'error' | 'stale' | 'retry' |
    'untitled' | 'previous' | 'next' | 'page', string
  >
}

export type Section = { title: string; icon?: string } & (
  | BlogSettings
  | { kind: 'cards'; items: { title: string; description: string; href: string; image?: string }[] }
  | { kind: 'image'; desktop: string; mobile?: string }
  | { kind: 'article'; blocks: Block[] }
  | { kind: 'faq'; items: { question: string; answer: RichText }[] }
)


export interface Tab {
  label: string
  sections: Section[]
}
