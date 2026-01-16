<template>
  <section id="acerca-de" class="py-20 lg:py-32 relative overflow-hidden">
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
      <div ref="blobAbout1" class="liquid-blob liquid-blob-secondary w-[400px] h-[400px] -top-20 -right-32 opacity-30"></div>
      <div ref="blobAbout2" class="liquid-blob liquid-blob-accent w-[320px] h-[320px] bottom-40 -left-20 opacity-25"></div>
      <div ref="blobAbout3" class="liquid-blob liquid-blob-primary w-[280px] h-[280px] top-1/3 left-1/4 opacity-20"></div>
    </div>
    
    <div class="container mx-auto px-4 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16 animate-on-scroll">
        <span class="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-medium text-sm mb-4">
          Conozca al Especialista
        </span>
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
          <strong>Acerca del Dr. Jeheiziel Palacios</strong>
        </h2>
        <div class="section-divider"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <!-- Image -->
        <div class="glass-reveal order-2 lg:order-1">
          <img
            src="/acerca-de.webp"
            alt="Dr. Jeheiziel Palacios Quiñonez - Médico Internista certificado por el CMIM, especialista en enfermedades crónicas en Torreón y Gómez Palacio"
            width="600"
            height="700"
            class="w-full h-auto object-contain mask-fade-bottom"
            loading="lazy"
          />
        </div>

        <!-- Content -->
        <div class="order-1 lg:order-2 animate-on-scroll">
          <h3 class="text-2xl md:text-3xl font-bold text-primary mb-6">
            <strong>Médico Internista Certificado</strong> en la <strong>Región Laguna</strong>
          </h3>

          <div class="prose prose-lg max-w-none text-other/80 mb-8">
            <p class="mb-4 leading-relaxed">
              Soy el <strong>Dr. Jeheiziel Palacios Quiñonez</strong>, <strong>médico internista</strong> 
              con amplia experiencia en el <strong>diagnóstico, tratamiento y seguimiento de enfermedades 
              crónicas</strong> en adultos. Mi compromiso es ofrecerle una <strong>atención médica de 
              excelencia</strong> en <strong>Torreón, Coahuila</strong> y <strong>Gómez Palacio, Durango</strong>.
            </p>

            <p class="mb-4 leading-relaxed">
              Creo firmemente en la importancia de la <strong>comunicación y la confianza</strong> en la 
              relación médico-paciente. Mi objetivo es no solo tratar sus condiciones médicas, sino también 
              <strong>comprender sus necesidades</strong> y preocupaciones, brindándole un <strong>ambiente 
              cálido y acogedor</strong> en cada consulta.
            </p>

            <p class="leading-relaxed">
              Utilizo los <strong>últimos avances y conocimientos en medicina interna</strong> para 
              proporcionarle el mejor cuidado posible, trabajando juntos en la búsqueda de su 
              <strong>bienestar y salud óptima</strong>.
            </p>
          </div>

          <!-- Credentials -->
          <div class="space-y-4 mb-8">
            <div class="glass-card flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                </svg>
              </div>
              <div>
                <h4 class="font-bold text-primary"><strong>Médico Cirujano</strong></h4>
                <p class="text-sm text-other/70">
                  Egresado de la Facultad de Medicina <strong>UJED/FAMEN</strong>
                  <br/>
                  <span class="text-xs">Cédula Profesional: 11580490</span>
                </p>
              </div>
            </div>

            <div class="glass-card flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                </svg>
              </div>
              <div>
                <h4 class="font-bold text-primary"><strong>Especialista en Medicina Interna</strong></h4>
                <p class="text-sm text-other/70">
                  Universidad de Monterrey / <strong>Centro Médico Monterrey UMAE 25</strong>
                  <br/>
                  <span class="text-xs">Cédula de Especialidad: 13390130</span>
                </p>
              </div>
            </div>

            <div class="glass-card flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <div>
                <h4 class="font-bold text-primary"><strong>Certificado por el CMIM</strong></h4>
                <p class="text-sm text-other/70">
                  Actualmente <strong>certificado por el Consejo Mexicano de Medicina Interna</strong>
                </p>
              </div>
            </div>
          </div>

          <!-- CTA -->
          <a
            href="https://wa.me/526181840889?text=Hola%20Dr.%20Jeheiziel,%20me%20gustaría%20conocer%20más%20sobre%20sus%20servicios"
            target="_blank"
            rel="noopener noreferrer"
            class="glass-button glass-button-primary inline-flex items-center gap-3"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
            </svg>
            Contácteme
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useBlobAnimations } from '~/composables/useBlobAnimations'

const blobAbout1 = ref<HTMLElement | null>(null)
const blobAbout2 = ref<HTMLElement | null>(null)
const blobAbout3 = ref<HTMLElement | null>(null)

useBlobAnimations([blobAbout1, blobAbout2, blobAbout3])
</script>
