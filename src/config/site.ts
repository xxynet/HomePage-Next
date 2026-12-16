import type { Site } from '../types'

export const meta: Site['meta'] = {
  lang: "en",
  title: "Hello, I'm Caleb",
  description: "Caleb's website",
  keywords: "XXY,Caleb,Personal_Website",
  favicon: "favicon.ico"
}

export const sounds: Site['sounds'] = {
  tab: "soundeffects/click.mp3",
  faq: "soundeffects/collapsible_open.mp3",
  light: "soundeffects/light-on.mp3",
  dark: "soundeffects/light-off.mp3"
}

export const footer: Site['footer'] = [
  "© 2024-2025 Caleb XXY | ",
  {
    text: "SourceCode",
    href: "https://github.com/xxynet/HomePage-Next"
  }
]
