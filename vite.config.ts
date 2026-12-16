import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { meta } from './src/config/site.ts'

const { title, description, keywords, lang, favicon } = meta
const escapeHtml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

export default defineConfig({
  base: './',
  plugins: [vue(), {
    name: 'site-metadata',
    transformIndexHtml(html) {
      return html.replace('<html>', '<html lang="' + escapeHtml(lang) + '">')
        .replace('</head>', [
          '<title>' + escapeHtml(title) + '</title>',
          '<meta name="description" content="' + escapeHtml(description) + '">',
          '<meta name="keywords" content="' + escapeHtml(keywords) + '">',
          '<link rel="icon" href="' + escapeHtml(favicon) + '">',
          '</head>',
        ].join('\n'))
    },
  }],
})
