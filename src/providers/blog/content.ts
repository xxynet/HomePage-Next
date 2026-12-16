export function webUrl(value?: string, base?: string) {
  if (!value?.trim()) return
  try {
    const url = new URL(value.trim(), base)
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href
  } catch {
    return undefined
  }
}

export function parseHtml(html: string) {
  const template = document.createElement('template')
  template.innerHTML = html
  template.content.querySelectorAll('script, style').forEach(node => node.remove())
  return {
    text: template.content.textContent?.trim() ?? '',
    image: template.content.querySelector('img[src]')?.getAttribute('src') ?? undefined,
  }
}
