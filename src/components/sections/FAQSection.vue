<script setup lang="ts">
import { reactive, useId } from 'vue'
import type { Section } from '../../types'
import RichText from '../common/RichText.vue'
import { useSound } from '../../composables/useSound'

defineProps<{ section: Extract<Section, { kind: 'faq' }> }>()
const { play } = useSound()
const groupId = useId()
const expanded = reactive(new Set<number>())

function toggle(index: number) {
  if (expanded.has(index)) expanded.delete(index)
  else expanded.add(index)
  play('faq')
}
</script>

<template>
  <div class="faq-container">
    <div v-for="(item, i) in section.items" :key="i" class="faq-item">
      <button type="button" class="faq-question" :aria-expanded="expanded.has(i)"
        :aria-controls="`${groupId}-${i}`" @click="toggle(i)">
        <span>{{ item.question }}</span>
        <svg class="faq-arrow" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M7 10l5 5 5-5z"/>
        </svg>
      </button>
      <div :id="`${groupId}-${i}`" class="faq-answer" :inert="!expanded.has(i)">
        <div class="faq-body">
          <p><RichText :parts="item.answer" /></p>
        </div>
      </div>
    </div>
  </div>
</template>
