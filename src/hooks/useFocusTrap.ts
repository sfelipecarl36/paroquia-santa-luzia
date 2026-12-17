import { useEffect, useRef } from 'react'

const FOCAVEIS =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Mantém o foco dentro do container, fecha com Esc e devolve o foco ao sair. */
export function useFocusTrap(
  ativo: boolean,
  containerRef: React.RefObject<HTMLElement | null>,
  onClose: () => void,
) {
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!ativo) return
    const container = containerRef.current
    if (!container) return

    const anterior = document.activeElement as HTMLElement | null

    const primeiro =
      container.querySelector<HTMLElement>('[data-autofocus]') ||
      container.querySelector<HTMLElement>(FOCAVEIS)
    ;(primeiro || container).focus({ preventScroll: true })

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab' || !container) return

      const elementos = Array.from(
        container.querySelectorAll<HTMLElement>(FOCAVEIS),
      ).filter((el) => el.offsetParent !== null)

      if (elementos.length === 0) return

      const inicio = elementos[0]
      const fim = elementos[elementos.length - 1]

      if (event.shiftKey && document.activeElement === inicio) {
        event.preventDefault()
        fim.focus()
      } else if (!event.shiftKey && document.activeElement === fim) {
        event.preventDefault()
        inicio.focus()
      }
    }

    document.addEventListener('keydown', handleKey)

    return () => {
      document.removeEventListener('keydown', handleKey)
      anterior?.focus?.({ preventScroll: true })
    }
  }, [ativo, containerRef])
}
