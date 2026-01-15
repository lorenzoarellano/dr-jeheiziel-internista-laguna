// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  
  ssr: true,
  
  app: {
    head: {
      htmlAttrs: {
        lang: 'es-MX'
      },
      title: 'Dr. Jeheiziel Palacios Quiñonez | Médico Internista en Torreón y Gómez Palacio',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Médico Internista certificado en la Región Laguna. Especialista en enfermedades crónicas, diabetes, hipertensión y más. Atención en Torreón, Coahuila y Gómez Palacio, Durango. Agenda tu cita hoy.' 
        },
        { name: 'keywords', content: 'médico internista torreón, internista gómez palacio, medicina interna laguna, doctor internista durango, especialista enfermedades crónicas, diabetes, hipertensión, Dr. Jeheiziel Palacios' },
        { name: 'author', content: 'Dr. Jeheiziel Palacios Quiñonez' },
        { name: 'robots', content: 'index, follow' },
        { name: 'googlebot', content: 'index, follow' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'es_MX' },
        { property: 'og:site_name', content: 'Dr. Jeheiziel Palacios Quiñonez - Médico Internista' },
        { property: 'og:title', content: 'Dr. Jeheiziel Palacios Quiñonez | Médico Internista en Torreón y Gómez Palacio' },
        { property: 'og:description', content: 'Médico Internista certificado en la Región Laguna. Atención integral y personalizada en Torreón y Gómez Palacio.' },
        { property: 'og:url', content: 'https://internistalaguna.com' },
        { property: 'og:image', content: 'https://internistalaguna.com/social-share-cover.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Dr. Jeheiziel Palacios Quiñonez - Médico Internista en Torreón y Gómez Palacio' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Dr. Jeheiziel Palacios Quiñonez | Médico Internista' },
        { name: 'twitter:description', content: 'Médico Internista certificado en la Región Laguna. Agenda tu cita hoy.' },
        { name: 'twitter:image', content: 'https://internistalaguna.com/social-share-cover.jpg' },
        { name: 'geo.region', content: 'MX-DUR' },
        { name: 'geo.placename', content: 'Torreón, Gómez Palacio' },
        { name: 'geo.position', content: '25.5428;-103.4068' },
        { name: 'ICBM', content: '25.5428, -103.4068' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'canonical', href: 'https://internistalaguna.com' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        // Hreflang para SEO regional
        { rel: 'alternate', hreflang: 'es-MX', href: 'https://internistalaguna.com' },
        { rel: 'alternate', hreflang: 'es', href: 'https://internistalaguna.com' },
        { rel: 'alternate', hreflang: 'x-default', href: 'https://internistalaguna.com' }
      ],
      script: [
        // Google Analytics
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=G-RZY1KKWGM3',
          async: true
        },
        {
          innerHTML: `window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-RZY1KKWGM3');`
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Physician",
            "@id": "https://internistalaguna.com/#physician",
            "name": "Dr. Jeheiziel Palacios Quiñonez",
            "givenName": "Jeheiziel",
            "familyName": "Palacios Quiñonez",
            "honorificPrefix": "Dr.",
            "jobTitle": "Médico Internista",
            "description": "Médico Internista certificado por el CMIM, especializado en el diagnóstico y tratamiento de enfermedades crónicas en adultos. Atención en Torreón, Coahuila y Gómez Palacio, Durango.",
            "url": "https://internistalaguna.com",
            "image": "https://internistalaguna.com/hero.webp",
            "telephone": ["+52 618 184 0889", "+52 814 700 9233"],
            "email": "contacto@internistalaguna.com",
            "address": [
              {
                "@type": "PostalAddress",
                "name": "Centro Médico Galerías",
                "streetAddress": "Blvd. Independencia 2447, San Isidro",
                "addressLocality": "Torreón",
                "addressRegion": "Coahuila",
                "postalCode": "27100",
                "addressCountry": "MX"
              },
              {
                "@type": "PostalAddress",
                "name": "EUROMEDICA",
                "streetAddress": "Carretera Torreón-Matamoros 6301, Gustavo Díaz Ordaz",
                "addressLocality": "Torreón",
                "addressRegion": "Coahuila",
                "addressCountry": "MX"
              }
            ],
            "medicalSpecialty": ["InternalMedicine", "Endocrinology"],
            "availableService": [
              {
                "@type": "MedicalProcedure",
                "name": "Diagnóstico de enfermedades crónicas",
                "description": "Evaluación integral para identificar y diagnosticar enfermedades crónicas en adultos"
              },
              {
                "@type": "MedicalProcedure",
                "name": "Control de diabetes mellitus",
                "description": "Manejo especializado de diabetes tipo 1, tipo 2 y gestacional"
              },
              {
                "@type": "MedicalProcedure",
                "name": "Manejo de hipertensión arterial",
                "description": "Tratamiento y control de la presión arterial alta"
              },
              {
                "@type": "MedicalProcedure",
                "name": "Valoración preoperatoria",
                "description": "Evaluación médica integral antes de procedimientos quirúrgicos"
              },
              {
                "@type": "MedicalProcedure",
                "name": "Check up integral",
                "description": "Evaluación completa del estado de salud con estudios de laboratorio personalizados"
              },
              {
                "@type": "MedicalProcedure",
                "name": "Segunda opinión médica",
                "description": "Revisión objetiva y profesional de diagnósticos y tratamientos previos"
              }
            ],
            "areaServed": [
              {
                "@type": "City",
                "name": "Torreón",
                "containedInPlace": {
                  "@type": "State",
                  "name": "Coahuila"
                }
              },
              {
                "@type": "City",
                "name": "Gómez Palacio",
                "containedInPlace": {
                  "@type": "State",
                  "name": "Durango"
                }
              },
              {
                "@type": "City",
                "name": "Lerdo",
                "containedInPlace": {
                  "@type": "State",
                  "name": "Durango"
                }
              }
            ],
            "alumniOf": [
              {
                "@type": "EducationalOrganization",
                "name": "Facultad de Medicina UJED/FAMEN"
              },
              {
                "@type": "EducationalOrganization",
                "name": "Universidad de Monterrey - Centro Médico Monterrey UMAE 25"
              }
            ],
            "hasCredential": [
              {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Cédula Profesional",
                "recognizedBy": {
                  "@type": "Organization",
                  "name": "SEP México"
                },
                "identifier": "11580490"
              },
              {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Cédula de Especialidad",
                "recognizedBy": {
                  "@type": "Organization",
                  "name": "SEP México"
                },
                "identifier": "13390130"
              },
              {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Certificación Médica",
                "recognizedBy": {
                  "@type": "Organization",
                  "name": "Consejo Mexicano de Medicina Interna (CMIM)"
                }
              }
            ],
            "sameAs": [
              "https://facebook.com",
              "https://instagram.com"
            ]
          })
        },
        // Person Schema
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": "https://internistalaguna.com/#person",
            "name": "Dr. Jeheiziel Palacios Quiñonez",
            "givenName": "Jeheiziel",
            "familyName": "Palacios Quiñonez",
            "honorificPrefix": "Dr.",
            "jobTitle": "Médico Internista",
            "worksFor": {
              "@type": "MedicalBusiness",
              "name": "Consultorio Dr. Jeheiziel Palacios Quiñonez"
            },
            "knowsAbout": ["Medicina Interna", "Diabetes", "Hipertensión", "Enfermedades Crónicas", "Valoración Preoperatoria"],
            "nationality": {
              "@type": "Country",
              "name": "México"
            }
          })
        },
        // MedicalBusiness Schema - Centro Médico Galerías
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "@id": "https://internistalaguna.com/#galerias",
            "name": "Dr. Jeheiziel Palacios - Centro Médico Galerías",
            "image": "https://internistalaguna.com/logo-principal.webp",
            "priceRange": "$$",
            "telephone": "+52 618 184 0889",
            "url": "https://internistalaguna.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Blvd. Independencia 2447, Centro Médico Galerías",
              "addressLocality": "Torreón",
              "addressRegion": "Coahuila",
              "postalCode": "27100",
              "addressCountry": "MX"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 25.5428,
              "longitude": -103.4068
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "15:00",
              "closes": "20:00"
            },
            "medicalSpecialty": "InternalMedicine",
            "isAcceptingNewPatients": true,
            "availableService": ["Consulta de Medicina Interna", "Control de Diabetes", "Manejo de Hipertensión", "Valoración Preoperatoria", "Check Up Integral"]
          })
        },
        // MedicalBusiness Schema - EUROMEDICA
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "@id": "https://internistalaguna.com/#euromedica",
            "name": "Dr. Jeheiziel Palacios - EUROMEDICA",
            "image": "https://internistalaguna.com/logo-principal.webp",
            "priceRange": "$$",
            "telephone": "+52 871 222 2148",
            "url": "https://internistalaguna.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Carretera Torreón-Matamoros 6301, Gustavo Díaz Ordaz",
              "addressLocality": "Torreón",
              "addressRegion": "Coahuila",
              "addressCountry": "MX"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 25.56,
              "longitude": -103.40
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "17:00",
              "closes": "21:00"
            },
            "medicalSpecialty": "InternalMedicine",
            "isAcceptingNewPatients": true
          })
        },
        // Organization Schema
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://internistalaguna.com/#organization",
            "name": "Consultorio Dr. Jeheiziel Palacios Quiñonez",
            "alternateName": "Internista Laguna",
            "url": "https://internistalaguna.com",
            "logo": "https://internistalaguna.com/logo-principal.webp",
            "image": "https://internistalaguna.com/social-share-cover.jpg",
            "description": "Consultorio de Medicina Interna especializado en el diagnóstico y tratamiento de enfermedades crónicas en la Región Laguna",
            "telephone": ["+52 618 184 0889", "+52 814 700 9233"],
            "areaServed": ["Torreón", "Gómez Palacio", "Lerdo", "Región Laguna"],
            "sameAs": [
              "https://facebook.com",
              "https://instagram.com"
            ],
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+52 618 184 0889",
              "contactType": "customer service",
              "availableLanguage": "Spanish",
              "areaServed": "MX"
            }
          })
        },
        // FAQPage Schema - Completo con todas las FAQs
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "¿Qué es un médico internista y qué enfermedades trata?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Un médico internista es un especialista en medicina interna que se enfoca en el diagnóstico, tratamiento y prevención de enfermedades en adultos. Trata condiciones como diabetes mellitus, hipertensión arterial, enfermedades del corazón, pulmón, riñón, tiroides, infecciones complejas y síndromes metabólicos."
                }
              },
              {
                "@type": "Question",
                "name": "¿Cuáles son los horarios y ubicaciones de consulta del Dr. Jeheiziel?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "El Dr. Jeheiziel atiende en Centro Médico Galerías (Blvd. Independencia 2447, Torreón) de lunes a viernes de 3:00 PM a 8:00 PM, y en EUROMEDICA (Carretera Torreón-Matamoros 6301) con consultas vespertinas previa cita. Contacte por WhatsApp al 618 184 0889 o 814 700 9233."
                }
              },
              {
                "@type": "Question",
                "name": "¿Cómo puedo agendar una cita con el Dr. Jeheiziel Palacios?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Puede agendar su cita de forma rápida y sencilla a través de WhatsApp. Envíe un mensaje al 618 184 0889 o 814 700 9233 indicando el motivo de su consulta y le responderán para confirmar la fecha y hora."
                }
              },
              {
                "@type": "Question",
                "name": "¿Qué debo llevar a mi primera consulta de medicina interna?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Para su primera consulta debe llevar: identificación oficial, estudios de laboratorio recientes, radiografías o estudios de imagen previos, lista de medicamentos que toma actualmente, y resúmenes médicos de otros especialistas si los tiene."
                }
              },
              {
                "@type": "Question",
                "name": "¿Cuánto dura una consulta de medicina interna?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Una consulta de primera vez dura entre 45 minutos a 1 hora, incluyendo historia clínica completa, exploración física y explicación del plan de tratamiento. Las consultas de seguimiento duran aproximadamente 20-30 minutos."
                }
              },
              {
                "@type": "Question",
                "name": "¿Qué es una valoración preoperatoria y cuándo la necesito?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "La valoración preoperatoria es una evaluación médica integral antes de cualquier procedimiento quirúrgico. Identifica factores de riesgo y optimiza su estado de salud. Es especialmente importante si tiene enfermedades crónicas como diabetes, hipertensión o problemas cardíacos."
                }
              },
              {
                "@type": "Question",
                "name": "¿Qué incluye un check up integral?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "El check up integral incluye: historia clínica completa, exploración física de todos los sistemas, evaluación de riesgos cardiovasculares y metabólicos, solicitud de estudios de laboratorio personalizados, interpretación de resultados y plan de prevención con recomendaciones."
                }
              },
              {
                "@type": "Question",
                "name": "¿El Dr. Jeheiziel atiende emergencias médicas?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Sí, el Dr. Jeheiziel atiende emergencias médicas. Puede contactarlo directamente por WhatsApp para evaluar su caso y recibir atención inmediata. En casos de emergencias graves que requieran atención hospitalaria, le orientará sobre los pasos a seguir."
                }
              },
              {
                "@type": "Question",
                "name": "¿Puedo solicitar una segunda opinión médica?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Por supuesto. La segunda opinión médica es un derecho de todo paciente. El Dr. Jeheiziel puede revisar su caso de manera objetiva y profesional para ayudarle a tomar la mejor decisión sobre su salud. Traiga todos sus estudios y documentación médica."
                }
              }
            ]
          })
        },
        // HowTo Schema - Cómo agendar cita
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "Cómo agendar una cita con el Dr. Jeheiziel Palacios",
            "description": "Pasos sencillos para agendar una consulta de medicina interna en Torreón o Gómez Palacio",
            "totalTime": "PT5M",
            "tool": {
              "@type": "HowToTool",
              "name": "WhatsApp"
            },
            "step": [
              {
                "@type": "HowToStep",
                "position": 1,
                "name": "Contactar por WhatsApp",
                "text": "Envíe un mensaje de WhatsApp al 618 184 0889 o 814 700 9233"
              },
              {
                "@type": "HowToStep",
                "position": 2,
                "name": "Indicar motivo de consulta",
                "text": "Describa brevemente el motivo de su consulta o los síntomas que presenta"
              },
              {
                "@type": "HowToStep",
                "position": 3,
                "name": "Elegir ubicación",
                "text": "Seleccione su ubicación preferida: Centro Médico Galerías o EUROMEDICA en Torreón"
              },
              {
                "@type": "HowToStep",
                "position": 4,
                "name": "Confirmar fecha y hora",
                "text": "Reciba confirmación de la fecha y hora de su cita médica"
              }
            ]
          })
        },
        // AggregateRating Schema - Testimonios
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "name": "Dr. Jeheiziel Palacios Quiñonez - Médico Internista",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "5",
              "bestRating": "5",
              "worstRating": "1",
              "ratingCount": "50",
              "reviewCount": "50"
            },
            "review": [
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "María González"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "El Dr. Jeheiziel es un excelente médico. Me ayudó a controlar mi diabetes de manera integral. Su atención es muy personalizada."
              },
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Roberto Hernández"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "Después de años buscando un buen internista, encontré al Dr. Palacios. Su diagnóstico fue preciso y el tratamiento muy efectivo."
              },
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Carmen Rodríguez"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "La atención del doctor es excepcional. Me realizó un check up integral muy completo y detectó problemas que otros médicos pasaron por alto."
              }
            ]
          })
        },
        // BreadcrumbList Schema
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Inicio",
                "item": "https://internistalaguna.com"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Médico Internista en Torreón",
                "item": "https://internistalaguna.com/#servicios"
              }
            ]
          })
        },
        // WebSite Schema
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Dr. Jeheiziel Palacios Quiñonez - Médico Internista",
            "alternateName": "Internista Laguna",
            "url": "https://internistalaguna.com",
            "description": "Sitio web oficial del Dr. Jeheiziel Palacios Quiñonez, Médico Internista certificado en Torreón y Gómez Palacio",
            "inLanguage": "es-MX",
            "publisher": {
              "@type": "Organization",
              "name": "Consultorio Dr. Jeheiziel Palacios Quiñonez"
            },
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://internistalaguna.com/?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })
        },
        // Service Schema
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Consulta de Medicina Interna",
            "provider": {
              "@type": "Physician",
              "name": "Dr. Jeheiziel Palacios Quiñonez"
            },
            "areaServed": {
              "@type": "GeoCircle",
              "geoMidpoint": {
                "@type": "GeoCoordinates",
                "latitude": 25.5428,
                "longitude": -103.4068
              },
              "geoRadius": "50000"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Servicios de Medicina Interna",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Consulta de Primera Vez",
                    "description": "Consulta integral de medicina interna de 45 minutos a 1 hora"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Consulta de Seguimiento",
                    "description": "Consulta de seguimiento de 20-30 minutos"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Check Up Integral",
                    "description": "Evaluación completa del estado de salud con estudios personalizados"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Valoración Preoperatoria",
                    "description": "Evaluación médica antes de procedimientos quirúrgicos"
                  }
                }
              ]
            }
          })
        }
      ]
    }
  },
  
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    '@nuxt/eslint'
  ],
  
  tailwindcss: {
    configPath: 'tailwind.config.ts',
    cssPath: '~/assets/css/main.css',
    exposeConfig: false,
    viewer: true
  },
  
  googleFonts: {
    families: {
      Montserrat: [300, 400, 500, 600, 700, 800]
    },
    display: 'swap',
    prefetch: true,
    preconnect: true,
    preload: true
  },
  
  image: {
    quality: 80,
    format: ['webp', 'avif'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536
    }
  },
  
  robots: {
    rules: [
      { UserAgent: '*', Allow: '/' },
      { UserAgent: 'GPTBot', Allow: '/' },
      { UserAgent: 'ChatGPT-User', Allow: '/' },
      { UserAgent: 'Google-Extended', Allow: '/' }
    ],
    sitemap: 'https://internistalaguna.com/sitemap.xml'
  },
  
  sitemap: {
    sources: ['/'],
    xsl: false
  },
  
  css: ['~/assets/css/main.css'],
  
  nitro: {
    compressPublicAssets: true,
    minify: true
  },
  
  experimental: {
    payloadExtraction: true,
    renderJsonPayloads: true
  },
  
  routeRules: {
    '/': { prerender: true }
  }
})
