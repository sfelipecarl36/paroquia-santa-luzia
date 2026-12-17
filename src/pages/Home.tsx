import { Link } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { listarNoticiasPublicas, type Noticia } from '../services/noticiasService'
import {
  listarHorariosMissasPublicos,
  type HorarioMissa,
  type DiaSemana,
} from '../services/missasService'

import {
  buscarConfiguracaoDoacoes,
  type ConfiguracaoDoacoes,
} from '../services/doacoesService'

import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Church,
  HandHeart,
  MapPin,
} from 'lucide-react'

import Header from '../components/Header'
import Footer from '../components/Footer'


function useScrollReveal() {
  useEffect(() => {
    document.documentElement.classList.add('has-reveal')

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach((element) => {
        element.classList.add('is-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    const observarElementos = (container: ParentNode) => {
      container.querySelectorAll('[data-reveal]').forEach((element) => {
        if (!element.classList.contains('is-visible')) {
          observer.observe(element)
        }
      })
    }

    observarElementos(document)

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.matches('[data-reveal]')) {
              observer.observe(node)
            }

            observarElementos(node)
          }
        })
      })
    })

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
      document.documentElement.classList.remove('has-reveal')
    }
  }, [])
}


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

const diasSemana: DiaSemana[] = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
]

function Home() {
  useScrollReveal()
  const [secaoAtiva, setSecaoAtiva] = useState(0)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = secoesHome.findIndex((secao) => secao.id === entry.target.id)
          if (index >= 0) setSecaoAtiva(index)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )

    secoesHome.forEach((secao) => {
      const elemento = document.getElementById(secao.id)
      if (elemento) observer.observe(elemento)
    })

    return () => observer.disconnect()
  }, [])
  const [news, setNews] = useState<Noticia[]>([])
  const [loadingNews, setLoadingNews] = useState(true)

  const [horarios, setHorarios] = useState<HorarioMissa[]>([])
  const [loadingMass, setLoadingMass] = useState(true)
  const [errorMass, setErrorMass] = useState(false)

  const [configDoacoes, setConfigDoacoes] =
    useState<ConfiguracaoDoacoes | null>(null)

  const indiceHoje = new Date().getDay()
  const diaHoje = diasSemana[indiceHoje]

  const formatarHora = (hora: string) => hora.slice(0, 5)

  const minutosDoDia = (hora: string) => {
    const [h, m] = hora.split(':')
    return Number(h) * 60 + Number(m)
  }

  useEffect(() => {
    async function carregarDoacoes() {
      try {
        const dados = await buscarConfiguracaoDoacoes()
        setConfigDoacoes(dados)
      } catch (error) {
        console.error('Erro ao carregar configurações de doações:', error)
      }
    }

    void carregarDoacoes()
  }, [])


  useEffect(() => {
    async function carregarNoticias() {
      try {
        const noticias = await listarNoticiasPublicas()

        const publicadas = noticias
          .filter(
            (noticia) =>
              noticia.status === 'publicada' &&
              noticia.destaque === true
          )
          .sort((a, b) => {
            const dataA = new Date(a.publicada_em || a.created_at).getTime()
            const dataB = new Date(b.publicada_em || b.created_at).getTime()

            return dataB - dataA
          })
          .slice(0, 3)

        setNews(publicadas)
      } catch (error) {
        console.error('Erro ao carregar notícias:', error)
      } finally {
        setLoadingNews(false)
      }
    }

    void carregarNoticias()
  }, [])

  useEffect(() => {
    async function carregarHorarios() {
      try {
        setErrorMass(false)

        const dados = await listarHorariosMissasPublicos()

        setHorarios(dados.filter((horario) => horario.ativo))
      } catch (error) {
        console.error('Erro ao carregar horários das missas:', error)
        setErrorMass(true)
      } finally {
        setLoadingMass(false)
      }
    }

    void carregarHorarios()
  }, [])


  /* Próxima celebração a partir do relógio e dos horários cadastrados */
  const proxima = useMemo(() => {
    if (horarios.length === 0) return null

    const agora = new Date()
    const minutosAgora = agora.getHours() * 60 + agora.getMinutes()

    for (let deslocamento = 0; deslocamento <= 7; deslocamento++) {
      const dia = diasSemana[(agora.getDay() + deslocamento) % 7]
      const doDia = horarios
        .filter((h) => h.dia_semana === dia)
        .sort((a, b) => a.horario.localeCompare(b.horario))

      const achado = doDia.find(
        (h) => deslocamento > 0 || minutosDoDia(h.horario) > minutosAgora
      )

      if (achado) {
        const quando =
          deslocamento === 0 ? 'Hoje' : deslocamento === 1 ? 'Amanhã' : dia
        return { horario: achado, quando }
      }
    }
    return null
  }, [horarios])

  return (
    <>
      <Header />

      <nav
        aria-label="Navegação pelas seções da página"
        className="fixed right-3 top-1/2 z-[70] hidden -translate-y-1/2 xl:block"
      >
        <ul className="flex flex-col items-center gap-1 rounded-full border border-black/5 bg-white/95 px-2 py-3 shadow-xl ring-1 ring-inset ring-black/5 backdrop-blur-md">
          {secoesHome.map((secao, index) => (
            <li key={secao.id}>
              <a
                href={`#${secao.id}`}
                aria-label={secao.rotulo}
                aria-current={index === secaoAtiva ? 'location' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  document.getElementById(secao.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className="group relative flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9b76b]"
              >
                <span className={`rounded-full transition-all duration-300 ${index === secaoAtiva ? 'h-4 w-1.5 bg-[#173d2b]' : 'h-1.5 w-1.5 bg-black/35 group-hover:bg-black/70'}`} />
                <span className="pointer-events-none absolute right-9 whitespace-nowrap rounded-full border border-black/5 bg-white px-3 py-1 text-xs font-medium text-[#24352b] opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                  {secao.rotulo}
                </span>
              </a>
            </li>
          ))}
          <li aria-hidden="true" className="mt-1 border-t border-black/10 pt-2 text-[10px] tabular-nums text-[#24352b]/70">
            {String(secaoAtiva + 1).padStart(2, '0')}
          </li>
        </ul>
      </nav>

      <main className="min-h-screen overflow-hidden bg-[#fffdf8]">
        {/* HERO */}
        <section id="inicio" className="hero">
          <div className="hero-media">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/images/interiorigreja.jpeg"
            >
              <source
                src="/videos/hero-paroquia.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          <div className="hero-overlay" />

          <div className="hero-content">
            <span className="hero-eyebrow" data-reveal="down">
              <span /> UMA COMUNIDADE DE FÉ
            </span>

            <h1 data-reveal="up">
              Um lugar de fé,
              <br />
              <em>esperança e amor.</em>
            </h1>

            <p data-reveal="up" style={{ transitionDelay: '150ms' }}>
              Seja bem-vindo à Paróquia Santa Luzia do Bom Futuro.
              Um espaço de encontro com Deus, fraternidade e comunhão.
            </p>

            <div className="hero-actions" data-reveal="up" style={{ transitionDelay: '300ms' }}>
              <Link to="/paroquia" className="button-primary">
                Conheça nossa paróquia
                <ArrowRight size={18} />
              </Link>

              <Link to="/missas" className="button-outline">
                Horários das missas
              </Link>
            </div>
          </div>

          <div className="hero-bottom" data-reveal="fade">
            <span>PARÓQUIA SANTA LUZIA DO BOM FUTURO</span>
            <span>FÉ · COMUNHÃO · SERVIÇO</span>
          </div>
        </section>

        {/* APRESENTAÇÃO */}
        <section className="welcome-section" id="paroquia">
          <div className="welcome-image" data-reveal="left">
            <img
              src="/images/fachada.jpg"
              alt="Fachada de uma igreja"
            />

            <div className="image-caption">
              <Church size={20} />
              <span>Uma família reunida na fé</span>
            </div>
          </div>

          <div className="welcome-content" data-reveal="right">
            <span className="section-eyebrow">
              SEJA BEM-VINDO
            </span>

            <h2>
              Caminhando juntos,
              <br />
              <em>guiados pela fé.</em>
            </h2>

            <p>
              A Paróquia Santa Luzia do Bom Futuro é uma comunidade
              dedicada à evangelização, à oração e ao serviço ao próximo.
              Aqui, cada pessoa é convidada a viver a fé e fortalecer
              seus laços com Deus e com os irmãos.
            </p>

            <p>
              Nossa missão é acolher, evangelizar e construir uma
              comunidade cada vez mais unida no amor de Cristo.
            </p>

            <Link to="/paroquia" className="text-link">
              Conheça nossa história
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>



        {/* NOSSO PÁROCO */}
        <section id="paroco" className="relative isolate overflow-hidden bg-[#7f000e] px-6 py-16 text-white md:py-24">

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `
        radial-gradient(ellipse at 22% 50%, rgba(232,190,105,0.16), transparent 38%),
        radial-gradient(ellipse at 90% 10%, rgba(40,0,5,0.5), transparent 45%),
        linear-gradient(135deg, #7f000e 0%, #65000b 60%, #430008 100%)
      `,
            }}
          />

          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#e8d8a8]/20" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#e8d8a8]/15" />
          <div className="pointer-events-none absolute -left-32 -bottom-32 h-80 w-80 rounded-full bg-[#d9b76b]/10 blur-[90px]" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">

            {/* FOTOGRAFIA DO PÁROCO */}

            <div
              className="relative mx-auto flex min-h-[390px] w-full max-w-[380px] items-end justify-center md:min-h-[480px]"
              data-reveal="left"
            >

              <div className="absolute left-1/2 top-[42%] h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8d8a8]/15 blur-3xl md:h-[370px] md:w-[370px]" />

              <div className="absolute left-1/2 top-[42%] h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e8d8a8]/35 md:h-[350px] md:w-[350px]" />

              <div className="absolute left-1/2 top-[42%] h-[225px] w-[225px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e8d8a8]/20 md:h-[300px] md:w-[300px]" />

              <div className="absolute left-[12%] top-[23%] h-2 w-2 rounded-full bg-[#fff0bd] shadow-[0_0_18px_6px_rgba(255,224,151,0.45)]" />

              <div className="absolute right-[12%] top-[35%] h-2 w-2 rounded-full bg-white shadow-[0_0_15px_5px_rgba(255,255,255,0.35)]" />

              <div className="absolute bottom-[25%] right-[15%] h-2 w-2 rounded-full bg-[#e8d8a8] shadow-[0_0_18px_6px_rgba(232,216,168,0.4)]" />

              <img
                src="/images/padre2.png"
                alt="Pároco da Paróquia Santa Luzia do Bom Futuro"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden'
                }}
                className="relative z-10 max-h-[390px] w-full object-contain object-bottom drop-shadow-[0_0_30px_rgba(232,190,105,0.18)] md:max-h-[480px]"
              />

              <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#e8d8a8]/40 bg-[#570009]/90 px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#f4dfaa] shadow-lg backdrop-blur-md sm:text-[10px]">
                Pe. Francisco Valter Lopes
              </div>

            </div>

            {/* CONTEÚDO */}

            <div className="text-center md:text-left" data-reveal="right">

              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#e8d8a8]">
                Presença e missão pastoral
              </span>

              <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
                Nosso{' '}
                <em className="font-normal text-[#e8d8a8]">
                  pároco.
                </em>
              </h2>

              <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#d9b76b] md:mx-0" />

              <p className="mt-7 pt-2 text-base leading-8 text-white/80 md:text-lg">
                À frente de nossa comunidade, nosso pároco exerce sua missão
                de conduzir, acolher e orientar os fiéis na caminhada de fé,
                fortalecendo a evangelização e a comunhão entre as comunidades.
              </p>

              <p className="mt-5 text-sm leading-7 text-white/65">
                Que Deus ilumine sua missão e fortaleça diariamente seu
                serviço à Igreja e ao povo de Deus.
              </p>

              <div className="mt-8 border-l-2 border-[#d9b76b] py-2 pl-5 text-left">
                <p className="font-serif text-lg italic leading-relaxed text-[#fff0c9]">
                  “Apascentai o rebanho de Deus que vos foi confiado.”
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e8d8a8]/65">
                  1 Pedro 5,2
                </p>
              </div>

              <Link
                to="/paroquia"
                style={{ color: '#e8d8a8' }}
                className="!inline-flex items-center gap-2 rounded-full border border-[#e8d8a8]/60 bg-[#e8d8a8]/[0.08] px-7 py-3.5 !text-[#e8d8a8] text-sm font-semibold transition-all duration-300 hover:!border-[#e8d8a8] hover:!bg-[#e8d8a8] hover:!text-[#570009] hover:shadow-lg mt-9"
              >
                Conheça nossa paróquia
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>
        </section>



        {/* MISSAS */}
        <section id="missas" className="pz-section pz-mass">
          <div className="pz-mass__head" data-reveal="up">
            <div>
              <p className="pz-kicker">Participe conosco</p>
              <h2 className="pz-title">Momentos de oração e encontro.</h2>
            </div>
            <p className="pz-text">
              Venha celebrar conosco. Será uma alegria receber você em nossa
              comunidade.
            </p>
          </div>

          {loadingMass ? (
            <div className="pz-state" role="status">
              Carregando os horários das celebrações...
            </div>
          ) : errorMass ? (
            <div className="pz-state" role="alert">
              Não foi possível consultar os horários neste momento. Tente
              novamente em instantes ou abra a página de horários.
            </div>
          ) : horarios.length === 0 ? (
            <div className="pz-state">
              Os horários das celebrações serão divulgados em breve.
            </div>
          ) : (
            <div className="pz-mass__grid">
              {proxima && (
                <div className="pz-next" data-reveal="left">
                  <div>
                    <p className="pz-next__label">Próxima celebração</p>
                    <p className="pz-next__time">
                      {formatarHora(proxima.horario.horario)}
                    </p>
                    <p className="pz-next__day">{proxima.quando}</p>
                  </div>
                  <p className="pz-next__what">
                    <strong>{proxima.horario.celebracao}</strong>
                    <span>
                      <MapPin size={16} />
                      {proxima.horario.local}
                    </span>
                  </p>
                </div>
              )}

              <ol className="pz-week" data-reveal="right">
                {diasSemana.map((dia) => {
                  const doDia = horarios
                    .filter((h) => h.dia_semana === dia)
                    .sort((a, b) => a.horario.localeCompare(b.horario))

                  if (doDia.length === 0) return null

                  const ehHoje = dia === diaHoje

                  return (
                    <li
                      key={dia}
                      className={`pz-week__row ${ehHoje ? 'is-today' : ''}`}
                      aria-current={ehHoje ? 'date' : undefined}
                    >
                      <h3 className="pz-week__day">
                        {dia}
                        {ehHoje && <span className="pz-week__tag">Hoje</span>}
                      </h3>

                      <ul className="pz-week__items">
                        {doDia.map((horario) => (
                          <li key={horario.id}>
                            <span className="pz-week__time">
                              {formatarHora(horario.horario)}
                            </span>
                            <span>
                              {horario.celebracao}
                              <small>{horario.local}</small>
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

          <div className="pz-mass__foot">
            <p>
              Os horários apresentados são os cadastrados pela administração
              paroquial. Consulte a página completa para mais informações.
            </p>
            <Link to="/missas" className="pz-link">
              Consultar todos os horários
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* NOTÍCIAS */}
        <section className="news-section" id="noticias">
          <div className="section-heading news-heading" data-reveal="up">
            <div>
              <span className="section-eyebrow">
                FIQUE POR DENTRO
              </span>

              <h2>
                Notícias da <em>comunidade.</em>
              </h2>
            </div>

            <Link to="/noticias" className="text-link">
              Todas as notícias
              <ArrowRight size={18} />
            </Link>
          </div>

          {loadingNews ? (
            <div className="admin-empty">
              Carregando notícias...
            </div>
          ) : news.length === 0 ? (
            <div className="admin-empty">
              <CalendarDays size={38} />
              <strong>Em breve, novidades da nossa comunidade</strong>
              <span>
                Acompanhe por aqui as notícias e os comunicados da paróquia.
              </span>
            </div>
          ) : (
            <div className="news-grid md:grid-cols-2 lg:grid-cols-3">
              {news.map((item, index) => (
                <article
                  className={`news-card ${index === 0 ? 'md:col-span-2 lg:col-span-3 md:grid md:grid-cols-[1.5fr_1fr] md:items-center md:gap-8' : ''}`}
                  key={item.id}
                  data-reveal="up"
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className={`news-image ${index === 0 ? 'md:min-h-[340px]' : ''}`}>
                    {item.imagem_capa ? (
                      <img
                        src={item.imagem_capa}
                        alt={item.titulo}
                        loading="lazy"
                      />
                    ) : (
                      <div className="news-image-placeholder">
                        <Church size={38} />
                      </div>
                    )}

                    <span>{item.categoria}</span>
                  </div>

                  <div className={`news-body ${index === 0 ? 'md:px-2 md:py-8' : ''}`}>
                    <span className="news-date">
                      <CalendarDays size={14} />
                      {new Date(
                        item.publicada_em || item.created_at
                      ).toLocaleDateString('pt-BR')}
                    </span>

                    <h3 className={index === 0 ? 'text-2xl md:text-3xl' : ''}>{item.titulo}</h3>

                    {item.resumo && <p>{item.resumo}</p>}

                    <Link
                      to={`/noticias/${item.slug}`}
                      className="text-link"
                    >
                      Saiba mais
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* DÍZIMO E DOAÇÕES */}
        <section className="donation-section" id="dizimo">
          <div className="donation-content" data-reveal="left">
            <span className="section-eyebrow light">
              FAÇA PARTE DESTA MISSÃO
            </span>

            <h2>
              Sua contribuição
              <br />
              <em>transforma vidas.</em>
            </h2>

            <p>
              {configDoacoes?.texto_apresentacao ||
                'O dízimo é uma expressão de gratidão, fé e compromisso com a missão evangelizadora da Igreja. Cada contribuição ajuda a manter nossa comunidade e suas atividades.'}
            </p>

            {configDoacoes?.texto_dizimo && (
              <p>
                {configDoacoes.texto_dizimo}
              </p>
            )}

            <Link to="/doacoes" className="button-light">
              {configDoacoes?.pix_ativo
                ? 'Contribua pelo PIX'
                : 'Conheça como contribuir'}
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="donation-symbol" data-reveal="right">
            <HandHeart size={110} strokeWidth={0.9} />
            <span>PARTILHAR É UM ATO DE AMOR</span>
          </div>
        </section>


        {/* PASTORAIS */}
        <section className="pastoral-section" id="pastorais">
          <div data-reveal="left">
            <span className="section-eyebrow">
              VIDA EM COMUNIDADE
            </span>

            <h2>
              Uma Igreja viva, <em>feita de pessoas.</em>
            </h2>

            <p>
              Nossa comunidade é construída por pessoas que dedicam
              seu tempo, seus dons e sua fé ao serviço de Deus e dos irmãos.
            </p>
          </div>

          <Link to="/pastorais" className="button-dark" data-reveal="right">
            Conheça nossas pastorais
            <ArrowRight size={18} />
          </Link>
        </section>


        {/* LOCALIZAÇÃO */}
        <section className="location-section" id="contato">
          <div className="location-content" data-reveal="left">
            <span className="section-eyebrow">
              VENHA NOS VISITAR
            </span>

            <h2>
              As portas estão <em>abertas para você.</em>
            </h2>

            <div className="location-detail">
              <MapPin size={21} />

              <div>
                <strong>Nosso endereço</strong>

                <p>
                  Rua Bragança, 103A - Parque Verde,
                  Belém - PA, 66633-630
                </p>
              </div>
            </div>

            <div className="location-detail">
              <Church size={21} />

              <div>
                <strong>
                  Paróquia Santa Luzia do Bom Futuro
                </strong>

                <p>Belém – Pará</p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=-1.368678%2C-48.4394465"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Ver localização no mapa
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="map-placeholder overflow-hidden" data-reveal="right">
            <iframe
              src="https://www.google.com/maps?q=-1.368678,-48.4394465&z=17&output=embed"
              title="Localização da Paróquia Santa Luzia do Bom Futuro"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '350px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default Home