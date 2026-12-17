import { useEffect } from 'react'

/**
 * Revelação progressiva de elementos marcados com `data-reveal`.
 *
 * O estado visível é gravado no atributo `data-shown` (e não em className),
 * para que re-renderizações do React não desfaçam a revelação.
 * Elementos inseridos depois (dados do Supabase, troca de rota) são
 * observados automaticamente. `prefers-reduced-motion` é tratado no CSS.
 */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const root = document.documentElement
    root.classList.add('js-reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-shown', '')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' },
    )

    const varrer = () => {
      document.querySelectorAll('[data-reveal]:not([data-shown])').forEach((el) => {
        observer.observe(el)
      })
    }

    varrer()

    let quadro = 0
    const mutation = new MutationObserver(() => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(varrer)
    })

    mutation.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(quadro)
      observer.disconnect()
      mutation.disconnect()
    }
  }, [])
}
