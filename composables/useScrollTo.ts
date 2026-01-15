import { gsap } from 'gsap'

export const useScrollTo = () => {
  const scrollToSection = (sectionId: string) => {
    if (typeof window === 'undefined') return

    const element = document.getElementById(sectionId)
    if (!element) return

    const navbarHeight = 80
    
    // Calcular distancia para ajustar velocidad
    const currentScroll = window.scrollY
    const targetScroll = element.getBoundingClientRect().top + currentScroll - navbarHeight
    const distance = Math.abs(targetScroll - currentScroll)
    
    // Duración dinámica: más corta para distancias pequeñas, máximo 0.6s
    const duration = Math.min(0.6, Math.max(0.3, distance / 3000))

    gsap.to(window, {
      duration: duration,
      scrollTo: {
        y: element,
        offsetY: navbarHeight,
        autoKill: false
      },
      ease: 'power4.out'
    })
  }

  return {
    scrollToSection
  }
}
