<template>
  <div>
    <!-- SEO Schema Markup is in nuxt.config.ts -->
    
    <!-- Hero Section -->
    <HeroSection />
    
    <!-- About Section -->
    <AboutSection />
    
    <!-- Services Section -->
    <ServicesSection />
        

    <!-- Testimonials Section -->
    <TestimonialsSection />
        <!-- CTA Section -->
    <CtaSection />
    <!-- FAQ Section -->
    <FaqSection />

    
    <!-- Contact Section -->
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
// Import section components
import HeroSection from '~/components/sections/HeroSection.vue'
import AboutSection from '~/components/sections/AboutSection.vue'
import ServicesSection from '~/components/sections/ServicesSection.vue'
import TestimonialsSection from '~/components/sections/TestimonialsSection.vue'
import FaqSection from '~/components/sections/FaqSection.vue'
import CtaSection from '~/components/sections/CtaSection.vue'
import ContactSection from '~/components/sections/ContactSection.vue'

// Page-specific SEO
useSeoMeta({
  title: 'Médico Internista en Torreón y Gómez Palacio | Dr. Jeheiziel Palacios',
  ogTitle: 'Dr. Jeheiziel Palacios Quiñonez - Médico Internista Certificado en la Región Laguna',
  description: 'Médico Internista certificado por el CMIM. Especialista en diabetes, hipertensión, enfermedades crónicas. Atención en Torreón, Coahuila y Gómez Palacio, Durango. Agenda tu cita hoy.',
  ogDescription: 'Atención médica integral y personalizada en la Región Laguna. Diagnóstico y tratamiento de enfermedades crónicas. Certificado por el Consejo Mexicano de Medicina Interna.',
  ogImage: '/social-share-cover.jpg',
  twitterCard: 'summary_large_image'
})

// Initialize animations on mount
onMounted(() => {
  // Animations are handled by composables
})
</script>
