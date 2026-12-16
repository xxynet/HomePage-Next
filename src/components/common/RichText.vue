<script setup lang="ts">
import type { RichText } from '../../types'

defineProps<{ parts: RichText }>()
const classes = {
  gradient: 'gradientText',
  accent: 'purpleText',
  badge: 'purpleText textBackground',
  highlight: 'highlight-text',
}
</script>

<template>
  <template v-for="(part, i) in parts" :key="i">
    <template v-if="typeof part === 'string'">{{ part }}</template>
    <a v-else-if="part.href" :href="part.href" target="_blank" rel="noopener" class="highlight-link">{{ part.text }}</a>
    <span v-else :class="part.style && classes[part.style]">{{ part.text }}</span>
  </template>
</template>
