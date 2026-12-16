<script setup lang="ts">
import type { Section } from '../../types'

defineProps<{ section: Extract<Section, { kind: 'image' }> }>()
</script>

<template>
  <picture class="skill">
    <source v-if="section.mobile" media="(max-width: 800px)" :srcset="section.mobile">
    <img :src="section.desktop" :alt="section.title">
  </picture>
</template>
