<script setup lang="ts">
import type { Section } from '../../types'
import Icon from '../common/Icon.vue'
import ProjectSection from './ProjectSection.vue'
import ImageSection from './ImageSection.vue'
import ArticleSection from './ArticleSection.vue'
import BlogSection from './BlogSection.vue'
import FAQSection from './FAQSection.vue'

defineProps<{ section: Section; active: boolean }>()
</script>

<template>
  <section>
    <h2 v-if="section.title" class="title">
      <Icon v-if="section.icon" :src="section.icon" />{{ section.title }}
    </h2>
    <ProjectSection v-if="section.kind === 'cards'" :section="section" />
    <ImageSection v-else-if="section.kind === 'image'" :section="section" />
    <ArticleSection v-else-if="section.kind === 'article'" :section="section" />
    <BlogSection v-else-if="section.kind === 'blog'" :section="section" :active="active" />
    <FAQSection v-else :section="section" />
  </section>
</template>
