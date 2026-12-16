import { sounds } from '../config/site'

export function useSound() {
  function play(key: keyof typeof sounds) {
    const src = sounds[key]
    if (src) new Audio(src).play().catch(error => console.error(src, error))
  }

  return { play }
}
