import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Church,
  Clock3,
  HandHeart,
  MapPin,
  Navigation,
  Pause,
  Play,
  QrCode,
} from 'lucide-react'

import SEO from '../components/SEO'
import { dadosEstruturadosParoquia } from '../lib/seo'
import SectionHeading from '../components/ui/SectionHeading'
import { Aureola, CeuEstrelado, RaiosDeLuz } from '../components/ui/CeuEstrelado'
import { BrandIcon } from '../components/ui/SocialIcons'
import { whatsappPath } from '../config/redes'
import { linkWhatsApp, site } from '../config/site'
import { pastorais } from '../data/pastorais'
import { dataDaNoticia, diasSemana, formatarDataCurta, formatarHora } from '../lib/format'
import { agruparPorDia, calcularProximaCelebracao } from '../lib/missas'
import type { Noticia } from '../services/noticiasService'
import type { HorarioMissa } from '../services/missasService'
import type { ConfiguracaoDoacoes } from '../services/doacoesService'

const secoesHome = [
  { id: 'inicio', rotulo: 'Início' },
  { id: 'paroquia', rotulo: 'Paróquia' },
  { id: 'paroco', rotulo: 'Pároco' },
  { id: 'missas', rotulo: 'Missas' },
  { id: 'noticias', rotulo: 'Notícias' },
  { id: 'dizimo', rotulo: 'Dízimo' },
  { id: 'pastorais', rotulo: 'Pastorais' },
  { id: 'contato', rotulo: 'Contato' },
]

/* -------------------------------------------------------------------------- */
/* Dados                                                                       */
/* -------------------------------------------------------------------------- */

function useDadosHome() {
  const [news, setNews] = useState<Noticia[]>([])
  const [loadingNews, setLoadingNews] = useState(true)
  const [errorNews, setErrorNews] = useState(false)

  const [horarios, setHorarios] = useState<HorarioMissa[]>([])
  const [loadingMass, setLoadingMass] = useState(true)
  const [errorMass, setErrorMass] = useState(false)

  const [configDoacoes, setConfigDoacoes] = useState<ConfiguracaoDoacoes | null>(null)

  useEffect(() => {
    let ativo = true

    // Os serviços (e o cliente do Supabase) são carregados sob demanda,
    // fora do caminho crítico da primeira renderização.
    const noticiasService = import('../services/noticiasService')
    const missasService = import('../services/missasService')
    const doacoesService = import('../services/doacoesService')

    noticiasService
      .then(({ listarNoticiasPublicas }) => listarNoticiasPublicas())
      .then((noticias) => {
        if (!ativo) return
        const destaques = noticias
          .filter((n) => n.status === 'publicada' && n.destaque === true)
          .sort(
            (a, b) =>
              new Date(dataDaNoticia(b)).getTime() - new Date(dataDaNoticia(a)).getTime(),
          )
          .slice(0, 3)
        setNews(destaques)
      })
      .catch((error) => {
        console.error('Erro ao carregar notícias:', error)
        if (ativo) setErrorNews(true)
      })
      .finally(() => ativo && setLoadingNews(false))

    missasService
      .then(({ listarHorariosMissasPublicos }) => listarHorariosMissasPublicos())
      .then((dados) => ativo && setHorarios(dados.filter((h) => h.ativo)))
      .catch((error) => {
        console.error('Erro ao carregar horários das missas:', error)
        if (ativo) setErrorMass(true)
      })
      .finally(() => ativo && setLoadingMass(false))

    doacoesService
      .then(({ buscarConfiguracaoDoacoes }) => buscarConfiguracaoDoacoes())
      .then((dados) => ativo && setConfigDoacoes(dados))
      .catch((error) => console.error('Erro ao carregar configurações de doações:', error))

    return () => {
      ativo = false
    }
  }, [])

  return { news, loadingNews, errorNews, horarios, loadingMass, errorMass, configDoacoes }
}

function useSecaoAtiva() {
  const [secaoAtiva, setSecaoAtiva] = useState(0)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = secoesHome.findIndex((s) => s.id === entry.target.id)
          if (index >= 0) setSecaoAtiva(index)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    secoesHome.forEach((secao) => {
      const el = document.getElementById(secao.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return secaoAtiva
}

/* -------------------------------------------------------------------------- */
/* Página                                                                      */
/* -------------------------------------------------------------------------- */

export default function Home() {
  const dados = useDadosHome()
  const secaoAtiva = useSecaoAtiva()
  const proxima = useMemo(() => calcularProximaCelebracao(dados.horarios), [dados.horarios])

  return (
    <>
      <SEO
        title={site.nome}
        description={site.descricao}
        image="/images/fachada.jpg"
        jsonLd={dadosEstruturadosParoquia()}
      />

      <SectionNav ativa={secaoAtiva} />

      <Hero proxima={proxima} carregando={dados.loadingMass} />
      <Boasvindas />
      <Paroco />
      <MissasSecao
        horarios={dados.horarios}
        carregando={dados.loadingMass}
        erro={dados.errorMass}
        proxima={proxima}
      />
      <NoticiasSecao noticias={dados.news} carregando={dados.loadingNews} erro={dados.errorNews} />
      <DizimoSecao config={dados.configDoacoes} />
      <PastoraisSecao />
      <ContatoSecao />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Navegação flutuante entre seções                                            */
/* -------------------------------------------------------------------------- */

function SectionNav({ ativa }: { ativa: number }) {
  return (
    <nav
      aria-label="Seções da página inicial"
      className="fixed right-5 top-1/2 z-[70] hidden -translate-y-1/2 xl:block"
    >
      <ol className="flex flex-col items-end gap-0.5 rounded-full border border-neutral-900/[0.07] bg-white/85 px-1.5 py-3 shadow-lift backdrop-blur-md">
        {secoesHome.map((secao, index) => {
          const atual = index === ativa
          return (
            <li key={secao.id}>
              <a
                href={`#${secao.id}`}
                aria-current={atual ? 'location' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  document.getElementById(secao.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  history.replaceState(null, '', `#${secao.id}`)
                }}
                className="group relative flex h-7 w-7 items-center justify-center rounded-full"
              >
                <span className="sr-only">{secao.rotulo}</span>
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-500 ease-[var(--ease-out-expo)] ${
                    atual
                      ? 'h-5 w-[5px] bg-neutral-700'
                      : 'h-[5px] w-[5px] bg-neutral-400/70 group-hover:bg-neutral-600'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-10 translate-x-1 whitespace-nowrap rounded-full bg-neutral-800 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lift transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  {secao.rotulo}
                </span>
              </a>
            </li>
          )
        })}
        <li aria-hidden="true" className="mt-1.5 w-7 border-t border-neutral-900/10 pt-2 text-center text-[10px] font-semibold tabular-nums text-neutral-500">
          {String(ativa + 1).padStart(2, '0')}
        </li>
      </ol>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                        */
/* -------------------------------------------------------------------------- */

function Hero({
  proxima,
  carregando,
}: {
  proxima: ReturnType<typeof calcularProximaCelebracao>
  carregando: boolean
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [tocando, setTocando] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const economizarDados =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true

    const conexaoLenta = ['slow-2g', '2g'].includes(
      (navigator as Navigator & { connection?: { effectiveType?: string } }).connection?.effectiveType ?? '',
    )

    // No celular o vídeo (11 MB) não inicia sozinho: fica a imagem, e o botão de play continua disponível.
    const telaPequena = !window.matchMedia('(min-width: 768px)').matches

    if (reduzirMovimento || economizarDados || conexaoLenta || telaPequena) return

    // O vídeo só começa a baixar depois que a página terminou de carregar,
    // para não disputar banda com a imagem e o conteúdo do topo.
    let timer = 0
    const iniciar = () => {
      timer = window.setTimeout(() => {
        video.play().catch(() => {
          // Reprodução automática bloqueada: a imagem de fundo permanece visível.
        })
      }, 600)
    }

    if (document.readyState === 'complete') iniciar()
    else window.addEventListener('load', iniciar, { once: true })

    return () => {
      window.removeEventListener('load', iniciar)
      window.clearTimeout(timer)
    }
  }, [])

  function alternarVideo() {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      video.play().catch(() => undefined)
    } else {
      video.pause()
    }
  }

  return (
    <section
      id="inicio"
      className="on-dark relative isolate flex min-h-[calc(100svh-var(--header-h))] flex-col overflow-hidden bg-pine-950 text-white"
    >
      <div className="absolute inset-0 -z-10 [animation:slow-zoom_2.8s_var(--ease-out-expo)_both]" aria-hidden="true">
        {/* Imagem responsiva: é o maior elemento da primeira dobra (pré-carregada no index.html). */}
        <img
          src="/images/interiorigreja-1024.webp"
          srcSet="/images/interiorigreja-640.webp 640w, /images/interiorigreja-1024.webp 1024w, /images/interiorigreja-1600.webp 1600w"
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setTocando(true)}
          onPause={() => setTocando(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            tocando ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src="/videos/hero-paroquia.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgb(10 31 22 / 0.92) 0%, rgb(10 31 22 / 0.72) 38%, rgb(10 31 22 / 0.25) 70%, rgb(10 31 22 / 0.35) 100%), linear-gradient(0deg, rgb(10 31 22 / 0.85) 0%, transparent 45%)',
          }}
        />
      </div>

      <div className="container-site flex flex-1 flex-col justify-end pb-10 pt-20 md:pb-14 lg:pt-28">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_340px] xl:gap-20">
          <div className="max-w-3xl">
            <p className="eyebrow animate-fade-up">
              {site.arquidiocese} · Desde {site.fundacao}
            </p>

            <h1 className="display display-xl mt-7 animate-fade-up [animation-delay:120ms]">
              Um lugar de fé,
              <br />
              <em>esperança e amor.</em>
            </h1>

            <p className="lead mt-7 max-w-xl animate-fade-up [animation-delay:240ms]">
              Seja bem-vindo à Paróquia Santa Luzia do Bom Futuro. Um espaço de
              encontro com Deus, fraternidade e comunhão no coração do Parque Verde.
            </p>

            <div className="mt-10 flex flex-col gap-3 animate-fade-up [animation-delay:360ms] sm:flex-row">
              <Link to="/missas" className="btn btn-gold btn-lg">
                Horários das missas
                <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
              </Link>
              <Link to="/paroquia" className="btn btn-ghost-light btn-lg">
                Conheça a paróquia
              </Link>
            </div>
          </div>

          {/* Próxima celebração */}
          <aside
            aria-label="Próxima celebração"
            className="hidden animate-fade-up rounded-2xl border border-white/15 bg-pine-950/45 p-6 backdrop-blur-md [animation-delay:480ms] lg:block"
          >
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
              </span>
              Próxima celebração
            </p>

            {carregando ? (
              <div className="mt-5 space-y-3" aria-hidden="true">
                <div className="h-14 w-32 rounded-md bg-white/10" />
                <div className="h-4 w-44 rounded bg-white/10" />
              </div>
            ) : proxima ? (
              <>
                <p className="mt-4 flex items-baseline gap-3">
                  <span className="numeral text-[3.6rem] font-semibold leading-none">
                    {formatarHora(proxima.horario.horario)}
                  </span>
                  <span className="text-sm font-semibold text-gold-300">{proxima.quando}</span>
                </p>
                <p className="mt-3 font-display text-xl font-semibold">{proxima.horario.celebracao}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-white/65">
                  <MapPin size={14} aria-hidden="true" />
                  {proxima.horario.local}
                </p>
              </>
            ) : (
              <p className="mt-4 text-sm leading-6 text-white/75">
                Consulte a programação completa das celebrações da comunidade.
              </p>
            )}

            <Link
              to="/missas"
              className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-sm font-semibold text-white/85 transition hover:text-gold-300"
            >
              Ver programação da semana
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </aside>
        </div>

        {/* Rodapé do hero */}
        <div className="mt-14 flex items-center gap-6 border-t border-white/15 pt-6 pr-20 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60 md:pr-28">
          <button
            type="button"
            onClick={alternarVideo}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white/80 transition hover:border-white/60 hover:text-white"
            aria-label={tocando ? 'Pausar vídeo de fundo' : 'Reproduzir vídeo de fundo'}
            title={tocando ? 'Pausar vídeo' : 'Reproduzir vídeo'}
          >
            {tocando ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
          </button>

          <a href="#paroquia" className="group flex items-center gap-3 transition hover:text-white">
            <span className="relative h-9 w-px overflow-hidden bg-white/20" aria-hidden="true">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-gold-400 [animation:scroll-cue_2.2s_var(--ease-out-quart)_infinite]" />
            </span>
            Role para descobrir
          </a>

          <span className="ml-auto hidden md:inline">Fé · Comunhão · Serviço</span>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Boas-vindas                                                                 */
/* -------------------------------------------------------------------------- */

function Boasvindas() {
  const fatos = [
    { valor: String(site.fundacao), rotulo: 'Criação da paróquia' },
    { valor: '13 dez', rotulo: 'Festa da padroeira' },
    { valor: 'Belém', rotulo: 'Parque Verde · PA' },
  ]

  return (
    <section id="paroquia" className="section relative overflow-hidden bg-ivory">
      <div className="container-site grid items-center gap-16 lg:grid-cols-[1.02fr_1fr] lg:gap-24">
        {/* Composição fotográfica */}
        <div className="relative mx-auto w-full max-w-[520px] pb-14 lg:mx-0" data-reveal="left">
          <div className="arch absolute -left-4 -top-4 bottom-10 w-[82%] border border-gold-500/50" aria-hidden="true" />
          <div className="arch relative aspect-[4/5] w-[82%] overflow-hidden bg-linen shadow-lift">
            <img
              src="/images/fachada.webp"
              alt="Fachada da igreja matriz da Paróquia Santa Luzia do Bom Futuro, com suas janelas em arco"
              loading="lazy"
              width={1024}
              height={485}
              className="h-full w-full object-cover object-[40%_center]"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-xl border-[6px] border-ivory shadow-deep">
            <img
              src="/images/interiorigreja-640.webp"
              alt="Interior da igreja durante celebração"
              loading="lazy"
              width={640}
              height={360}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <p className="absolute bottom-0 left-0 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
            <Church size={15} aria-hidden="true" />
            Igreja matriz
          </p>
        </div>

        {/* Texto */}
        <div data-reveal="right">
          <span className="eyebrow">Seja bem-vindo</span>
          <h2 className="display display-md mt-5">
            Caminhando juntos,
            <br />
            <em>guiados pela fé.</em>
          </h2>

          <p className="body-text mt-8">
            A Paróquia Santa Luzia do Bom Futuro é uma comunidade dedicada à
            evangelização, à oração e ao serviço ao próximo. Aqui, cada pessoa é
            convidada a viver a fé e fortalecer seus laços com Deus e com os irmãos.
          </p>
          <p className="body-text mt-5">
            Nossa missão é acolher, evangelizar e construir uma comunidade cada
            vez mais unida no amor de Cristo.
          </p>

          <dl className="mt-10 grid grid-cols-3 divide-x divide-sand border-y border-sand">
            {fatos.map((fato) => (
              <div key={fato.rotulo} className="px-4 py-5 first:pl-0">
                <dt className="sr-only">{fato.rotulo}</dt>
                <dd>
                  <span className="numeral block text-3xl font-semibold text-pine-800 md:text-[2.1rem]">
                    {fato.valor}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-ink-mute">{fato.rotulo}</span>
                </dd>
              </div>
            ))}
          </dl>

          <Link to="/paroquia" className="link-arrow mt-10">
            Conheça nossa história
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Pároco                                                                      */
/* -------------------------------------------------------------------------- */

function Paroco() {
  return (
    <section id="paroco" className="on-dark grain relative isolate overflow-hidden bg-wine-800 text-white">
      {/* Fundo celestial */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 70% at 72% 12%, rgb(255 236 200 / 0.22), transparent 62%), radial-gradient(40% 50% at 20% 85%, rgb(217 197 138 / 0.1), transparent 70%), linear-gradient(160deg, #8a0a17 0%, #6e000c 45%, #45000a 100%)',
          }}
        />
        {/* Névoa luminosa, como nuvens, na base */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/2"
          style={{
            background:
              'radial-gradient(45% 60% at 75% 100%, rgb(255 240 215 / 0.14), transparent 70%), radial-gradient(35% 45% at 30% 100%, rgb(255 240 215 / 0.08), transparent 70%)',
          }}
        />
        <CeuEstrelado />
      </div>

      <div className="container-site relative grid items-center gap-12 pt-20 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:pt-24 lg:gap-24">
        {/* Texto */}
        <div className="md:pb-24" data-reveal="left">
          <span className="eyebrow">Presença e missão pastoral</span>
          <h2 className="display display-md mt-5">
            Nosso <em>pároco.</em>
          </h2>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-gold-300">
            {site.paroco}
          </p>

          <p className="lead mt-8">
            À frente de nossa comunidade, nosso pároco exerce sua missão de
            conduzir, acolher e orientar os fiéis na caminhada de fé, fortalecendo
            a evangelização e a comunhão entre as comunidades.
          </p>

          <figure className="mt-10 border-l border-gold-400/60 pl-6">
            <blockquote className="font-display text-2xl italic leading-snug text-gold-200 md:text-[1.7rem]">
              “Apascentai o rebanho de Deus que vos foi confiado.”
            </blockquote>
            <figcaption className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55">
              1 Pedro 5,2
            </figcaption>
          </figure>

          <Link to="/paroquia" className="btn btn-ghost-gold mt-10">
            Conheça nossa paróquia
            <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
          </Link>
        </div>

        {/* Retrato */}
        <div className="relative mx-auto w-full max-w-[400px] self-end" data-reveal="right">
          <RaiosDeLuz />
          {/* Arcos */}
          <div className="arch absolute inset-x-6 bottom-0 top-10 border border-gold-300/40" aria-hidden="true" />
          <div className="arch absolute inset-x-12 bottom-0 top-20 border border-dashed border-gold-300/25" aria-hidden="true" />
          <div
            className="arch absolute inset-x-6 bottom-0 top-10"
            aria-hidden="true"
            style={{ background: 'radial-gradient(70% 55% at 50% 22%, rgb(255 236 200 / 0.22), transparent 72%)' }}
          />
          {/* Auréola atrás da cabeça */}
          <Aureola className="left-1/2 top-0 h-44 w-44 -translate-x-1/2 -translate-y-[12%]" />
          <img
            src="/images/padre2.webp"
            alt={`${site.paroco}, pároco da Paróquia Santa Luzia do Bom Futuro`}
            loading="lazy"
            width={849}
            height={1200}
            className="relative z-10 mx-auto max-h-[520px] w-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
          />
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Missas                                                                      */
/* -------------------------------------------------------------------------- */

function MissasSecao({
  horarios,
  carregando,
  erro,
  proxima,
}: {
  horarios: HorarioMissa[]
  carregando: boolean
  erro: boolean
  proxima: ReturnType<typeof calcularProximaCelebracao>
}) {
  const [diaHoje] = useState(() => diasSemana[new Date().getDay()])
  const grupos = useMemo(() => agruparPorDia(horarios), [horarios])

  return (
    <section id="missas" className="section surface-parchment relative overflow-hidden">
      <div className="container-site">
        <SectionHeading
          eyebrow="Participe conosco"
          title={
            <>
              Momentos de oração <em>e encontro.</em>
            </>
          }
          description="Venha celebrar conosco. Será uma alegria receber você em nossa comunidade."
          action={
            <Link to="/missas" className="link-arrow">
              Programação completa
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-14">
          {carregando ? (
            <div className="grid gap-6 lg:grid-cols-[360px_1fr]" aria-busy="true" aria-label="Carregando horários">
              <div className="skeleton h-72 rounded-2xl" />
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="skeleton h-16 rounded-xl" />
                ))}
              </div>
            </div>
          ) : erro ? (
            <div className="card px-6 py-12 text-center" role="alert">
              <p className="text-ink-soft">
                Não foi possível consultar os horários neste momento.
              </p>
              <Link to="/missas" className="btn btn-outline btn-sm mt-6">
                Abrir página de horários
              </Link>
            </div>
          ) : grupos.length === 0 ? (
            <div className="card px-6 py-12 text-center">
              <Clock3 size={26} className="mx-auto text-gold-600" aria-hidden="true" />
              <p className="mt-4 text-ink-soft">
                Os horários das celebrações serão divulgados em breve.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-[360px_1fr] lg:gap-8">
              {proxima && (
                <div
                  className="on-dark relative overflow-hidden rounded-2xl bg-pine-800 p-8 text-white shadow-lift md:p-10"
                  data-reveal="up"
                >
                  <svg
                    className="absolute -bottom-10 -right-16 h-64 w-auto text-gold-400/15"
                    viewBox="0 0 400 560"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M20 560V200C20 100.6 100.6 20 200 20s180 80.6 180 180v360" stroke="currentColor" strokeWidth="3" />
                    <path d="M90 560V210c0-60.8 49.2-110 110-110s110 49.2 110 110v350" stroke="currentColor" strokeWidth="3" />
                  </svg>

                  <p className="relative text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300">
                    Próxima celebração
                  </p>
                  <p className="numeral relative mt-6 text-[5.2rem] font-semibold leading-[0.85] md:text-[6rem]">
                    {formatarHora(proxima.horario.horario)}
                  </p>
                  <p className="relative mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gold-200">
                    <CalendarDays size={13} aria-hidden="true" />
                    {proxima.quando}
                  </p>
                  <div className="relative mt-8 border-t border-white/15 pt-6">
                    <p className="font-display text-2xl font-semibold">{proxima.horario.celebracao}</p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
                      <MapPin size={15} aria-hidden="true" />
                      {proxima.horario.local}
                    </p>
                  </div>
                </div>
              )}

              <ol
                className={`card divide-y divide-sand overflow-hidden ${proxima ? '' : 'lg:col-span-2'}`}
                data-reveal="up"
                style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
              >
                {grupos.map(({ dia, itens }) => {
                  const ehHoje = dia === diaHoje
                  return (
                    <li
                      key={dia}
                      aria-current={ehHoje ? 'date' : undefined}
                      className={`relative grid gap-4 px-6 py-5 sm:grid-cols-[170px_1fr] sm:items-start md:px-8 ${
                        ehHoje ? 'bg-gold-100/60' : ''
                      }`}
                    >
                      {ehHoje && (
                        <span className="absolute inset-y-0 left-0 w-[3px] bg-wine-700" aria-hidden="true" />
                      )}
                      <h3 className="flex items-center gap-2.5 pt-1 font-display text-xl font-semibold text-pine-800">
                        {dia}
                        {ehHoje && <span className="badge badge-pine">Hoje</span>}
                      </h3>
                      <ul className="flex flex-wrap gap-2.5">
                        {itens.map((h) => (
                          <li
                            key={h.id}
                            className="flex items-center gap-3 rounded-lg border border-sand bg-white px-3.5 py-2.5"
                          >
                            <span className="numeral text-xl font-semibold text-pine-800">
                              {formatarHora(h.horario)}
                            </span>
                            <span className="border-l border-sand pl-3 text-sm leading-tight">
                              <span className="block font-medium text-ink">{h.celebracao}</span>
                              <span className="block text-xs text-ink-mute">{h.local}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  )
                })}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Notícias                                                                    */
/* -------------------------------------------------------------------------- */

function NoticiasSecao({
  noticias,
  carregando,
  erro,
}: {
  noticias: Noticia[]
  carregando: boolean
  erro: boolean
}) {
  const [principal, ...demais] = noticias

  return (
    <section id="noticias" className="section bg-ivory">
      <div className="container-site">
        <SectionHeading
          eyebrow="Fique por dentro"
          title={
            <>
              Notícias da <em>comunidade.</em>
            </>
          }
          action={
            <Link to="/noticias" className="link-arrow">
              Todas as notícias
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-14">
          {carregando ? (
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]" aria-busy="true" aria-label="Carregando notícias">
              <div className="skeleton aspect-[16/10] rounded-2xl" />
              <div className="space-y-4">
                <div className="skeleton h-28 rounded-xl" />
                <div className="skeleton h-28 rounded-xl" />
              </div>
            </div>
          ) : erro || !principal ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-stone px-6 py-14 text-center">
              <CalendarDays size={28} className="text-gold-600" aria-hidden="true" />
              <p className="heading heading-sm mt-4">Em breve, novidades da nossa comunidade</p>
              <p className="mt-2 max-w-md text-sm text-ink-mute">
                Acompanhe por aqui as notícias e os comunicados da paróquia.
              </p>
            </div>
          ) : (
            <div className={`grid gap-8 ${demais.length ? 'lg:grid-cols-[1.4fr_1fr] lg:gap-12' : ''}`}>
              <article className="group" data-reveal="up">
                <Link to={`/noticias/${principal.slug}`} className="block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-linen">
                    {principal.imagem_capa ? (
                      <img
                        src={principal.imagem_capa}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gold-600">
                        <Church size={48} aria-hidden="true" />
                      </div>
                    )}
                    <span className="badge absolute left-5 top-5 bg-ivory/95 text-pine-800 backdrop-blur">
                      {principal.categoria}
                    </span>
                  </div>
                  <div className="mt-6 max-w-2xl">
                    <p className="meta">
                      <time dateTime={dataDaNoticia(principal)}>{formatarDataCurta(dataDaNoticia(principal))}</time>
                    </p>
                    <h3 className="heading mt-3 text-[1.9rem] leading-tight transition-colors group-hover:text-pine-700 md:text-[2.3rem]">
                      {principal.titulo}
                    </h3>
                    {principal.resumo && (
                      <p className="mt-4 line-clamp-3 text-ink-soft">{principal.resumo}</p>
                    )}
                    <span className="link-arrow mt-6">
                      Ler notícia
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>

              {demais.length > 0 && (
                <ul className="flex flex-col divide-y divide-sand border-t border-sand lg:border-t-0">
                  {demais.map((item, i) => (
                    <li
                      key={item.id}
                      data-reveal="up"
                      style={{ '--reveal-delay': `${(i + 1) * 120}ms` } as React.CSSProperties}
                    >
                      <Link
                        to={`/noticias/${item.slug}`}
                        className="group grid grid-cols-[112px_1fr] gap-5 py-6 first:pt-6 lg:first:pt-0"
                      >
                        <div className="aspect-square overflow-hidden rounded-xl bg-linen">
                          {item.imagem_capa ? (
                            <img
                              src={item.imagem_capa}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-gold-600">
                              <Church size={26} aria-hidden="true" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="meta text-[11px]">
                            {item.categoria} ·{' '}
                            <time dateTime={dataDaNoticia(item)}>{formatarDataCurta(dataDaNoticia(item))}</time>
                          </p>
                          <h3 className="heading mt-2 line-clamp-3 text-xl leading-snug transition-colors group-hover:text-pine-700">
                            {item.titulo}
                          </h3>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Dízimo                                                                      */
/* -------------------------------------------------------------------------- */

function DizimoSecao({ config }: { config: ConfiguracaoDoacoes | null }) {
  const formas = [
    { icone: Church, titulo: 'Nos plantões das missas', texto: 'Com os agentes da Pastoral do Dízimo.' },
    { icone: MapPin, titulo: 'Na secretaria paroquial', texto: `${site.secretaria.dias}.` },
    {
      icone: QrCode,
      titulo: 'Pelo PIX da paróquia',
      texto: config?.pix_ativo ? 'QR Code e chave disponíveis na página.' : 'Informações disponíveis em breve.',
    },
  ]

  return (
    <section id="dizimo" className="on-dark grain relative overflow-hidden bg-pine-900 text-white">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(50% 70% at 85% 20%, rgb(217 197 138 / 0.13), transparent 70%), radial-gradient(40% 60% at 0% 100%, rgb(49 91 64 / 0.6), transparent 70%)',
        }}
      />

      <div className="container-site section relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
        <div data-reveal="left">
          <span className="eyebrow">Faça parte desta missão</span>
          <h2 className="display display-lg mt-6">
            Sua contribuição
            <br />
            <em>transforma vidas.</em>
          </h2>

          <p className="lead mt-8 max-w-xl whitespace-pre-line">
            {config?.texto_apresentacao ||
              'O dízimo é uma expressão de gratidão, fé e compromisso com a missão evangelizadora da Igreja. Cada contribuição ajuda a manter nossa comunidade e suas atividades.'}
          </p>

          <Link to="/doacoes" className="btn btn-gold btn-lg mt-10">
            <HandHeart size={18} aria-hidden="true" />
            {config?.pix_ativo ? 'Contribua pelo PIX' : 'Conheça como contribuir'}
          </Link>
        </div>

        <div data-reveal="right">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300">
            Como contribuir
          </p>
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {formas.map(({ icone: Icone, titulo, texto }, index) => (
              <li key={titulo} className="flex items-start gap-5 py-6">
                <span className="numeral w-8 pt-0.5 text-lg text-gold-400/80">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <p className="flex items-center gap-2.5 font-display text-[1.45rem] font-semibold leading-tight">
                    {titulo}
                  </p>
                  <p className="mt-1 text-sm text-white/65">{texto}</p>
                </div>
                <Icone size={20} className="mt-1 text-gold-400" aria-hidden="true" />
              </li>
            ))}
          </ul>
          <p className="mt-6 font-display text-lg italic text-gold-200/90">
            “Deus ama quem dá com alegria.” — 2 Coríntios 9,7
          </p>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Pastorais                                                                   */
/* -------------------------------------------------------------------------- */

function PastoraisSecao() {
  const destaque = pastorais.slice(0, 8)

  return (
    <section id="pastorais" className="section bg-ivory">
      <div className="container-site grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)] lg:self-start" data-reveal="left">
          <span className="eyebrow">Vida em comunidade</span>
          <h2 className="display display-md mt-5">
            Uma Igreja viva, <em>feita de pessoas.</em>
          </h2>
          <p className="body-text mt-7 max-w-md">
            Nossa comunidade é construída por pessoas que dedicam seu tempo, seus
            dons e sua fé ao serviço de Deus e dos irmãos. Existe um lugar para
            você.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/pastorais" className="btn">
              Conheça as pastorais
              <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ol className="border-t border-sand" data-reveal="up">
          {destaque.map((p, index) => (
            <li key={p.id} className="border-b border-sand">
              <Link
                to={`/pastorais#${p.id}`}
                className="group grid grid-cols-[44px_1fr_auto] items-center gap-4 py-5 transition-colors md:py-6"
              >
                <span className="numeral text-lg text-gold-600">{String(index + 1).padStart(2, '0')}</span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.55rem] font-semibold leading-tight text-pine-800 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5 md:text-[1.75rem]">
                    {p.nome}
                  </span>
                  <span className="mt-1 block truncate text-sm text-ink-mute">{p.categoria}</span>
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sand text-pine-800 transition duration-300 group-hover:border-pine-800 group-hover:bg-pine-800 group-hover:text-gold-300">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Localização e contato                                                       */
/* -------------------------------------------------------------------------- */

function ContatoSecao() {
  return (
    <section id="contato" className="section surface-parchment">
      <div className="container-site grid items-stretch gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-reveal="left">
          <span className="eyebrow">Venha nos visitar</span>
          <h2 className="display display-md mt-5">
            As portas estão <em>abertas para você.</em>
          </h2>

          <dl className="mt-10 grid gap-6">
            <div className="flex gap-4">
              <dt className="icon-tile">
                <MapPin size={20} aria-hidden="true" />
                <span className="sr-only">Endereço</span>
              </dt>
              <dd>
                <p className="font-semibold text-ink">{site.endereco.logradouro}</p>
                <p className="text-sm text-ink-soft">
                  {site.endereco.bairro}, {site.endereco.cidade} – {site.endereco.uf} · {site.endereco.cep}
                </p>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="icon-tile icon-tile--gold">
                <Clock3 size={20} aria-hidden="true" />
                <span className="sr-only">Horário da secretaria</span>
              </dt>
              <dd>
                <p className="font-semibold text-ink">Secretaria · {site.secretaria.dias}</p>
                <p className="text-sm text-ink-soft">
                  Manhã {site.secretaria.manha} · Tarde {site.secretaria.tarde}
                </p>
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={site.mapa.rotas} target="_blank" rel="noopener noreferrer" className="btn">
              <Navigation size={16} aria-hidden="true" />
              Traçar rota
            </a>
            <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <BrandIcon path={whatsappPath} size={16} />
              {site.whatsapp.exibicao}
            </a>
          </div>
        </div>

        <div
          className="relative min-h-[360px] overflow-hidden rounded-2xl border border-sand bg-linen shadow-lift lg:min-h-[460px]"
          data-reveal="right"
        >
          <iframe
            src={site.mapa.embed}
            title="Mapa com a localização da Paróquia Santa Luzia do Bom Futuro"
            className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
