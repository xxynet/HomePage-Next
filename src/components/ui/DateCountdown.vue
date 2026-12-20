<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { calendarProgress } from './remainingDate'

const periods = ref(calendarProgress(new Date()))
let timer: number

function refresh() {
  window.clearTimeout(timer)
  const now = new Date()
  periods.value = calendarProgress(now)
  timer = window.setTimeout(refresh, 60_000 - now.getTime() % 60_000)
}

onMounted(() => {
  refresh()
  document.addEventListener('visibilitychange', refresh)
})
onUnmounted(() => {
  window.clearTimeout(timer)
  document.removeEventListener('visibilitychange', refresh)
})
</script>

<template>
  <section class="left-div countdown" aria-label="Time remaining">
    <div v-for="period in periods" :key="period.label">
      <div class="caption">
        <strong>{{ period.label }}</strong>
        <span>{{ period.left }} left</span>
      </div>
      <div class="track" role="progressbar" :aria-label="period.label + ' elapsed'"
        :aria-valuenow="Math.floor(period.progress * 100)">
        <div class="fill" :style="{ width: period.progress * 100 + '%' }"></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.countdown {
  display: grid;
  gap: 15px;
  padding: 16px;
}

.caption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 7px;
  font-size: 13px;
}

.caption span {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--project-item-left-text-color);
}

.track {
  height: 6px;
  border-radius: 6px;
  background: var(--panel-border-color);
}

.fill {
  height: 100%;
  border-radius: inherit;
  background: var(--gradient-start);
}

.countdown > :nth-child(2) .fill {
  background: var(--gradient-middle);
}

.countdown > :nth-child(3) .fill {
  background: var(--gradient-end);
}
</style>
