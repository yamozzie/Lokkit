import shell from './modal.html?raw'

type OpenModalOptions = {
  contentHtml: string
  onMount?: (modalEl: HTMLElement) => void
  closeOnEsc?: boolean
  closeOnOverlayClick?: boolean
}

let currentModal: HTMLElement | null = null
let escHandler: ((e: KeyboardEvent) => void) | null = null

function getModalRoot(): HTMLElement {
  const root = document.getElementById('modal-root')
  if (!root) {
    throw new Error('modal-root not found. Add <div id="modal-root"></div> to web/index.html')
  }
  return root
}

export function closeModal(): void {
  if (escHandler) {
    document.removeEventListener('keydown', escHandler)
    escHandler = null
  }

  currentModal?.remove()
  currentModal = null

  document.body.style.overflow = ''
}

export function openModal(options: OpenModalOptions): void {
  closeModal()

  const root = getModalRoot()
  root.insertAdjacentHTML('beforeend', shell)

  const modalEl = root.querySelector('.modal:last-child') as HTMLElement | null
  if (!modalEl) throw new Error('Modal element not found after insert')

  currentModal = modalEl

  const overlay = modalEl.querySelector('.modal__overlay') as HTMLElement | null
  const body = modalEl.querySelector('.modal__body') as HTMLElement | null
  const closeBtn = modalEl.querySelector('.modal__close') as HTMLButtonElement | null

  if (!overlay) throw new Error('modal__overlay not found in template')
  if (!body) throw new Error('modal__body not found in template')
  if (!closeBtn) throw new Error('modal__close not found in template')

  body.innerHTML = options.contentHtml

  closeBtn.addEventListener('click', () => closeModal())

  const closeOnOverlayClick = options.closeOnOverlayClick ?? true
  if (closeOnOverlayClick) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal()
    })
  }

  const closeOnEsc = options.closeOnEsc ?? true
  if (closeOnEsc) {
    escHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    document.addEventListener('keydown', escHandler)
  }

  document.body.style.overflow = 'hidden'

  options.onMount?.(modalEl)
}