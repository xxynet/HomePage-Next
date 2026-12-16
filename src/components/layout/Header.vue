<script setup lang="ts">
import type { Site } from '../../types'
import Icon from '../common/Icon.vue'
import RichText from '../common/RichText.vue'
import ThemeSwitch from '../ui/ThemeSwitch.vue'
import { useTheme } from '../../composables/useTheme'

const props = defineProps<Pick<Site, 'profile' | 'header' | 'theme'>>()
const open = defineModel<boolean>({ required: true })
const { mode, toggleTheme } = useTheme(props.theme)
</script>

<template>
  <header>
    <h1 class="welcome"><RichText :parts="header.welcome" /></h1>
    <div v-for="(line, i) in header.lines" :key="i" class="description"><RichText :parts="line" /></div>
    <div class="iconContainer">
      <a v-for="(link, i) in header.links" :key="i" :href="link.href" :title="link.label"
        :aria-label="link.label" :class="link.showLabel ? 'iconItemLong' : 'iconItem'"
        :style="{ '--hover': link.hover }" target="_blank" rel="noopener">
        <Icon :src="link.icon" /><span v-if="link.showLabel">{{ link.label }}</span>
      </a>
      <button v-if="profile" class="iconItem menu" :aria-label="profile.label"
        :aria-expanded="open" @click="open = !open"><Icon :src="profile.menuIcon" /></button>
      <ThemeSwitch v-if="theme.enabled" :actions="theme.actions" :mode="mode" @toggle="toggleTheme" />
    </div>
    <div v-if="header.banner" class="tanChiShe">
      <img :src="header.banner[mode]" :alt="header.banner.alt">
    </div>
  </header>
</template>
