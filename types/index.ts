// Type definitions for the project
export interface NavItem {
  id: string
  label: string
}

export interface Testimonial {
  id: number
  name: string
  location: string
  initials: string
  quote: string
}

export interface Service {
  id: number
  title: string
  description: string
  icon: object
}

export interface FAQ {
  id: number
  question: string
  answer: string
}

export interface ModalContent {
  title: string
  content: string
}

export interface ContactInfo {
  whatsapp: string[]
  phone: string
  addresses: Address[]
}

export interface Address {
  name: string
  street: string
  city: string
  state: string
  mapUrl: string
}
