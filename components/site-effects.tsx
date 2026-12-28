'use client'

import { useEffect, useRef } from 'react'

const TILT = '.project-card, .achievement-card, .experience-card, .drone-visual, .synveq-hub'
const MAGNETIC = '.primary-cta, .connect-link, .synveq-explore'
const REVEAL = [
  '.about-grid h2', '.about-copy > *', '.about-traits > div', '.projects-heading > *',
  '.intro-copy > h1', '.intro-copy > p', '.synveq-intro > h2', '.synveq-intro > p',
  '.achievements-intro > *', '.contact-content > h2',
].join(',')

// Page-wide pointer and scroll effects. They only set CSS variables and data attributes;
// the look itself is in the "fx-" block at the end of globals.css.
export function SiteEffects() {
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    const cleanups: (() => void)[] = []
    const listen = (target: EventTarget, type: string, handler: EventListener) => {
      target.addEventListener(type, handler, { passive: true })
      cleanups.push(() => target.removeEventListener(type, handler))
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.setAttribute('data-fx-reveal', 'in')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px' })
    const revealed = [...document.querySelectorAll<HTMLElement>(REVEAL)]
    for (const element of revealed) {
      // Leave anything the visitor can already see (or has scrolled past) alone.
      if (element.getBoundingClientRect().top < window.innerHeight) continue
      element.style.setProperty('--fx-order', String([...element.parentElement!.children].indexOf(element)))
      element.setAttribute('data-fx-reveal', 'out')
      observer.observe(element)
    }
    cleanups.push(() => {
      observer.disconnect()
      revealed.forEach((element) => element.removeAttribute('data-fx-reveal'))
    })

    const updateProgress = () => progressRef.current?.style.setProperty('--fx-progress', String(window.scrollY / Math.max(1, root.scrollHeight - window.innerHeight)))
    updateProgress()
    listen(window, 'scroll', updateProgress)
    listen(window, 'resize', updateProgress)

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let tilted: HTMLElement | null = null
      let pulled: HTMLElement | null = null
      const release = (element: HTMLElement | null) => {
        element?.removeAttribute('data-fx-active')
        for (const name of ['--fx-x', '--fx-y', '--fx-angle', '--fx-pull']) element?.style.removeProperty(name)
      }
      listen(document, 'pointermove', ((event: globalThis.PointerEvent) => {
        const target = event.target instanceof Element ? event.target : null
        const card = target?.closest<HTMLElement>(TILT) ?? null
        if (card !== tilted) { release(tilted); tilted = card }
        if (card) {
          const box = card.getBoundingClientRect()
          const x = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width))
          const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height))
          // Wide cards tilt less, so their edges never swing far.
          const strength = Math.min(7, 2600 / box.width)
          const [ax, ay] = [0.5 - y, x - 0.5]
          card.style.setProperty('--fx-x', `${x * 100}%`)
          card.style.setProperty('--fx-y', `${y * 100}%`)
          card.style.setProperty('--fx-angle', `${ax.toFixed(3)} ${ay.toFixed(3)} 0.0001 ${(Math.hypot(ax, ay) * 2 * strength).toFixed(2)}deg`)
          card.setAttribute('data-fx-active', '')
        }
        const button = target?.closest<HTMLElement>(MAGNETIC) ?? null
        if (button !== pulled) { release(pulled); pulled = button }
        if (button) {
          const box = button.getBoundingClientRect()
          button.style.setProperty('--fx-pull', `${((event.clientX - box.left - box.width / 2) * 0.12).toFixed(1)}px ${((event.clientY - box.top - box.height / 2) * 0.2).toFixed(1)}px`)
        }
      }) as EventListener)
      listen(root, 'pointerleave', () => { release(tilted); release(pulled); tilted = pulled = null })
    }

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  return <div ref={progressRef} className="fx-progress" aria-hidden="true" />
}
