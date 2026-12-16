<script setup lang="ts">
defineProps<{ src: string }>()
</script>

<template>
  <span aria-hidden="true" class="glyph" :style="{ maskImage: 'url(' + JSON.stringify(src) + ')' }"></span>
</template>

<style scoped>
.glyph {
  display: inline-block;
  flex: none;
  width: 1em;
  height: 1em;
  background: currentColor;
  mask: center / contain no-repeat;
}
</style>
