import { computed, ref, watch } from 'vue'
import type { BlogSettings } from '../types/content'
import { providers, type BlogResult } from '../providers/blog'
import { webUrl } from '../providers/blog/content'

interface SavedResult extends BlogResult {
  saved: number
}

function readCache(key: string): SavedResult | undefined {
  try {
    const value: SavedResult = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (Number.isFinite(value?.saved) && Number.isInteger(value.total) && value.total > 0 &&
      Array.isArray(value.posts) && value.posts.every(post =>
        webUrl(post.link) && (!post.cover || webUrl(post.cover))
      )) return value
  } catch {
    // Storage may be unavailable or contain invalid JSON.
  }
}

export function useBlog(settings: BlogSettings, active: () => boolean) {
  const page = ref(1)
  const provider = providers[settings.source.type]
  const local = provider.pagination === 'local'
  const requestPage = computed(() => local ? 1 : page.value)
  const result = ref<SavedResult>()
  const data = computed(() => {
    if (!local || !result.value) return result.value
    const start = (page.value - 1) * settings.pageSize
    return {
      total: result.value.total,
      posts: result.value.posts.slice(start, start + settings.pageSize),
    }
  })
  function display(value: SavedResult) {
    if (local) page.value = Math.min(page.value, value.total)
    result.value = value
  }
  const loading = ref(false)
  const failed = ref(false)
  const refresh = ref(0)

  watch([active, requestPage, refresh], async ([visible, current], _, onCleanup) => {
    if (!visible) return
    const controller = new AbortController()
    onCleanup(() => controller.abort())
    failed.value = false
    loading.value = false
    result.value = undefined
    let timer: number | undefined
    try {
      const url = provider.requestUrl(settings, current)
      const key = ['homepage-blog', settings.source.type, settings.pageSize, url].join(':')
      if (settings.cacheDuration > 0) {
        const cached = readCache(key)
        if (cached) {
          display(cached)
          if (Date.now() - cached.saved < settings.cacheDuration * 1000) return
        }
      }
      loading.value = true
      timer = window.setTimeout(() => controller.abort('timeout'), settings.timeoutMs)
      const response = await fetch(url, { signal: controller.signal })
      if (!response.ok) throw new Error('Blog HTTP ' + response.status)
      const parsed = await provider.parse(response, settings)
      if (controller.signal.aborted) return
      const saved = { ...parsed, saved: Date.now() }
      display(saved)
      if (settings.cacheDuration > 0) {
        try {
          localStorage.setItem(key, JSON.stringify(saved))
        } catch {
          // Keep the response visible even when storage is full.
        }
      }
    } catch {
      if (!controller.signal.aborted || controller.signal.reason === 'timeout') failed.value = true
    } finally {
      clearTimeout(timer)
      if (!controller.signal.aborted || controller.signal.reason === 'timeout') loading.value = false
    }
  }, { immediate: true })

  return { page, data, loading, failed, retry: () => refresh.value++ }
}
