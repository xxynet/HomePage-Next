<script setup lang="ts">
import type { RichText as TextParts } from '../../types'
import RichText from '../common/RichText.vue'

defineProps<{ parts: TextParts }>()
</script>

<template>
  <footer><RichText :parts="parts" /></footer>
</template>
