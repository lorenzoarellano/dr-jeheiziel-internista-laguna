import { ref } from 'vue'

export interface ModalContent {
  title: string
  content: string
}

const isOpen = ref(false)
const modalContent = ref<ModalContent>({ title: '', content: '' })

export const useModal = () => {
  const openModal = (content: ModalContent) => {
    modalContent.value = content
    isOpen.value = true
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    isOpen.value = false
    document.body.style.overflow = ''
  }

  return {
    isOpen,
    modalContent,
    openModal,
    closeModal
  }
}
