<template>
  <section id="servicios" class="py-20 lg:py-32 relative overflow-hidden">
    <!-- Background Gradient with Primary Color (same as Hero) -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary via-primary-600 to-primary-700"></div>
    
    <!-- Overlay for depth -->
    <div class="absolute inset-0 bg-gradient-to-t from-white/5 via-transparent to-white/10"></div>
    
    <!-- Liquid Blobs -->
    <div class="absolute inset-0 pointer-events-none">
      <div ref="blobServices1" class="liquid-blob w-[450px] h-[450px] bg-secondary/20 top-32 -left-48"></div>
      <div ref="blobServices2" class="liquid-blob w-[350px] h-[350px] bg-accent/15 bottom-20 right-0"></div>
      <div ref="blobServices3" class="liquid-blob w-[300px] h-[300px] bg-white/10 top-1/2 left-1/3"></div>
    </div>
    
    <div class="container mx-auto px-4 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16 animate-on-scroll">
        <span class="inline-block px-4 py-2 rounded-full bg-white/15 text-secondary backdrop-blur-sm border border-white/20 font-medium text-sm mb-4">
          Servicios Médicos Especializados
        </span>
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          <strong>Servicios de Medicina Interna</strong>
        </h2>
        <p class="text-lg text-white/80 max-w-3xl mx-auto mb-6">
          Ofrezco <strong class="text-white">atención médica integral</strong> para el <strong class="text-white">diagnóstico, tratamiento y seguimiento</strong> 
          de diversas condiciones de salud en <strong class="text-white">Torreón</strong> y <strong class="text-white">Gómez Palacio</strong>.
        </p>
        <div class="section-divider"></div>
      </div>

      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 stagger-container">
        <article
          v-for="service in services"
          :key="service.id"
          class="service-card-dark stagger-item"
        >
          <div class="icon-wrapper-dark">
            <component :is="service.icon" class="w-10 h-10 text-secondary" />
          </div>
          <h3 class="text-xl font-bold text-white mb-3">
            <strong>{{ service.title }}</strong>
          </h3>
          <p class="text-white/70 text-sm leading-relaxed" v-html="service.description"></p>
        </article>
      </div>

      <!-- Additional Info -->
      <div class="mt-16 text-center animate-on-scroll">
        <div class="bg-white/10 backdrop-blur-xl rounded-3xl p-6 lg:p-8 border border-white/20 max-w-4xl mx-auto">
          <div class="flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="text-left">
              <h3 class="text-xl font-bold text-white mb-2">
                ¿Necesita una consulta especializada?
              </h3>
              <p class="text-white/80">
                <strong class="text-white">Agende su cita</strong> con el <strong class="text-white">Dr. Jeheiziel Palacios</strong> y reciba 
                <strong class="text-white">atención médica de calidad</strong> en la <strong class="text-white">Región Laguna</strong>.
              </p>
            </div>
            <div class="flex gap-4 flex-shrink-0">
              <a
                href="https://wa.me/526181840889?text=Hola%20Dr.%20Jeheiziel,%20me%20gustaría%20agendar%20una%20consulta"
                target="_blank"
                rel="noopener noreferrer"
                class="bg-secondary hover:bg-secondary/90 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-sm whitespace-nowrap"
              >
                Agendar Cita
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { h, ref } from 'vue'
import { useBlobAnimations } from '~/composables/useBlobAnimations'

const blobServices1 = ref<HTMLElement | null>(null)
const blobServices2 = ref<HTMLElement | null>(null)
const blobServices3 = ref<HTMLElement | null>(null)

useBlobAnimations([blobServices1, blobServices2, blobServices3])

// Icon components
const HeartIcon = {
  render() {
    return h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' })
    ])
  }
}

const SearchIcon = {
  render() {
    return h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' })
    ])
  }
}

const ClipboardIcon = {
  render() {
    return h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' })
    ])
  }
}

const CheckupIcon = {
  render() {
    return h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' })
    ])
  }
}

const ChatIcon = {
  render() {
    return h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' })
    ])
  }
}

const VirusIcon = {
  render() {
    return h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z' })
    ])
  }
}

const MetabolicIcon = {
  render() {
    return h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M13 10V3L4 14h7v7l9-11h-7z' })
    ])
  }
}

const services = [
  {
    id: 1,
    title: 'Enfermedades Crónicas',
    description: '<strong>Diagnóstico, manejo y seguimiento</strong> de <strong>diabetes mellitus</strong>, <strong>hipertensión arterial</strong>, enfermedades pulmonares (EPOC, asma), cardiopatías, nefropatías y <strong>trastornos endocrinológicos</strong>. Tratamiento integral para mejorar su calidad de vida.',
    icon: HeartIcon
  },
  {
    id: 2,
    title: 'Diagnóstico Complejo',
    description: '<strong>Abordaje especializado</strong> de <strong>enfermedades de difícil diagnóstico</strong>. Evaluación clínica exhaustiva con apoyo de estudios de laboratorio y gabinete para identificar y tratar condiciones médicas complejas.',
    icon: SearchIcon
  },
  {
    id: 3,
    title: 'Valoración Preoperatoria',
    description: '<strong>Evaluación médica integral</strong> antes de procedimientos quirúrgicos. Identificación de riesgos y optimización de su estado de salud para una <strong>cirugía segura</strong> en <strong>Torreón</strong> y <strong>Gómez Palacio</strong>.',
    icon: ClipboardIcon
  },
  {
    id: 4,
    title: 'Check Up Integral',
    description: '<strong>Revisión médica completa</strong> y personalizada para evaluar su estado de salud general. Detección oportuna de factores de riesgo y <strong>prevención de enfermedades</strong> con enfoque preventivo.',
    icon: CheckupIcon
  },
  {
    id: 5,
    title: 'Segunda Opinión Médica',
    description: 'Evaluación profesional e imparcial de su diagnóstico actual. Le brindo una <strong>perspectiva médica adicional</strong> para que tome las mejores decisiones sobre su tratamiento y salud.',
    icon: ChatIcon
  },
  {
    id: 6,
    title: 'Enfermedades Infecciosas',
    description: '<strong>Diagnóstico y tratamiento</strong> de <strong>infecciones bacterianas, virales y parasitarias</strong>. Manejo especializado de infecciones complicadas con los protocolos más actualizados.',
    icon: VirusIcon
  },
  {
    id: 7,
    title: 'Control Metabólico',
    description: '<strong>Manejo integral del síndrome metabólico</strong>, <strong>obesidad</strong>, dislipidemia y otros trastornos metabólicos. Plan personalizado para alcanzar sus metas de salud y peso ideal.',
    icon: MetabolicIcon
  }
]
</script>
