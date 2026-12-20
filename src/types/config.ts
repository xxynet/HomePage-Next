import type { RichText, Tab } from './content'

export type Mode = 'light' | 'dark'

export interface Site {
  meta: { lang: string; title: string; description: string; keywords: string; favicon: string }
  theme: {
    enabled: boolean
    actions: Record<Mode, { icon: string; label: string }>
    defaultMode: Mode | 'auto'
    nightStart: number
    nightEnd: number
  }
  sounds: Partial<Record<Mode | 'tab' | 'faq', string>>
  profile?: {
    avatar: string
    label: string
    menuIcon: string
    facts: { icon: string; text: string }[]
    countdown?: boolean
    tags: string[]
    timeline: { date: string; text: string }[]
  }
  header: {
    welcome: RichText
    lines: RichText[]
    links: { label: string; icon: string; href: string; showLabel?: boolean; hover?: string }[]
    banner?: Record<Mode, string> & { alt: string }
  }
  tabs: Tab[]
  footer: RichText
}
