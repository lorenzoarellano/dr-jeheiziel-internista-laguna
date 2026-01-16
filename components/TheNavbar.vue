<template>
  <nav class="navbar-glass transition-all duration-300" :class="{ 'py-2': isScrolled, 'py-4': !isScrolled }">
    <div class="container mx-auto px-4 lg:px-8">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <a 
          href="#inicio" 
          class="flex items-center gap-3 group"
          @click.prevent="scrollToSection('inicio')"
        >
          <NuxtImg
            src="/logo-principal.webp"
            alt="Dr. Jeheiziel Palacios Quiñonez - Médico Internista"
            width="180"
            height="50"
            class="h-12 w-auto transition-transform duration-300 group-hover:scale-105"
            loading="eager"
            format="webp"
          />
        </a>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center gap-8">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            class="relative text-white/90 font-medium hover:text-secondary transition-colors duration-300 group"
            @click.prevent="scrollToSection(item.id)"
          >
            {{ item.label }}
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-secondary to-accent transition-all duration-300 group-hover:w-full"></span>
          </a>
          
          <a
            href="https://wa.me/526181840889?text=Hola%20Dr.%20Jeheiziel,%20me%20gustaría%20agendar%20una%20cita"
            target="_blank"
            rel="noopener noreferrer"
            class="glass-button text-sm"
          >
            Agendar Cita
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button
          class="lg:hidden p-2 rounded-xl bg-white/10 border border-white/15"
          aria-label="Abrir menú de navegación"
          @click="toggleMobileMenu"
        >
          <svg
            class="w-6 h-6 text-white transition-transform duration-300"
            :class="{ 'rotate-90': isMobileMenuOpen }"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              v-if="!isMobileMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Mobile Navigation -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 max-h-0"
        enter-to-class="opacity-100 max-h-96"
        leave-active-class="transition-all duration-300 ease-in"
        leave-from-class="opacity-100 max-h-96"
        leave-to-class="opacity-0 max-h-0"
      >
        <div v-if="isMobileMenuOpen" class="lg:hidden overflow-hidden mt-4 pb-4">
          <div class="flex flex-col gap-4">
            <a
              v-for="item in navItems"
              :key="item.id"
              :href="`#${item.id}`"
              class="text-white/90 font-medium py-2 px-4 rounded-xl hover:bg-white/10 transition-colors duration-300"
              @click.prevent="scrollToSectionMobile(item.id)"
            >
              {{ item.label }}
            </a>
            
            <a
              href="https://wa.me/526181840889?text=Hola%20Dr.%20Jeheiziel,%20me%20gustaría%20agendar%20una%20cita"
              target="_blank"
              rel="noopener noreferrer"
              class="glass-button text-center mt-2"
            >
              Agendar Cita
            </a>
          </div>
        </div>
      </Transition>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useScrollTo } from '~/composables/useScrollTo'

const { scrollToSection: scrollTo } = useScrollTo()

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'acerca-de', label: 'Acerca de' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'testimonios', label: 'Testimonios' },
  { id: 'faq', label: 'Preguntas Frecuentes' },
  { id: 'contacto', label: 'Contacto' }
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const scrollToSection = (sectionId: string) => {
  scrollTo(sectionId)
}

const scrollToSectionMobile = (sectionId: string) => {
  isMobileMenuOpen.value = false
  setTimeout(() => scrollTo(sectionId), 300)
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
