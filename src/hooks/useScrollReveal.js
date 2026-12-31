import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Fades + slides elements in as they enter the viewport.
 *
 * Tag any element with the `reveal` class (optionally a `reveal--*` variant and
 * a `--reveal-delay` custom property for staggering). On every route change this
 * finds the not-yet-revealed ones and watches them with a single
 * IntersectionObserver, adding `is-visible` the first time each scrolls into
 * view. Elements already on screen at load animate in right away.
 *
 * Note: by the owner's explicit request the animation plays regardless of
 * `prefers-reduced-motion`. Without IntersectionObserver support, everything is
 * shown immediately with no animation.
 */
export default function useScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.is-visible)'))
    if (els.length === 0) return

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
}
