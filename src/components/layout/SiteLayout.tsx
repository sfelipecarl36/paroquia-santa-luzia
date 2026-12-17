import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import Header from '../Header'
import Footer from '../Footer'
import WhatsAppButton from '../WhatsAppButton'
import { LoadingState } from '../ui/States'
import { useReveal } from '../../hooks/useReveal'

/** Estrutura comum de todas as páginas públicas. */
export default function SiteLayout() {
  const { pathname } = useLocation()
  useReveal()

  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-3 z-[300] -translate-y-24 rounded-full bg-gold-400 px-5 py-3 text-sm font-semibold text-pine-900 shadow-lift transition focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>

      {/* key: o cabeçalho é remontado a cada página, preservando o sorteio verde/vermelho */}
      <Header key={pathname} />

      <main id="conteudo" tabIndex={-1} className="min-h-[60vh] outline-none">
        <Suspense fallback={<LoadingState className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  )
}
