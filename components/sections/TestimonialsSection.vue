<template>
  <section id="testimonios" class="py-20 lg:py-32 relative overflow-hidden">
    <!-- Background Gradient -->
    <div class="absolute inset-0 pointer-events-none">
      <!-- Main gradient background -->
      <div class="absolute inset-0 bg-gradient-to-br from-white via-accent/10 to-secondary/15"></div>
      <!-- Overlay gradient for depth -->
      <div class="absolute inset-0 bg-gradient-to-tl from-secondary/10 via-transparent to-accent/5"></div>
      <!-- Soft radial glow -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-radial-gradient opacity-60"></div>
    </div>
    
    <!-- Liquid Blobs -->
    <div class="absolute inset-0 pointer-events-none">
      <div ref="blobTest1" class="liquid-blob liquid-blob-secondary w-[500px] h-[500px] -top-40 right-1/4 opacity-30"></div>
      <div ref="blobTest2" class="liquid-blob liquid-blob-accent w-[400px] h-[400px] bottom-0 -left-40 opacity-25"></div>
      <div ref="blobTest3" class="liquid-blob liquid-blob-primary w-[300px] h-[300px] top-1/3 -right-20 opacity-20"></div>
    </div>
    
    <div class="container mx-auto px-4 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16 animate-on-scroll">
        <span class="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
          Lo que dicen nuestros pacientes
        </span>
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
          <strong>Testimonios de Pacientes</strong>
        </h2>
        <p class="text-lg text-other/70 max-w-2xl mx-auto mb-6">
          La satisfacción de mis pacientes es mi mayor recompensa. Conozca las experiencias 
          de quienes han confiado en mi <strong>atención médica en la Región Laguna</strong>.
        </p>
        <div class="section-divider"></div>
      </div>

      <!-- Carousel Container -->
      <div class="relative">
        <!-- Navigation Buttons -->
        <button
          class="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full glass flex items-center justify-center text-primary hover:bg-white/80 transition-all duration-300 -translate-x-2 lg:-translate-x-6"
          aria-label="Testimonios anteriores"
          @click="prevSlide"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>

        <button
          class="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full glass flex items-center justify-center text-primary hover:bg-white/80 transition-all duration-300 translate-x-2 lg:translate-x-6"
          aria-label="Testimonios siguientes"
          @click="nextSlide"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </button>

        <!-- Testimonials Carousel -->
        <div 
          ref="carouselRef"
          class="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 px-8"
        >
          <article
            v-for="testimonial in testimonials"
            :key="testimonial.id"
            class="testimonial-card snap-center flex-shrink-0"
          >
            <!-- Avatar -->
            <div class="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
              {{ testimonial.initials }}
            </div>

            <!-- Stars -->
            <div class="star-rating justify-center mb-4">
              <svg v-for="star in 5" :key="star" class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>

            <!-- Quote -->
            <blockquote class="text-other/80 text-sm leading-relaxed mb-4 italic">
              "{{ testimonial.quote }}"
            </blockquote>

            <!-- Author -->
            <div class="border-t border-primary/10 pt-4">
              <p class="font-bold text-primary">{{ testimonial.name }}</p>
              <p class="text-xs text-other/60">{{ testimonial.location }}</p>
            </div>
          </article>
        </div>

        <!-- Dots Indicator -->
        <div class="flex justify-center gap-2 mt-6">
          <button
            v-for="(_, index) in Math.ceil(testimonials.length / 3)"
            :key="index"
            class="w-2 h-2 rounded-full transition-all duration-300"
            :class="currentSlide === index ? 'bg-primary w-6' : 'bg-primary/30'"
            aria-label="`Ir a grupo de testimonios ${index + 1}`"
            @click="goToSlide(index)"
          />
        </div>
      </div>

      <!-- Trust Badge -->
      <div class="text-center mt-12 animate-on-scroll">
        <div class="inline-flex items-center gap-4 glass-card">
          <div class="flex -space-x-3">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs border-2 border-white">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"/>
              </svg>
            </div>
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-bold text-xs border-2 border-white">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
            </div>
          </div>
          <p class="text-other/70 text-sm">
            <strong>Pacientes satisfechos</strong> confían en nuestra atención médica personalizada
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useBlobAnimations } from '~/composables/useBlobAnimations'

const blobTest1 = ref<HTMLElement | null>(null)
const blobTest2 = ref<HTMLElement | null>(null)
const blobTest3 = ref<HTMLElement | null>(null)

useBlobAnimations([blobTest1, blobTest2, blobTest3])

const carouselRef = ref<HTMLElement | null>(null)
const currentSlide = ref(0)

const testimonials = [
  {
    id: 1,
    name: 'María González',
    location: 'Torreón, Coahuila',
    initials: 'MG',
    quote: 'El Dr. Jeheiziel es un excelente médico. Me ayudó a controlar mi diabetes de manera integral. Su atención es muy personalizada y siempre me explica todo con paciencia.'
  },
  {
    id: 2,
    name: 'Roberto Hernández',
    location: 'Gómez Palacio, Durango',
    initials: 'RH',
    quote: 'Después de años buscando un buen internista, encontré al Dr. Palacios. Su diagnóstico fue preciso y el tratamiento muy efectivo. Altamente recomendado.'
  },
  {
    id: 3,
    name: 'Carmen Rodríguez',
    location: 'Lerdo, Durango',
    initials: 'CR',
    quote: 'La atención del doctor es excepcional. Me realizó un check up integral muy completo y detectó problemas que otros médicos pasaron por alto. Muy agradecida.'
  },
  {
    id: 4,
    name: 'José Luis Martínez',
    location: 'Torreón, Coahuila',
    initials: 'JM',
    quote: 'Excelente médico internista. Me atendió por hipertensión y en pocas semanas ya tenía mis niveles controlados. Su consultorio es muy profesional.'
  },
  {
    id: 5,
    name: 'Ana Patricia López',
    location: 'Gómez Palacio, Durango',
    initials: 'AL',
    quote: 'El Dr. Jeheiziel me dio una segunda opinión que cambió mi tratamiento. Su conocimiento es impresionante y su trato muy humano. Lo recomiendo ampliamente.'
  },
  {
    id: 6,
    name: 'Fernando Castro',
    location: 'Torreón, Coahuila',
    initials: 'FC',
    quote: 'Tuve una infección complicada y el doctor la diagnosticó rápidamente. El tratamiento fue efectivo y me recuperé pronto. Muy profesional y atento.'
  },
  {
    id: 7,
    name: 'Guadalupe Sánchez',
    location: 'Matamoros, Coahuila',
    initials: 'GS',
    quote: 'La valoración preoperatoria que me realizó el Dr. Palacios fue muy completa. Gracias a él mi cirugía fue un éxito sin complicaciones.'
  },
  {
    id: 8,
    name: 'Miguel Ángel Torres',
    location: 'Torreón, Coahuila',
    initials: 'MT',
    quote: 'Mi control metabólico ha mejorado significativamente bajo el cuidado del Dr. Jeheiziel. Es un médico que realmente se preocupa por sus pacientes.'
  },
  {
    id: 9,
    name: 'Laura Elena Díaz',
    location: 'Gómez Palacio, Durango',
    initials: 'LD',
    quote: 'El mejor internista de la Región Laguna. Su consultorio es moderno, el trato del personal es excelente y el doctor tiene un conocimiento extraordinario.'
  }
]

const nextSlide = () => {
  if (carouselRef.value) {
    const cardWidth = 340 + 24 // card width + gap
    carouselRef.value.scrollBy({ left: cardWidth, behavior: 'smooth' })
    currentSlide.value = Math.min(currentSlide.value + 1, Math.ceil(testimonials.length / 3) - 1)
  }
}

const prevSlide = () => {
  if (carouselRef.value) {
    const cardWidth = 340 + 24
    carouselRef.value.scrollBy({ left: -cardWidth, behavior: 'smooth' })
    currentSlide.value = Math.max(currentSlide.value - 1, 0)
  }
}

const goToSlide = (index: number) => {
  if (carouselRef.value) {
    const cardWidth = 340 + 24
    carouselRef.value.scrollTo({ left: cardWidth * index * 3, behavior: 'smooth' })
    currentSlide.value = index
  }
}
</script>
