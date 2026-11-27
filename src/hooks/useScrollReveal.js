import { useRef } from 'react'
import { useInView } from 'react-intersection-observer'

/**
 * Returns [ref, inView] using react-intersection-observer.
 * triggerOnce: true means the animation fires once and stays visible.
 */
export function useScrollReveal(options = {}) {
  const { threshold = 0.15, triggerOnce = true, rootMargin = '0px 0px -60px 0px' } = options
  return useInView({ threshold, triggerOnce, rootMargin })
}
