import { useEffect } from 'react'

/** Bloqueia a rolagem do documento enquanto `ativo` for verdadeiro. */
export function useScrollLock(ativo: boolean) {
  useEffect(() => {
    if (!ativo) return

    const larguraBarra = window.innerWidth - document.documentElement.clientWidth
    document.body.style.paddingRight = larguraBarra > 0 ? `${larguraBarra}px` : ''
    document.body.classList.add('is-locked')

    return () => {
      document.body.classList.remove('is-locked')
      document.body.style.paddingRight = ''
    }
  }, [ativo])
}
