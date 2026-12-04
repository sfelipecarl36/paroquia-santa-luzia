
import { Link } from 'react-router-dom'
import {
  MapPin,
  ExternalLink,
  Heart,
  ArrowUpRight,
  Church,
  Clock3,
} from 'lucide-react'
import {
  siInstagram,
  siFacebook,
  siWhatsapp,
} from 'simple-icons'

function BrandIcon({
  path,
  label,
}: {
  path: string
  label: string
}) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path d={path} />
    </svg>
  )
}

const navigation = [
  { label: 'Nossa Paróquia', path: '/paroquia' },
  { label: 'Notícias', path: '/noticias' },
  { label: 'Horários das Missas', path: '/missas' },
  { label: 'Dízimo e Doações', path: '/doacoes' },
  { label: 'Pastorais', path: '/pastorais' },
  { label: 'Galeria', path: '/galeria' },
  { label: 'Fale Conosco', path: '/contato' },
]

export default function Footer() {
  const endereco =
    'Rua Bragança, 103A – Parque Verde, Belém - PA, 66633-630'

  return (
    <footer className="relative overflow-hidden bg-[#102f22] text-white">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#d9c58a] to-transparent" />

      <div className="pointer-events-none absolute -right-40 -top-40 h-[430px] w-[430px] rounded-full border border-[#d9c58a]/10" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-[300px] w-[300px] rounded-full border border-[#d9c58a]/10" />
      <div className="pointer-events-none absolute -bottom-52 -left-40 h-[430px] w-[430px] rounded-full border border-[#d9c58a]/10" />

      <div className="relative mx-auto max-w-[1440px] px-6 pb-12 pt-16 sm:px-10 lg:px-14 lg:pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_0.75fr_1fr] lg:gap-16">

          {/* Identidade paroquial */}
          <div>
            <Link
              to="/"
              className="group inline-flex items-center gap-5"
            >
              <div className="flex h-[112px] w-[112px] shrink-0 items-center justify-center transition duration-300 group-hover:-translate-y-1 sm:h-[130px] sm:w-[130px]">
                <img
                  src="/images/brasao-paroquia.png"
                  alt="Brasão da Paróquia Santa Luzia do Bom Futuro"
                  className="h-full w-full object-contain drop-shadow-[0_5px_12px_rgba(0,0,0,0.25)]"
                />
              </div>

              <div className="leading-none">
                <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-[#d9c58a]">
                  Paróquia
                </span>

                <span className="mt-2 block font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Santa Luzia
                </span>

                <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#d9c58a]">
                  Do Bom Futuro
                </span>
              </div>
            </Link>

            <p className="mt-7 pt-2 max-w-md text-sm leading-7 text-white/70">
              Uma comunidade de fé, esperança e amor. Caminhando juntos
              na missão de evangelizar, acolher e servir, sob a proteção
              de Santa Luzia.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#d9c58a]" />
              <span className="font-serif text-sm italic text-[#d9c58a]">
                Fé que ilumina caminhos.
              </span>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://www.instagram.com/paroquiasantaluziabomfuturo/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da paróquia"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a] hover:text-[#173d2b]"
              >
                <BrandIcon path={siInstagram.path} label="Instagram" />
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61554055960689"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da paróquia"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a] hover:text-[#173d2b]"
              >
                <BrandIcon path={siFacebook.path} label="Facebook" />
              </a>

              <a
                href="https://wa.me/5591983794121"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da paróquia"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition duration-300 hover:-translate-y-1 hover:border-[#d9c58a] hover:bg-[#d9c58a] hover:text-[#173d2b]"
              >
                <BrandIcon path={siWhatsapp.path} label="WhatsApp" />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div>
            <div className="mb-7">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d9c58a]">
                Explore
              </span>

              <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                Navegação
              </h3>

              <div className="mt-4 h-px w-12 bg-[#d9c58a]" />
            </div>

            <nav className="grid gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group flex w-fit items-center gap-2 text-sm text-white/65 transition duration-200 hover:translate-x-1 hover:text-[#e8d8a8]"
                >
                  <span className="h-1 w-1 rounded-full bg-[#b89555] transition group-hover:scale-150" />
                  {item.label}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition group-hover:opacity-100"
                  />
                </Link>
              ))}
            </nav>
          </div>

          {/* Contato */}
          <div>
            <div className="mb-7">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d9c58a]">
                Estamos aqui
              </span>

              <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                Entre em contato
              </h3>

              <div className="mt-4 h-px w-12 bg-[#d9c58a]" />
            </div>

            <div className="grid gap-6">
              <a
                href="https://www.google.com/maps/place/Par%C3%B3quia+Santa+Luzia+do+Bom+Futuro/@-1.3688296,-48.4396789,18.75z/data=!4m6!3m5!1s0x92a461d4cfdc3283:0x262032cb7b7118ec!8m2!3d-1.368678!4d-48.4394465!16s%2Fg%2F11bzzzcm1m"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d9c58a]/20 bg-[#d9c58a]/10 text-[#d9c58a] transition group-hover:bg-[#d9c58a] group-hover:text-[#173d2b]">
                  <MapPin size={18} />
                </div>

                <div className="min-w-0">
                  <span className="block text-xs font-bold text-white">
                    Nossa localização
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-white/60 transition group-hover:text-white/90">
                    {endereco}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#d9c58a]">
                    Ver no mapa
                    <ExternalLink size={12} />
                  </span>
                </div>
              </a>

              <a
                href="https://wa.me/5591983794121"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d9c58a]/20 bg-[#d9c58a]/10 text-[#d9c58a] transition group-hover:bg-[#d9c58a] group-hover:text-[#173d2b]">
                  <BrandIcon path={siWhatsapp.path} label="WhatsApp" />
                </div>

                <div>
                  <span className="block text-xs font-bold text-white">
                    WhatsApp
                  </span>
                  <span className="mt-1 block text-sm text-white/65 group-hover:text-white">
                    (91) 98379-4121
                  </span>
                </div>
                <ArrowUpRight size={14} className="ml-auto text-white/40 transition group-hover:text-[#d9c58a]" />
              </a>
            </div>

            <Link
              to="/doacoes"
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl border border-[#d9c58a]/50 bg-[#d9c58a] px-5 py-4 text-sm font-bold text-[#173d2b] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#ead9a7]"
            >
              <Heart size={17} />
              Contribua com nossa missão
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Mensagem institucional */}
        <div className="mt-16 rounded-2xl border border-[#d9c58a]/20 bg-white/[0.035] px-6 py-7 text-center sm:px-10">
          <Church
            size={23}
            className="mx-auto mb-3 text-[#d9c58a]"
          />
          <p className="font-serif text-lg italic leading-relaxed text-white/85 sm:text-xl">
            “A luz de Cristo ilumina nossa caminhada e fortalece nossa comunidade.”
          </p>
          <span className="mt-3 block text-[9px] font-bold uppercase tracking-[0.25em] text-[#d9c58a]">
            Paróquia Santa Luzia do Bom Futuro
          </span>
        </div>
      </div>

      {/* Faixa inferior */}
      <div className="relative border-t border-white/10 bg-[#0b251a]/80">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 py-6 text-center sm:px-10 md:flex-row md:text-left lg:px-14">
          <span className="text-xs text-white/50">
            © {new Date().getFullYear()} Paróquia Santa Luzia do Bom Futuro.
            Todos os direitos reservados.
          </span>

          <span className="inline-flex items-center gap-2 text-xs text-white/50">
            Feito com
            <Heart size={12} className="fill-[#d9c58a] text-[#d9c58a]" />
            para nossa comunidade
          </span>
        </div>
      </div>
    </footer>
  )
}
