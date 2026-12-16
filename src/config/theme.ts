import type { Site } from '../types'
import sun from '../assets/icons/sun.svg'
import moon from '../assets/icons/moon.svg'

export const theme: Site['theme'] = {
  defaultMode: "auto",
  nightStart: 20,
  nightEnd: 6,
  actions: {
    light: { icon: sun, label: "Switch to light mode" },
    dark: { icon: moon, label: "Switch to dark mode" },
  },
  enabled: true
}
