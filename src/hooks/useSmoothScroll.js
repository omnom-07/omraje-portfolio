import { createContext, useContext } from 'react'

export const SmoothScrollContext = createContext({
  scrollTo: () => {},
  lock: () => {},
  unlock: () => {},
  isReducedMotion: false,
})

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}
