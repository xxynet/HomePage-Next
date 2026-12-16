import { ref, watchEffect } from 'vue'
import type { Mode, Site } from '../types'
import { useSound } from './useSound'

function initialMode(theme: Site['theme']): Mode {
  const { defaultMode, nightStart, nightEnd, enabled } = theme
  const saved = localStorage.getItem('homepage-theme')
  if (enabled && (saved === 'dark' || saved === 'light')) return saved
  if (defaultMode !== 'auto') return defaultMode
  const hour = new Date().getHours()
  const night = nightStart > nightEnd
    ? hour >= nightStart || hour < nightEnd
    : hour >= nightStart && hour < nightEnd
  return night ? 'dark' : 'light'
}

export function useTheme(theme: Site['theme']) {
  const mode = ref(initialMode(theme))
  const { play } = useSound()
  watchEffect(() => { document.documentElement.dataset.theme = mode.value })

  function toggleTheme() {
    mode.value = mode.value === 'light' ? 'dark' : 'light'
    localStorage.setItem('homepage-theme', mode.value)
    play(mode.value)
  }

  return { mode, toggleTheme }
}
