<script setup lang="ts">
import type { Site } from '../../types'
import DateCountdown from '../ui/DateCountdown.vue'
import Icon from '../common/Icon.vue'

defineProps<{ profile: NonNullable<Site['profile']> }>()
const open = defineModel<boolean>({ required: true })
</script>

<template>
  <aside class="left" :class="{ 'left-open': open }"
    :aria-label="profile.label" @click.self="open = false">
    <div class="left-main" :class="{ 'left-main-open': open }">
      <img v-if="profile.avatar" class="logo" :src="profile.avatar" alt="">
      <div v-if="profile.facts.length" class="left-div left-des">
        <div v-for="(fact, i) in profile.facts" :key="i" class="left-div-item">
          <Icon :src="fact.icon" />{{ fact.text }}
        </div>
      </div>
      <div v-if="profile.tags.length" class="left-div left-tag">
        <span v-for="(tag, i) in profile.tags" :key="i" class="left-tag-item">{{ tag }}</span>
      </div>
      <DateCountdown v-if="profile.countdown" />
      <div v-if="profile.timeline.length" class="left-div left-time">
        <ul id="line">
          <li v-for="(entry, i) in profile.timeline" :key="i">
            <div class="focus"></div>
            <div>{{ entry.date }}</div>
            <div>{{ entry.text }}</div>
          </li>
        </ul>
      </div>
    </div>
  </aside>
</template>
