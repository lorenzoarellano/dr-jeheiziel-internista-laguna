// Site configuration
export const siteConfig = {
  name: 'Dr. Jeheiziel Palacios Quiñonez',
  title: 'Médico Internista',
  description: 'Médico Internista certificado en la Región Laguna. Atención en Torreón y Gómez Palacio.',
  url: 'https://internistalaguna.com',
  
  contact: {
    whatsapp: {
      durango: '526181840889',
      coahuila: '528147009233'
    },
    phone: '8712222148',
    email: ''
  },
  
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com'
  },
  
  addresses: [
    {
      name: 'Centro Médico Galerías',
      street: 'Blvd. Independencia 2447',
      area: 'Ote. San Isidro',
      city: 'Torreón',
      state: 'Coahuila',
      coordinates: {
        lat: 25.5428,
        lng: -103.4068
      }
    },
    {
      name: 'EUROMEDICA',
      street: 'Carretera Torreón-Matamoros 6301',
      area: 'Gustavo Díaz Ordaz',
      city: 'Torreón',
      state: 'Coahuila',
      phone: '871 222 2148',
      coordinates: {
        lat: 25.56,
        lng: -103.4
      }
    }
  ],
  
  credentials: {
    degree: 'Médico Cirujano',
    university: 'UJED/FAMEN',
    license: '11580490',
    specialty: 'Medicina Interna',
    specialtyUniversity: 'Universidad de Monterrey / Centro Médico Monterrey UMAE 25',
    specialtyLicense: '13390130',
    certification: 'CMIM'
  }
}

export const getWhatsAppLink = (number: string, message: string = 'Hola Dr. Jeheiziel, me gustaría agendar una cita') => {
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${number}?text=${encodedMessage}`
}
