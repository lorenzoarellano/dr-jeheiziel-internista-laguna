<template>
  <section id="faq" class="py-20 lg:py-32 relative overflow-hidden">
    <!-- Background Gradient (same as Testimonials) -->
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
      <div ref="blobFaq1" class="liquid-blob liquid-blob-accent w-[450px] h-[450px] top-20 -right-40 opacity-30"></div>
      <div ref="blobFaq2" class="liquid-blob liquid-blob-secondary w-[350px] h-[350px] bottom-32 left-10 opacity-25"></div>
      <div ref="blobFaq3" class="liquid-blob liquid-blob-primary w-[280px] h-[280px] top-1/2 -left-20 opacity-20"></div>
    </div>
    
    <div class="container mx-auto px-4 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16 animate-on-scroll">
        <span class="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-medium text-sm mb-4">
          Resolvemos sus dudas
        </span>
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
          <strong>Preguntas Frecuentes</strong>
        </h2>
        <p class="text-lg text-other/70 max-w-2xl mx-auto mb-6">
          Encuentre respuestas a las preguntas más comunes sobre <strong>medicina interna</strong> 
          y nuestros servicios en <strong>Torreón</strong> y <strong>Gómez Palacio</strong>.
        </p>
        <div class="section-divider"></div>
      </div>

      <!-- FAQ Accordion -->
      <div class="max-w-3xl mx-auto">
        <div
          v-for="(faq, index) in faqs"
          :key="faq.id"
          class="accordion-glass"
          :data-open="openFaq === index"
          @click="toggleFaq(index)"
        >
          <button
            class="w-full flex items-center justify-between text-left p-2"
            :aria-expanded="openFaq === index"
            :aria-controls="`faq-content-${index}`"
          >
            <h3 class="text-lg font-semibold text-primary pr-8">
              <strong>{{ faq.question }}</strong>
            </h3>
            <div
              class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300"
              :class="{ 'rotate-180': openFaq === index }"
            >
              <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </div>
          </button>
          
          <Transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 max-h-0"
            enter-to-class="opacity-100 max-h-96"
            leave-active-class="transition-all duration-200 ease-in"
            leave-from-class="opacity-100 max-h-96"
            leave-to-class="opacity-0 max-h-0"
          >
            <div
              v-if="openFaq === index"
              :id="`faq-content-${index}`"
              class="overflow-hidden"
            >
              <div class="pt-2 pb-2 text-other/70 leading-relaxed" v-html="faq.answer"></div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Contact CTA -->
      <div class="text-center mt-12 animate-on-scroll">
        <p class="text-other/70 mb-4">
          ¿Tiene más preguntas? Estoy aquí para ayudarle.
        </p>
        <a
          href="https://wa.me/526181840889?text=Hola%20Dr.%20Jeheiziel,%20tengo%20una%20pregunta%20sobre%20sus%20servicios"
          target="_blank"
          rel="noopener noreferrer"
          class="glass-button glass-button-accent inline-flex items-center gap-3"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Contactar por WhatsApp
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useBlobAnimations } from '~/composables/useBlobAnimations'

const blobFaq1 = ref<HTMLElement | null>(null)
const blobFaq2 = ref<HTMLElement | null>(null)
const blobFaq3 = ref<HTMLElement | null>(null)

useBlobAnimations([blobFaq1, blobFaq2, blobFaq3])

const openFaq = ref<number | null>(0)

const toggleFaq = (index: number) => {
  openFaq.value = openFaq.value === index ? null : index
}

const faqs = [
  {
    id: 1,
    question: '¿Qué es un médico internista y qué enfermedades trata?',
    answer: `Un <strong>médico internista</strong> es un especialista en <strong>medicina interna</strong> que se enfoca en el <strong>diagnóstico, tratamiento y prevención de enfermedades en adultos</strong>. Trato condiciones como <strong>diabetes mellitus</strong>, <strong>hipertensión arterial</strong>, enfermedades del corazón, pulmón, riñón, tiroides, infecciones complejas y <strong>síndromes metabólicos</strong>. Mi enfoque es integral, considerando todos los sistemas del cuerpo para brindarle la mejor atención.`
  },
  {
    id: 2,
    question: '¿Cuáles son los horarios y ubicaciones de consulta?',
    answer: `Atiendo en dos ubicaciones en la <strong>Región Laguna</strong>:<br/><br/>
    📍 <strong>Centro Médico Galerías</strong> - Blvd. Independencia 2447, San Isidro, Torreón, Coahuila<br/>
    � <strong>Lunes a viernes de 3:00 PM a 8:00 PM</strong><br/><br/>
    📍 <strong>EUROMEDICA</strong> - Carretera Torreón-Matamoros 6301, Gustavo Díaz Ordaz, Torreón<br/>
    🕒 <strong>Consultas vespertinas previa cita</strong><br/><br/>
    Para conocer la disponibilidad y <strong>agendar su cita</strong>, contácteme por WhatsApp al <strong>618 184 0889</strong> o <strong>814 700 9233</strong>.`
  },
  {
    id: 3,
    question: '¿Cómo puedo agendar una cita con el Dr. Jeheiziel?',
    answer: `Puede <strong>agendar su cita</strong> de forma rápida y sencilla a través de <strong>WhatsApp</strong>. Simplemente envíe un mensaje al <strong>618 184 0889</strong> o <strong>814 700 9233</strong> indicando el motivo de su consulta. Le responderé a la brevedad para confirmar la fecha y hora más conveniente para usted.`
  },
  {
    id: 4,
    question: '¿Qué debo llevar a mi primera consulta de medicina interna?',
    answer: `Para su primera consulta, le recomiendo llevar:<br/><br/>
    ✓ <strong>Identificación oficial</strong><br/>
    ✓ <strong>Estudios de laboratorio</strong> recientes (si los tiene)<br/>
    ✓ <strong>Radiografías o estudios de imagen</strong> previos<br/>
    ✓ Lista de <strong>medicamentos</strong> que toma actualmente<br/>
    ✓ <strong>Resúmenes médicos</strong> o notas de otros especialistas<br/><br/>
    Esto me permitirá hacer una evaluación más completa de su estado de salud.`
  },
  {
    id: 5,
    question: '¿Cuánto dura una consulta de medicina interna?',
    answer: `Una consulta de <strong>primera vez</strong> suele durar entre <strong>45 minutos a 1 hora</strong>, ya que incluye una historia clínica completa, exploración física detallada y explicación del plan de tratamiento. Las <strong>consultas de seguimiento</strong> duran aproximadamente <strong>20-30 minutos</strong>, dependiendo de la complejidad del caso.`
  },
  {
    id: 6,
    question: '¿Qué es una valoración preoperatoria y cuándo la necesito?',
    answer: `La <strong>valoración preoperatoria</strong> es una evaluación médica integral que se realiza antes de cualquier <strong>procedimiento quirúrgico</strong>. Su objetivo es identificar factores de riesgo, optimizar su estado de salud y prevenir complicaciones durante y después de la cirugía. Es especialmente importante si tiene <strong>enfermedades crónicas</strong> como diabetes, hipertensión o problemas cardíacos.`
  },
  {
    id: 7,
    question: '¿Qué incluye un check up integral?',
    answer: `Mi <strong>check up integral</strong> incluye:<br/><br/>
    ✓ <strong>Historia clínica completa</strong><br/>
    ✓ <strong>Exploración física</strong> de todos los sistemas<br/>
    ✓ <strong>Evaluación de riesgos</strong> cardiovasculares y metabólicos<br/>
    ✓ Solicitud de <strong>estudios de laboratorio</strong> personalizados<br/>
    ✓ <strong>Interpretación de resultados</strong><br/>
    ✓ <strong>Plan de prevención</strong> y recomendaciones<br/><br/>
    Es ideal para detectar enfermedades en etapas tempranas y mantener una <strong>salud óptima</strong>.`
  },
  {
    id: 8,
    question: '¿Atiende emergencias médicas?',
    answer: `<strong>Sí, atiendo emergencias médicas.</strong> Si presenta una situación de urgencia, puede contactarme directamente por <strong>WhatsApp</strong> para evaluar su caso y brindarle atención inmediata. Mi compromiso es estar disponible para mis pacientes cuando más lo necesitan. En casos de <strong>emergencias graves</strong> que requieran atención hospitalaria, le orientaré sobre los pasos a seguir mientras recibe la atención adecuada.`
  },
  {
    id: 9,
    question: '¿Puedo solicitar una segunda opinión médica?',
    answer: `Por supuesto. La <strong>segunda opinión médica</strong> es un derecho de todo paciente y una práctica que apoyo completamente. Si tiene dudas sobre un diagnóstico o tratamiento, puedo revisar su caso de manera objetiva y profesional para ayudarle a tomar la mejor decisión sobre su salud. Traiga todos sus <strong>estudios y documentación médica</strong> para una evaluación completa.`
  }
]
</script>
