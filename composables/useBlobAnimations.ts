import { onMounted, onUnmounted, type Ref } from 'vue'

export function useBlobAnimations(blobRefs: Ref<HTMLElement | null>[]) {
  let animations: any[] = []

  onMounted(() => {
    if (typeof window === 'undefined') return
    
    const { gsap } = useNuxtApp().$gsap as any
    if (!gsap) return

    blobRefs.forEach((blobRef, index) => {
      if (!blobRef.value) return

      // Random parameters for each blob
      const duration = 6 + Math.random() * 4 // 6-10 seconds
      const xRange = 30 + Math.random() * 40 // 30-70px
      const yRange = 20 + Math.random() * 30 // 20-50px
      const scaleRange = 0.1 + Math.random() * 0.15 // 0.1-0.25
      const delay = index * 0.5 // Stagger start

      // Create floating animation
      const tl = gsap.timeline({
        repeat: -1,
        yoyo: true,
        delay
      })

      tl.to(blobRef.value, {
        x: `+=${xRange}`,
        y: `-=${yRange}`,
        scale: 1 + scaleRange,
        duration: duration / 2,
        ease: 'sine.inOut'
      })
      .to(blobRef.value, {
        x: `-=${xRange * 0.7}`,
        y: `+=${yRange * 1.2}`,
        scale: 1 - scaleRange * 0.5,
        duration: duration / 2,
        ease: 'sine.inOut'
      })

      animations.push(tl)
    })
  })

  onUnmounted(() => {
    animations.forEach(anim => anim?.kill())
    animations = []
  })
}
