import type { Tab } from '../types'
import blogIcon from '../assets/icons/blog.svg'

export const blog: Tab & { enabled: boolean } = {
  enabled: true,
  label: 'Blog',
  sections: [
    {
      kind: 'blog',
      title: 'Latest posts',
      icon: blogIcon,
      url: 'https://blog.xuxiny.top',
      source: {
        type: 'wordpress',
        url: 'https://blog.xuxiny.top/index.php/wp-json/wp/v2/posts',
      },
      pageSize: 10,
      cacheDuration: 1800, // seconds, 0 disables caching
      timeoutMs: 10000,
      showDate: true,
      showExcerpt: true,
      showCover: true,
      openInNewTab: true,
      labels: {
        visit: 'Visit blog',
        loading: 'Loading posts…',
        empty: 'No posts yet.',
        error: 'Could not load posts.',
        stale: 'Could not refresh posts. Showing saved posts.',
        retry: 'Retry',
        untitled: 'Untitled',
        previous: 'Previous',
        next: 'Next',
        page: '{page} / {total}',
      },
    },
  ],
}
