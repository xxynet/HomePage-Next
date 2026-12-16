<script setup lang="ts">
import { computed } from 'vue'
import type { Mode, Site } from '../../types'
import Icon from '../common/Icon.vue'

const props = defineProps<{ mode: Mode; actions: Site['theme']['actions'] }>()
const emit = defineEmits<{ toggle: [] }>()
const action = computed(() => props.actions[props.mode === 'dark' ? 'light' : 'dark'])
</script>

<template>
  <button type="button" class="iconItem" :title="action.label"
    :aria-label="action.label" @click="emit('toggle')">
    <Icon :src="action.icon" />
  </button>
</template>
