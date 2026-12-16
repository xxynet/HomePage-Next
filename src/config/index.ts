import type { Site } from '../types'
import { meta, sounds, footer } from './site'
import { theme } from './theme'
import { profile, header } from './profile'
import { projects } from './projects'
import { intro } from './intro'
import { blog } from './blog'
import { faq } from './faq'

export const site: Site = {
  meta,
  theme,
  sounds,
  profile,
  header,
  tabs: [projects, intro, ...(blog.enabled ? [blog] : []), faq],
  footer,
}
