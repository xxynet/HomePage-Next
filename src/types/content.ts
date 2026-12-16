export type RichText = Array<string | {
  text: string
  href?: string
  style?: 'gradient' | 'accent' | 'badge' | 'highlight'
}>

type Block =
  | { kind: 'list'; items: RichText[] }
  | { kind: 'paragraph' | 'heading'; text: RichText }

export type Section = { title: string; icon?: string } & (
  | { kind: 'cards'; items: { title: string; description: string; href: string; image?: string }[] }
  | { kind: 'image'; desktop: string; mobile?: string }
  | { kind: 'article'; blocks: Block[] }
  | { kind: 'faq'; items: { question: string; answer: RichText }[] }
)


export interface Tab {
  label: string
  sections: Section[]
}
