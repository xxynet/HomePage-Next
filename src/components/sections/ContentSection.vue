<script setup lang="ts">
import type { Section } from '../../types'
import Icon from '../common/Icon.vue'
import ProjectSection from './ProjectSection.vue'
import ImageSection from './ImageSection.vue'
import ArticleSection from './ArticleSection.vue'
import FAQSection from './FAQSection.vue'

defineProps<{ section: Section }>()
</script>

<template>
  <section>
    <h2 v-if="section.title" class="title">
      <Icon v-if="section.icon" :src="section.icon" />{{ section.title }}
    </h2>
    <ProjectSection v-if="section.kind === 'cards'" :section="section" />
    <ImageSection v-else-if="section.kind === 'image'" :section="section" />
    <ArticleSection v-else-if="section.kind === 'article'" :section="section" />
    <FAQSection v-else :section="section" />
  </section>
</template>
