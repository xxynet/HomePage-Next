<script setup lang="ts">
import type { Section } from '../../types'
import RichText from '../common/RichText.vue'

defineProps<{ section: Extract<Section, { kind: 'article' }> }>()
</script>

<template>
  <article class="intro-content">
    <template v-for="(block, i) in section.blocks" :key="i">
      <ul v-if="block.kind === 'list'" class="intro-ul">
        <li v-for="(line, j) in block.items" :key="j"><RichText :parts="line" /></li>
      </ul>
      <h3 v-else-if="block.kind === 'heading'"><RichText :parts="block.text" /></h3>
      <p v-else><RichText :parts="block.text" /></p>
    </template>
  </article>
</template>
