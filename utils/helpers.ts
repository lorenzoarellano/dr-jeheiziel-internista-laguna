/**
 * Utility functions for the site
 */

/**
 * Format phone number for display
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`
  }
  return phone
}

/**
 * Create WhatsApp link
 */
export const createWhatsAppLink = (number: string, message?: string): string => {
  const baseUrl = 'https://wa.me/'
  const cleanNumber = number.replace(/\D/g, '')
  const fullNumber = cleanNumber.startsWith('52') ? cleanNumber : `52${cleanNumber}`
  
  if (message) {
    return `${baseUrl}${fullNumber}?text=${encodeURIComponent(message)}`
  }
  return `${baseUrl}${fullNumber}`
}

/**
 * Smooth scroll to element
 */
export const smoothScrollTo = (elementId: string, offset: number = 80): void => {
  if (typeof window === 'undefined') return
  
  const element = document.getElementById(elementId)
  if (element) {
    const top = element.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({
      top,
      behavior: 'smooth'
    })
  }
}

/**
 * Debounce function
 */
export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout> | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * Throttle function
 */
export const throttle = <T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}
