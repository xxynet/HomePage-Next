<script setup lang="ts">
import { computed, ref } from 'vue'
import type { BlogSettings } from '../../types/content'
import { useBlog } from '../../composables/useBlog'

const props = defineProps<{ section: BlogSettings; active: boolean }>()
const { labels, openInNewTab } = props.section
const target = openInNewTab ? '_blank' : '_self'
const { page, data, loading, failed, retry } = useBlog(props.section, () => props.active)
const list = ref<HTMLElement>()

const pageNumbers = computed(() => {
  const total = data.value?.total ?? 0
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const current = page.value
  if (current <= 4) return [1, 2, 3, 4, 5, null, total]
  if (current >= total - 3) return [1, null, total - 4, total - 3, total - 2, total - 1, total]
  return [1, null, current - 1, current, current + 1, null, total]
})

function changePage(destination: number) {
  page.value = destination
  list.value?.focus({ preventScroll: true })
  list.value?.scrollIntoView({ block: 'start' })
}
</script>

<template>
  <div ref="list" class="blog" tabindex="-1" :aria-busy="loading">
    <div v-if="failed" class="notice" role="status">
      {{ data ? labels.stale : labels.error }}
      <button @click="retry">{{ labels.retry }}</button>
    </div>
    <template v-if="data">
      <p v-if="!data.posts.length" role="status">{{ labels.empty }}</p>
      <a v-for="post in data.posts" :key="post.link" class="post" :href="post.link"
        :target="target" rel="noopener noreferrer">
        <img v-if="section.showCover && post.cover" :src="post.cover" alt="" loading="lazy" />
        <div>
          <time v-if="section.showDate && post.date" :datetime="post.date">{{ post.date }}</time>
          <h3>{{ post.title || labels.untitled }}</h3>
          <p v-if="section.showExcerpt && post.excerpt">{{ post.excerpt }}</p>
        </div>
      </a>
    </template>
    <div v-else-if="loading" role="status" :aria-label="labels.loading">
      <div v-for="n in Math.min(section.pageSize, 3)" :key="n" class="skeleton" aria-hidden="true"></div>
    </div>
    <nav v-if="page > 1 || (data && data.total > 1)" class="pages">
      <button :disabled="page === 1 || loading" @click="changePage(page - 1)">{{ labels.previous }}</button>
      <div v-if="data" class="numbers">
        <template v-for="(number, index) in pageNumbers" :key="index">
          <span v-if="number === null" aria-hidden="true">…</span>
          <button v-else :disabled="loading || page === number"
            :aria-current="page === number ? 'page' : undefined"
            :aria-label="labels.page.replace('{page}', String(number)).replace('{total}', String(data.total))"
            @click="changePage(number)">{{ number }}</button>
        </template>
      </div>
      <button :disabled="!data || page >= data.total || loading" @click="changePage(page + 1)">{{ labels.next }}</button>
    </nav>
    <a v-if="labels.visit && section.url" class="visit" :href="section.url" :target="target"
      rel="noopener noreferrer">{{ labels.visit }}</a>
  </div>
</template>

<style scoped>
.blog {
  display: grid;
  gap: 12px;
  scroll-margin-top: 20px;
  outline: none;
}
a.post, .skeleton, button {
  background: var(--project-item-bg-color);
  border: 1px solid var(--panel-border-color);
  border-radius: 14px;
}
a.post {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 20px;
}
.post:hover, button:enabled:hover { background: var(--project-item-hover-color); }
.post img { width: 24%; aspect-ratio: 4/3; object-fit: cover; border-radius: 10px; }
.post h3 { font-size: 17px; line-height: 1.5; }
.post time, .post p { color: var(--project-item-left-text-color); }
.post time { display: block; font-size: 13px; margin-bottom: 4px; }
.post p {
  margin-top: 6px;
  font-size: 14px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.notice, .pages { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 12px; }
button { padding: 10px 16px; font-size: 14px; }
button:disabled { opacity: .5; cursor: default; }
.numbers { display: flex; align-items: center; justify-content: center; gap: 6px; flex-wrap: wrap; }
.numbers button { min-width: 38px; padding-inline: 8px; font-variant-numeric: tabular-nums; }
.numbers [aria-current="page"] { opacity: 1; background: var(--purple-text-color); color: white; }
@media (max-width: 640px) {
  .numbers { order: -1; flex-basis: 100%; gap: 4px; }
  .numbers button { min-width: 34px; padding-inline: 5px; }
}
a.visit { justify-self: center; margin: 8px; color: var(--purple-text-color); }
.visit:hover { text-decoration: underline; }
.skeleton { height: 120px; margin-bottom: 12px; }
@media (prefers-reduced-motion: no-preference) {
  .skeleton { animation: pulse 1s ease-in-out infinite alternate; }
}
@keyframes pulse { to { opacity: .45; } }
@media (max-width: 540px) {
  a.post { flex-direction: column; align-items: stretch; padding: 14px; }
  .post img { width: 100%; aspect-ratio: 2/1; }
}
</style>
