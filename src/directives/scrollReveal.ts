import type { Directive } from 'vue'

type ScrollRevealElement = HTMLElement & {
  __scrollRevealObserver?: IntersectionObserver
}

const scrollReveal: Directive<ScrollRevealElement, unknown> = {
  mounted(el) {
    el.classList.add('opacity-0', 'translate-y-6', 'transition-all', 'duration-700')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            el.classList.add('opacity-100', 'translate-y-0')
            el.classList.remove('opacity-0', 'translate-y-6')
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    el.__scrollRevealObserver = observer
  },
  unmounted(el) {
    el.__scrollRevealObserver?.disconnect()
  },
}

export default scrollReveal
