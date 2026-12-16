<script setup lang="ts">
import type { Tab } from '../../types'
import { useSound } from '../../composables/useSound'

defineProps<{ tabs: Tab[] }>()
const active = defineModel<number>({ required: true })
const { play } = useSound()
</script>

<template>
  <nav v-if="tabs.length > 1" class="button-container">
    <button v-for="(tab, i) in tabs" :key="i" class="tab-button"
      :class="{ 'but-active': active === i }" :aria-pressed="active === i"
      @click="active = i; play('tab')">{{ tab.label }}</button>
  </nav>
</template>
