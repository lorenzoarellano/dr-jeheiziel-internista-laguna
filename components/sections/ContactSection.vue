<template>
  <section id="contacto" class="py-20 lg:py-32 relative overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0 bg-gradient-to-b from-white via-primary-50/20 to-white pointer-events-none"></div>
    
    <!-- Liquid Blobs -->
    <div class="absolute inset-0 pointer-events-none">
      <div ref="blobContact1" class="liquid-blob liquid-blob-primary w-[420px] h-[420px] -top-20 left-1/4 opacity-20"></div>
      <div ref="blobContact2" class="liquid-blob liquid-blob-accent w-[350px] h-[350px] bottom-0 -right-24 opacity-25"></div>
      <div ref="blobContact3" class="liquid-blob liquid-blob-secondary w-[280px] h-[280px] top-1/2 -left-32 opacity-15"></div>
    </div>
    
    <div class="container mx-auto px-4 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16 animate-on-scroll">
        <span class="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
          Estamos para servirle
        </span>
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
          <strong>Contacto y Ubicación</strong>
        </h2>
        <p class="text-lg text-other/70 max-w-2xl mx-auto mb-6">
          Encuentre nuestros consultorios en <strong>Torreón, Coahuila</strong>. 
          Atendemos a pacientes de toda la <strong>Región Laguna</strong> incluyendo <strong>Gómez Palacio</strong> y <strong>Lerdo, Durango</strong>.
        </p>
        <div class="section-divider"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Contact Info -->
        <div class="space-y-8 animate-on-scroll">
          <!-- WhatsApp -->
          <div class="glass-card">
            <h3 class="text-xl font-bold text-primary mb-4 flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <strong>WhatsApp</strong>
            </h3>
            <div class="space-y-3">
              <a
                href="https://wa.me/526181840889?text=Hola%20Dr.%20Jeheiziel,%20me%20gustaría%20agendar%20una%20cita"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-center gap-3 p-3 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <strong>618 184 0889</strong>
              </a>
              <a
                href="https://wa.me/528147009233?text=Hola%20Dr.%20Jeheiziel,%20me%20gustaría%20agendar%20una%20cita"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-center gap-3 p-3 rounded-xl bg-accent hover:bg-accent/90 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <strong>814 700 9233</strong>
              </a>
            </div>
          </div>

          <!-- Locations -->
          <div class="space-y-4">
            <!-- Centro Médico Galerías -->
            <div class="glass-card">
              <h3 class="text-xl font-bold text-primary mb-3 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <strong>Centro Médico Galerías</strong>
              </h3>
              <address class="not-italic text-other/70 mb-2">
                <strong>Blvd. Independencia 2447</strong>, Ote. San Isidro<br/>
                <strong>Torreón, Coahuila</strong>
              </address>
              <p class="text-sm text-secondary font-semibold mb-3">
                🕒 Lunes a viernes de 3:00 PM a 8:00 PM
              </p>
              <a
                href="https://maps.google.com/?q=Centro+Medico+Galerias+Torreon"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-sm text-primary hover:text-secondary transition-colors font-medium"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
                Ver en Google Maps
              </a>
            </div>

            <!-- EUROMEDICA -->
            <div class="glass-card">
              <h3 class="text-xl font-bold text-primary mb-3 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <strong>EUROMEDICA</strong>
              </h3>
              <address class="not-italic text-other/70 mb-2">
                <strong>Carretera Torreón-Matamoros 6301</strong><br/>
                Gustavo Díaz Ordaz, <strong>Torreón, Coahuila</strong>
              </address>
              <p class="text-sm text-accent font-semibold mb-2">
                🕒 Consultas vespertinas previa cita
              </p>
              <p class="text-other/70 text-sm mb-3">
                <strong>Tel:</strong> 871 222 2148
              </p>
              <a
                href="https://maps.google.com/?q=EUROMEDICA+Torreon+Matamoros"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-sm text-primary hover:text-secondary transition-colors font-medium"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
                Ver en Google Maps
              </a>
            </div>
          </div>

          <!-- Social Media -->
          <div class="glass-card">
            <h3 class="text-xl font-bold text-primary mb-4">
              <strong>Síguenos en Redes Sociales</strong>
            </h3>
            <div class="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 hover:bg-blue-500 hover:text-white transition-all duration-300"
                aria-label="Síguenos en Facebook"
              >
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-600 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 hover:text-white transition-all duration-300"
                aria-label="Síguenos en Instagram"
              >
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Maps -->
        <div class="space-y-6 animate-on-scroll">
          <!-- Map 1 - Centro Médico Galerías -->
          <div class="map-glass-container">
            <div class="p-4 border-b border-primary/10">
              <h4 class="font-bold text-primary"><strong>Centro Médico Galerías</strong></h4>
              <p class="text-sm text-other/60">Blvd. Independencia 2447, Torreón</p>
            </div>
            <div class="h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.8893850000003!2d-103.4068!3d25.5428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x868fdba9e2e45c55%3A0x3c7d5e4e4e4e4e4e!2sCentro%20M%C3%A9dico%20Galer%C3%ADas!5e0!3m2!1ses!2smx!4v1705000000000!5m2!1ses!2smx"
                width="100%"
                height="100%"
                style="border:0; filter: saturate(0.8) contrast(1.1);"
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Ubicación Centro Médico Galerías - Dr. Jeheiziel Palacios, Médico Internista en Torreón"
              ></iframe>
            </div>
          </div>

          <!-- Map 2 - EUROMEDICA -->
          <div class="map-glass-container">
            <div class="p-4 border-b border-primary/10">
              <h4 class="font-bold text-primary"><strong>EUROMEDICA</strong></h4>
              <p class="text-sm text-other/60">Carretera Torreón-Matamoros 6301</p>
            </div>
            <div class="h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.5!2d-103.4!3d25.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDMzJzM2LjAiTiAxMDPCsDI0JzAwLjAiVw!5e0!3m2!1ses!2smx!4v1705000000000!5m2!1ses!2smx"
                width="100%"
                height="100%"
                style="border:0; filter: saturate(0.8) contrast(1.1);"
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Ubicación EUROMEDICA - Dr. Jeheiziel Palacios, Médico Internista en Torreón"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useBlobAnimations } from '~/composables/useBlobAnimations'

const blobContact1 = ref<HTMLElement | null>(null)
const blobContact2 = ref<HTMLElement | null>(null)
const blobContact3 = ref<HTMLElement | null>(null)

useBlobAnimations([blobContact1, blobContact2, blobContact3])
</script>
