import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock3, Heart, MapPin } from 'lucide-react'

import { linkWhatsApp, site } from '../config/site'
import { BrandIcon, SocialLinks } from './ui/SocialIcons'
import { whatsappPath } from '../config/redes'

const colunas = [
  {
    titulo: 'A paróquia',
    links: [
      { label: 'Nossa história', path: '/paroquia' },
      { label: 'Pastorais e movimentos', path: '/pastorais' },
      { label: 'Galeria de fotos', path: '/galeria' },
    ],
  },
  {
    titulo: 'Participe',
    links: [
      { label: 'Horários das missas', path: '/missas' },
      { label: 'Notícias e avisos', path: '/noticias' },
      { label: 'Dízimo e doações', path: '/doacoes' },
      { label: 'Fale conosco', path: '/contato' },
    ],
  },
]

const ano = new Date().getFullYear()

export default function Footer() {

  return (
    <footer className="on-dark grain relative overflow-hidden bg-pine-950 text-white">
      <span
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #d9c58a 30%, #d9c58a 70%, transparent)' }}
        aria-hidden="true"
      />

      {/* Arco decorativo */}
      <svg
        className="pointer-events-none absolute -left-40 top-24 h-[560px] w-auto text-gold-400/[0.07]"
        viewBox="0 0 400 560"
        fill="none"
        aria-hidden="true"
      >
        <path d="M20 560V200C20 100.6 100.6 20 200 20s180 80.6 180 180v360" stroke="currentColor" strokeWidth="1.5" />
        <path d="M80 560V210c0-66.3 53.7-120 120-120s120 53.7 120 120v350" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* Chamada institucional */}
      <div className="container-site relative border-b border-white/10 py-16 md:py-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <span className="eyebrow">Será uma alegria receber você</span>
            <p className="display display-md mt-5 max-w-3xl">
              Venha celebrar a fé <em>em comunidade.</em>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/missas" className="btn btn-gold">
              Horários das missas
              <ArrowUpRight size={16} className="btn-arrow-up" aria-hidden="true" />
            </Link>
            <Link to="/contato" className="btn btn-ghost-light">
              Como chegar
            </Link>
          </div>
        </div>
      </div>

      <div className="container-site relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1.1fr] lg:gap-10">
        {/* Identidade */}
        <div>
          <Link to="/" className="inline-flex items-center gap-4 rounded-lg" aria-label="Página inicial">
            <img
              src="/images/brasao-paroquia-sm.webp"
              alt="Brasão da Paróquia Santa Luzia do Bom Futuro"
              width={88}
              height={88}
              loading="lazy"
              className="h-[88px] w-[88px] object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
            />
            <span className="leading-none">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                Paróquia
              </span>
              <span className="mt-2 block font-display text-[2.1rem] font-semibold">
                Santa Luzia
              </span>
              <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70">
                do Bom Futuro
              </span>
            </span>
          </Link>

          <p className="mt-7 max-w-sm text-sm leading-7 text-white/65">
            Uma comunidade de fé, esperança e amor, caminhando junta na missão
            de evangelizar, acolher e servir sob a proteção de Santa Luzia.
          </p>

          <SocialLinks className="mt-7" />
        </div>

        {/* Navegação */}
        {colunas.map((coluna) => (
          <nav key={coluna.titulo} aria-label={coluna.titulo}>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold-400">
              {coluna.titulo}
            </h2>
            <ul className="mt-6 grid gap-3.5">
              {coluna.links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="-translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Contato */}
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold-400">
            Contato
          </h2>

          <address className="mt-6 grid gap-5 not-italic">
            <a
              href={site.mapa.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 text-sm leading-6 text-white/70 transition hover:text-white"
            >
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold-400" aria-hidden="true" />
              <span>
                {site.endereco.logradouro} – {site.endereco.bairro}
                <br />
                {site.endereco.cidade} – {site.endereco.uf}, {site.endereco.cep}
                <span className="mt-1 block text-xs font-semibold text-gold-300 underline-offset-4 group-hover:underline">
                  Abrir no mapa
                </span>
              </span>
            </a>

            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-white/70 transition hover:text-white"
            >
              <BrandIcon path={whatsappPath} size={16} className="text-gold-400" />
              {site.whatsapp.exibicao}
            </a>

            <p className="flex items-start gap-3 text-sm leading-6 text-white/70">
              <Clock3 size={17} className="mt-0.5 shrink-0 text-gold-400" aria-hidden="true" />
              <span>
                Secretaria · {site.secretaria.dias}
                <br />
                {site.secretaria.manha} e {site.secretaria.tarde}
              </span>
            </p>
          </address>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-center text-xs text-white/50 md:flex-row md:text-left">
          <p>
            © {ano} {site.nome} · {site.arquidiocese}
          </p>
          <p className="inline-flex items-center gap-2">
            Feito com
            <Heart size={12} className="fill-gold-400 text-gold-400" aria-label="amor" />
            para nossa comunidade
          </p>
        </div>
      </div>
    </footer>
  )
}
