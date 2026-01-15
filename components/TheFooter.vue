<template>
  <footer id="footer" class="relative bg-primary text-white pt-16 pb-8 overflow-hidden">
    <!-- Decorative Elements -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="liquid-blob w-64 h-64 bg-white/5 -top-32 -right-32"></div>
      <div class="liquid-blob w-48 h-48 bg-secondary/10 bottom-0 left-1/4 animate-delay-300"></div>
    </div>

    <div class="container mx-auto px-4 lg:px-8 relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <!-- Logo & Description -->
        <div class="lg:col-span-1">
          <NuxtImg
            src="/logo-light.webp"
            alt="Dr. Jeheiziel Palacios Quiñonez - Médico Internista en la Región Laguna"
            width="200"
            height="60"
            class="h-14 w-auto mb-6"
            loading="lazy"
            format="webp"
          />
          <p class="text-white/80 text-sm leading-relaxed mb-6">
            <strong>Médico Internista certificado</strong> brindando atención médica de excelencia 
            en <strong>Torreón, Coahuila</strong> y <strong>Gómez Palacio, Durango</strong>. 
            Especialista en el manejo integral de enfermedades crónicas.
          </p>
          
          <!-- Social Media -->
          <div class="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors duration-300"
              aria-label="Síguenos en Facebook"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors duration-300"
              aria-label="Síguenos en Instagram"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-lg font-bold mb-6">Enlaces Rápidos</h4>
          <ul class="space-y-3">
            <li v-for="link in quickLinks" :key="link.id">
              <a
                :href="`#${link.id}`"
                class="text-white/70 hover:text-secondary transition-colors duration-300 flex items-center gap-2"
                @click.prevent="scrollToSection(link.id)"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="text-lg font-bold mb-6">Contacto</h4>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <svg class="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              <div>
                <p class="text-white/70 text-sm">WhatsApp</p>
                <a href="https://wa.me/526181840889" class="hover:text-secondary transition-colors">618 184 0889</a>
                <span class="mx-2">|</span>
                <a href="https://wa.me/528147009233" class="hover:text-secondary transition-colors">814 700 9233</a>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <svg class="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <div>
                <p class="text-white/70 text-sm">Centro Médico Galerías</p>
                <p class="text-sm">Blvd. Independencia 2447, San Isidro, Torreón</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <svg class="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <div>
                <p class="text-white/70 text-sm">EUROMEDICA</p>
                <p class="text-sm">Carretera Torreón-Matamoros 6301, Torreón</p>
                <p class="text-white/70 text-sm mt-1">Tel: 871 222 2148</p>
              </div>
            </li>
          </ul>
        </div>

        <!-- Legal -->
        <div>
          <h4 class="text-lg font-bold mb-6">Legal</h4>
          <ul class="space-y-3">
            <li>
              <button
                class="text-white/70 hover:text-secondary transition-colors duration-300"
                @click="openPrivacyPolicy"
              >
                Política de Privacidad
              </button>
            </li>
            <li>
              <button
                class="text-white/70 hover:text-secondary transition-colors duration-300"
                @click="openTermsConditions"
              >
                Términos y Condiciones
              </button>
            </li>
            <li>
              <button
                class="text-white/70 hover:text-secondary transition-colors duration-300"
                @click="openCookiesPolicy"
              >
                Aviso de Cookies
              </button>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-white/10 pt-8 mt-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <p>
            © {{ currentYear }} <strong>Dr. Jeheiziel Palacios Quiñonez</strong>. Todos los derechos reservados.
          </p>
          <p>
            Created by 
            <a
              href="https://doctordigital.mx/"
              target="_blank"
              rel="noopener noreferrer"
              class="text-secondary hover:text-white transition-colors inline-flex items-center gap-1"
            >
              👾 DoctorDigitalMx
            </a>
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useScrollTo } from '~/composables/useScrollTo'
import { useModal } from '~/composables/useModal'

const { scrollToSection: scrollTo } = useScrollTo()
const { openModal } = useModal()

const currentYear = computed(() => new Date().getFullYear())

const quickLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'acerca-de', label: 'Acerca de' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'testimonios', label: 'Testimonios' },
  { id: 'faq', label: 'Preguntas Frecuentes' },
  { id: 'contacto', label: 'Contacto' }
]

const scrollToSection = (sectionId: string) => {
  scrollTo(sectionId)
}

const openPrivacyPolicy = () => {
  openModal({
    title: 'Política de Privacidad',
    content: `
      <h3 class="text-xl font-bold mb-4 text-primary">Política de Privacidad</h3>
      <p class="mb-4"><strong>Última actualización:</strong> Enero 2026</p>
      
      <p class="mb-4">El <strong>Dr. Jeheiziel Palacios Quiñonez</strong>, con domicilio en Blvd. Independencia 2447, Centro Médico Galerías, San Isidro, Torreón, Coahuila, es responsable del tratamiento de sus datos personales.</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">¿Para qué fines utilizamos sus datos personales?</h4>
      <p class="mb-4">Los datos personales que recabamos serán utilizados para:</p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Brindarle atención médica personalizada</li>
        <li>Elaborar su expediente clínico</li>
        <li>Agendar y confirmar citas médicas</li>
        <li>Mantener comunicación sobre su tratamiento</li>
        <li>Enviar recordatorios de citas y seguimientos</li>
      </ul>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">¿Qué datos personales recabamos?</h4>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Nombre completo</li>
        <li>Fecha de nacimiento</li>
        <li>Teléfono de contacto</li>
        <li>Correo electrónico</li>
        <li>Domicilio</li>
        <li>Historial médico</li>
      </ul>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">Derechos ARCO</h4>
      <p class="mb-4">Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los utilizamos y las condiciones del uso que les damos (Acceso). Asimismo, es su derecho solicitar la corrección de su información personal en caso de que esté desactualizada, sea inexacta o incompleta (Rectificación); que la eliminemos de nuestros registros o bases de datos cuando considere que la misma no está siendo utilizada conforme a los principios, deberes y obligaciones previstas en la normativa (Cancelación); así como oponerse al uso de sus datos personales para fines específicos (Oposición).</p>
      
      <p class="mb-4">Para ejercer cualquiera de estos derechos, puede contactarnos a través de WhatsApp al <strong>618 184 0889</strong> o <strong>814 700 9233</strong>.</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">Confidencialidad</h4>
      <p class="mb-4">Toda la información proporcionada será tratada con absoluta confidencialidad conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y la NOM-004-SSA3-2012 del Expediente Clínico.</p>
    `
  })
}

const openTermsConditions = () => {
  openModal({
    title: 'Términos y Condiciones',
    content: `
      <h3 class="text-xl font-bold mb-4 text-primary">Términos y Condiciones</h3>
      <p class="mb-4"><strong>Última actualización:</strong> Enero 2026</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">1. Aceptación de los Términos</h4>
      <p class="mb-4">Al acceder y utilizar el sitio web <strong>internistalaguna.com</strong> del Dr. Jeheiziel Palacios Quiñonez, usted acepta estar sujeto a estos Términos y Condiciones de uso.</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">2. Servicios Médicos</h4>
      <p class="mb-4">Este sitio web proporciona información sobre los servicios de <strong>medicina interna</strong> ofrecidos por el Dr. Jeheiziel Palacios Quiñonez. La información contenida en este sitio tiene carácter informativo y no sustituye la consulta médica presencial.</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">3. Uso del Sitio Web</h4>
      <p class="mb-4">El usuario se compromete a:</p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>No utilizar el sitio para fines ilegales</li>
        <li>No intentar acceder a áreas restringidas del servidor</li>
        <li>Proporcionar información veraz al solicitar citas</li>
        <li>Respetar la propiedad intelectual del contenido</li>
      </ul>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">4. Citas Médicas</h4>
      <p class="mb-4">Las citas agendadas a través de WhatsApp están sujetas a disponibilidad. Se solicita puntualidad y en caso de no poder asistir, avisar con al menos 24 horas de anticipación.</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">5. Limitación de Responsabilidad</h4>
      <p class="mb-4">El Dr. Jeheiziel Palacios Quiñonez no será responsable por daños derivados del uso de la información contenida en este sitio web sin la debida consulta médica presencial.</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">6. Propiedad Intelectual</h4>
      <p class="mb-4">Todo el contenido de este sitio web, incluyendo textos, imágenes, logotipos y diseño, es propiedad del Dr. Jeheiziel Palacios Quiñonez y está protegido por las leyes de propiedad intelectual.</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">7. Modificaciones</h4>
      <p class="mb-4">Nos reservamos el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigor desde su publicación en el sitio web.</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">8. Contacto</h4>
      <p class="mb-4">Para cualquier duda sobre estos términos, puede contactarnos a través de WhatsApp: <strong>618 184 0889</strong> o <strong>814 700 9233</strong>.</p>
    `
  })
}

const openCookiesPolicy = () => {
  openModal({
    title: 'Aviso de Cookies',
    content: `
      <h3 class="text-xl font-bold mb-4 text-primary">Aviso de Cookies</h3>
      <p class="mb-4"><strong>Última actualización:</strong> Enero 2026</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">¿Qué son las cookies?</h4>
      <p class="mb-4">Las cookies son pequeños archivos de texto que los sitios web colocan en su dispositivo mientras navega. Se utilizan ampliamente para hacer que los sitios web funcionen de manera más eficiente, así como para proporcionar información a los propietarios del sitio.</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">¿Qué cookies utilizamos?</h4>
      
      <p class="font-semibold mb-2">Cookies Esenciales</p>
      <p class="mb-4">Estas cookies son necesarias para el funcionamiento del sitio web y no pueden ser desactivadas. Generalmente solo se establecen en respuesta a acciones realizadas por usted, como establecer sus preferencias de privacidad, iniciar sesión o completar formularios.</p>
      
      <p class="font-semibold mb-2">Cookies de Rendimiento</p>
      <p class="mb-4">Nos permiten contar las visitas y fuentes de tráfico para medir y mejorar el rendimiento de nuestro sitio. Nos ayudan a saber qué páginas son las más y menos populares.</p>
      
      <p class="font-semibold mb-2">Cookies de Funcionalidad</p>
      <p class="mb-4">Permiten que el sitio web proporcione una funcionalidad y personalización mejoradas. Pueden ser establecidas por nosotros o por proveedores externos cuyos servicios hemos agregado a nuestras páginas.</p>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">¿Cómo gestionar las cookies?</h4>
      <p class="mb-4">Puede configurar su navegador para bloquear o alertarle sobre estas cookies, pero algunas partes del sitio podrían no funcionar correctamente. La mayoría de los navegadores permiten:</p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Ver las cookies almacenadas y eliminarlas individualmente</li>
        <li>Bloquear cookies de terceros</li>
        <li>Bloquear cookies de sitios específicos</li>
        <li>Bloquear todas las cookies</li>
        <li>Eliminar todas las cookies al cerrar el navegador</li>
      </ul>
      
      <h4 class="text-lg font-bold mt-6 mb-3 text-primary">Más información</h4>
      <p class="mb-4">Si tiene preguntas sobre nuestra política de cookies, puede contactarnos vía WhatsApp al <strong>618 184 0889</strong> o <strong>814 700 9233</strong>.</p>
    `
  })
}
</script>
