import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const useAnimations = () => {
  const animatedElements = ref<HTMLElement[]>([])

  const initScrollAnimations = () => {
    if (typeof window === 'undefined') return

    gsap.registerPlugin(ScrollTrigger)

    // Fade in animations
    gsap.utils.toArray('.animate-on-scroll').forEach((element) => {
      gsap.fromTo(
        element as HTMLElement,
        {
          opacity: 0,
          y: 50
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element as HTMLElement,
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })

    // Stagger animations for cards
    gsap.utils.toArray('.stagger-container').forEach((container) => {
      const items = (container as HTMLElement).querySelectorAll('.stagger-item')
      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: 60,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container as HTMLElement,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })

    // Liquid glass reveal
    gsap.utils.toArray('.glass-reveal').forEach((element) => {
      gsap.fromTo(
        element as HTMLElement,
        {
          opacity: 0,
          scale: 0.9,
          filter: 'blur(20px)'
        },
        {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element as HTMLElement,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })
  }

  const createLiquidAnimation = (element: HTMLElement) => {
    return gsap.to(element, {
      borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })
  }

  const createHeroAnimation = (elements: {
    title?: HTMLElement | null
    subtitle?: HTMLElement | null
    buttons?: HTMLElement | null
    image?: HTMLElement | null
  }) => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    if (elements.title) {
      tl.fromTo(
        elements.title,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1 }
      )
    }

    if (elements.subtitle) {
      tl.fromTo(
        elements.subtitle,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.5'
      )
    }

    if (elements.buttons) {
      tl.fromTo(
        elements.buttons,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.3'
      )
    }

    if (elements.image) {
      tl.fromTo(
        elements.image,
        { opacity: 0, scale: 0.9, x: 50 },
        { opacity: 1, scale: 1, x: 0, duration: 1 },
        '-=0.8'
      )
    }

    return tl
  }

  const cleanupAnimations = () => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  }

  onMounted(() => {
    initScrollAnimations()
  })

  onUnmounted(() => {
    cleanupAnimations()
  })

  return {
    animatedElements,
    initScrollAnimations,
    createLiquidAnimation,
    createHeroAnimation,
    cleanupAnimations
  }
}
