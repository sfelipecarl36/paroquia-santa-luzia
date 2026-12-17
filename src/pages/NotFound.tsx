import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import { navegacaoPrincipal } from '../config/site'

export default function NotFound() {
  return (
    <>
      <SEO
        title="Página não encontrada"
        description="A página que você procura não está disponível."
        noindex
      />

      <section className="section bg-ivory">
        <div className="container-narrow text-center">
          <p className="numeral text-[7rem] font-semibold leading-none text-gold-500 md:text-[9rem]">404</p>
          <h1 className="display display-md mt-4">
            Esta página <em>não foi encontrada.</em>
          </h1>
          <p className="lead mx-auto mt-6 max-w-lg">
            O endereço pode ter mudado ou não existe mais. Que tal continuar por um
            destes caminhos?
          </p>

          <ul className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-2">
            {navegacaoPrincipal.slice(1).map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="inline-block rounded-full border border-sand bg-white px-4 py-2 text-sm font-medium text-pine-800 transition hover:border-pine-800"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link to="/" className="btn btn-lg mt-10">
            Voltar ao início
            <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
