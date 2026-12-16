<script setup lang="ts">
import type { Section } from '../../types'

defineProps<{ section: Extract<Section, { kind: 'cards' }> }>()
</script>

<template>
  <div class="projectList">
    <a v-for="(item, i) in section.items" :key="i" class="projectItem"
      :href="item.href" target="_blank" rel="noopener">
      <div class="projectItemLeft">
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
      </div>
      <div v-if="item.image" class="projectItemRight"><img :src="item.image" alt=""></div>
    </a>
  </div>
</template>
