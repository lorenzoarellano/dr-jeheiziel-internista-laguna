<template>
  <section
    id="inicio"
    class="relative min-h-screen flex items-center pt-24 lg:pt-32 pb-16 overflow-hidden"
  >
    <!-- Background Gradient with Primary Color -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary via-primary-600 to-primary-700"></div>
    
    <!-- Overlay for depth -->
    <div class="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-white/5"></div>
    
    <!-- Background Elements -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="liquid-blob w-[500px] h-[500px] bg-secondary/20 top-20 -right-64"></div>
      <div class="liquid-blob w-[400px] h-[400px] bg-accent/15 bottom-20 -left-48 animate-delay-500"></div>
      <div class="liquid-blob w-[300px] h-[300px] bg-white/10 top-1/2 left-1/3"></div>
    </div>

    <div class="container mx-auto px-4 lg:px-8 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- Content -->
        <div ref="contentRef" class="text-center lg:text-left">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/90 backdrop-blur-sm font-medium text-sm mb-6 animate-fade-in">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <span>Médico Internista Certificado</span>
          </div>

          <h1 ref="titleRef" class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
            <strong>Dr. Jeheiziel Palacios Quiñonez</strong>
            <span class="block text-2xl md:text-3xl lg:text-4xl font-semibold text-secondary mt-3">
              Medicina Interna
            </span>
          </h1>

          <p ref="subtitleRef" class="text-lg md:text-xl text-white/85 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            <strong>Médico Internista en Torreón y Gómez Palacio</strong>. 
            Le ofrezco <strong>atención médica integral y personalizada</strong>, 
            enfocada en el <strong>control y manejo de enfermedades crónicas</strong>. 
            Mi compromiso es brindarle un ambiente cálido y acogedor, utilizando los 
            <strong>últimos avances en medicina interna</strong> para cuidar su salud.
          </p>

          <!-- Agendar cita -->
          <div ref="buttonsRef" class="space-y-3">
            <p class="text-sm font-semibold text-white/80 text-center lg:text-left">Agendar cita:</p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/526181840889?text=Hola%20Dr.%20Jeheiziel,%20me%20gustaría%20agendar%20una%20cita"
                target="_blank"
                rel="noopener noreferrer"
                class="bg-secondary hover:bg-secondary/90 text-white rounded-xl inline-flex items-center justify-center gap-3 px-6 py-3 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                618 184 0889
              </a>

              <a
                href="https://wa.me/528147009233?text=Hola%20Dr.%20Jeheiziel,%20me%20gustaría%20agendar%20una%20cita"
                target="_blank"
                rel="noopener noreferrer"
                class="bg-accent hover:bg-accent/90 text-white rounded-xl inline-flex items-center justify-center gap-3 px-6 py-3 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                814 700 9233
              </a>
            </div>
          </div>

          <!-- Trust Badges -->
          <div class="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-10 pt-8 border-t border-white/20">
            <div class="flex items-center gap-2 text-sm text-white/90">
              <svg class="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span><strong>Certificado CMIM</strong></span>
            </div>
            <div class="flex items-center gap-2 text-sm text-white/90">
              <svg class="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span><strong>Amplia Experiencia</strong></span>
            </div>
            <div class="flex items-center gap-2 text-sm text-white/90">
              <svg class="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span><strong>Región Laguna</strong></span>
            </div>
          </div>
        </div>

        <!-- Image -->
        <div ref="imageRef" class="relative">
          <img
            src="/hero.webp"
            alt="Dr. Jeheiziel Palacios Quiñonez - Médico Internista especializado en la Región Laguna, Torreón y Gómez Palacio"
            width="600"
            height="700"
            class="w-full h-auto object-contain mask-fade-bottom-left"
            loading="eager"
          />
          
          <!-- Floating Badge -->
          <div class="absolute -bottom-4 -left-4 lg:-left-8 bg-white/95 backdrop-blur-xl rounded-2xl py-4 px-6 shadow-xl animate-float border border-white/50">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center">
                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <div>
                <p class="text-sm font-bold text-primary">Atención Integral</p>
                <p class="text-xs text-primary/70">Torreón y Gómez Palacio</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="scroll-indicator hidden lg:block">
      <button
        class="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
        aria-label="Desplazarse hacia abajo"
        @click="scrollToAbout"
      >
        <span class="text-xs font-medium">Descubre más</span>
        <svg class="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
        </svg>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { useScrollTo } from '~/composables/useScrollTo'

const { scrollToSection } = useScrollTo()

const contentRef = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const subtitleRef = ref<HTMLElement | null>(null)
const buttonsRef = ref<HTMLElement | null>(null)
const imageRef = ref<HTMLElement | null>(null)

const scrollToAbout = () => {
  scrollToSection('acerca-de')
}

onMounted(() => {
  if (typeof window === 'undefined') return

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  if (titleRef.value) {
    tl.fromTo(
      titleRef.value,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1 }
    )
  }

  if (subtitleRef.value) {
    tl.fromTo(
      subtitleRef.value,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.5'
    )
  }

  if (buttonsRef.value) {
    tl.fromTo(
      buttonsRef.value,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.3'
    )
  }

  if (imageRef.value) {
    tl.fromTo(
      imageRef.value,
      { opacity: 0, scale: 0.9, x: 50 },
      { opacity: 1, scale: 1, x: 0, duration: 1 },
      '-=0.8'
    )
  }
})
</script>
