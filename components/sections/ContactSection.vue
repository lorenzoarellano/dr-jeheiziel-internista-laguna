<template>
  <section id="contacto" class="py-20 lg:py-32 relative overflow-hidden">
    <!-- Background Gradient with Primary Color (same as Hero) -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary via-primary-600 to-primary-700"></div>
    
    <!-- Overlay for depth -->
    <div class="absolute inset-0 bg-gradient-to-t from-white/5 via-transparent to-white/10"></div>
    
    <!-- Liquid Blobs -->
    <div class="absolute inset-0 pointer-events-none">
      <div ref="blobContact1" class="liquid-blob w-[500px] h-[500px] bg-secondary/20 -top-20 left-1/4"></div>
      <div ref="blobContact2" class="liquid-blob w-[400px] h-[400px] bg-accent/15 bottom-0 -right-24"></div>
      <div ref="blobContact3" class="liquid-blob w-[300px] h-[300px] bg-white/10 top-1/2 -left-32"></div>
    </div>
    
    <div class="container mx-auto px-4 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16 animate-on-scroll">
        <span class="inline-block px-4 py-2 rounded-full bg-white/15 text-secondary backdrop-blur-sm border border-white/20 font-medium text-sm mb-4">
          Estamos para servirle
        </span>
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          <strong>Contacto y Ubicación</strong>
        </h2>
        <p class="text-lg text-white/80 max-w-2xl mx-auto mb-6">
          Encuentre nuestros consultorios en <strong class="text-white">Torreón, Coahuila</strong>. 
          Atendemos a pacientes de toda la <strong class="text-white">Región Laguna</strong> incluyendo <strong class="text-white">Gómez Palacio</strong> y <strong class="text-white">Lerdo, Durango</strong>.
        </p>
        <div class="section-divider"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Contact Info -->
        <div class="space-y-8 animate-on-scroll">
          <!-- WhatsApp -->
          <div class="contact-card-dark">
            <h3 class="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                <svg class="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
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
            <div class="contact-card-dark">
              <h3 class="text-xl font-bold text-white mb-3 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                  <svg class="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <strong>Centro Médico Galerías</strong>
              </h3>
              <address class="not-italic text-white/70 mb-2">
                <strong class="text-white">Blvd. Independencia 2447</strong>, Ote. San Isidro<br/>
                <strong class="text-white">Torreón, Coahuila</strong>
              </address>
              <p class="text-sm text-secondary font-semibold mb-3">
                🕒 Lunes a viernes de 3:00 PM a 8:00 PM
              </p>
              <a
                href="https://maps.google.com/?q=Centro+Medico+Galerias+Torreon"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-sm text-white/80 hover:text-secondary transition-colors font-medium"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
                Ver en Google Maps
              </a>
            </div>

            <!-- EUROMEDICA -->
            <div class="contact-card-dark">
              <h3 class="text-xl font-bold text-white mb-3 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                  <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <strong>EUROMEDICA</strong>
              </h3>
              <address class="not-italic text-white/70 mb-2">
                <strong class="text-white">Carretera Torreón-Matamoros 6301</strong><br/>
                Gustavo Díaz Ordaz, <strong class="text-white">Torreón, Coahuila</strong>
              </address>
              <p class="text-sm text-accent font-semibold mb-2">
                🕒 Consultas vespertinas previa cita
              </p>
              <p class="text-white/70 text-sm mb-3">
                <strong class="text-white">Tel:</strong> 871 222 2148
              </p>
              <a
                href="https://maps.google.com/?q=EUROMEDICA+Torreon+Matamoros"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-sm text-white/80 hover:text-secondary transition-colors font-medium"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
                Ver en Google Maps
              </a>
            </div>
          </div>

          <!-- Social Media -->
          <div class="contact-card-dark">
            <h3 class="text-xl font-bold text-white mb-4">
              <strong>Síguenos en Redes Sociales</strong>
            </h3>
            <div class="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61586920204251"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 hover:bg-blue-500 hover:text-white transition-all duration-300"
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
                class="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-400 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 hover:text-white transition-all duration-300"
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
          <div class="map-glass-container-dark">
            <div class="p-4 border-b border-white/10">
              <h4 class="font-bold text-white"><strong>Centro Médico Galerías</strong></h4>
              <p class="text-sm text-white/60">Blvd. Independencia 2447, Torreón</p>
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
          <div class="map-glass-container-dark">
            <div class="p-4 border-b border-white/10">
              <h4 class="font-bold text-white"><strong>EUROMEDICA</strong></h4>
              <p class="text-sm text-white/60">Carretera Torreón-Matamoros 6301</p>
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

          <!-- Google Business Profile Card -->
          <div class="contact-card-dark text-center">
            <div class="flex items-center justify-center gap-3 mb-4">
              <div class="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                <svg class="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-white">
                <strong>¿Te atendí bien?</strong>
              </h3>
            </div>
            
            <p class="text-white/80 mb-6 max-w-md mx-auto">
              Tu opinión es muy importante para mí. Si quedaste satisfecho con la atención, 
              te invito a dejar una <strong class="text-white">reseña en Google</strong>. 
              ¡Ayuda a otros pacientes a encontrarme!
            </p>

            <div class="flex items-center justify-center gap-1 mb-6">
              <svg v-for="i in 5" :key="i" class="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>

            <a
              href="https://share.google/if0CuBNPhBp23brYU"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-semibold text-primary bg-white hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Dejar una reseña en Google
            </a>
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
