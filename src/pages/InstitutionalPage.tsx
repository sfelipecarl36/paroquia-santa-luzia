import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Church,
  Clock3,
  Heart,
  MapPin,
  BookOpen,
  Users,
  Images,
  HandHeart,
  Cross,
  Sun,
  MessageCircle,
  ExternalLink,
  Clock,
  Sunrise,
  Sunset,
  Info,
} from 'lucide-react'

import {
  siWhatsapp,
  siInstagram,
  siFacebook,
} from 'simple-icons'

import Header from '../components/Header'
import Footer from '../components/Footer'

import SEO from '../components/SEO'

const pages: Record<
  string,
  {
    eyebrow: string
    title: string
    subtitle: string
    description: string
  }
> = {
  paroquia: {
    eyebrow: 'NOSSA IDENTIDADE',
    title: 'Uma comunidade de fé, acolhida e esperança.',
    subtitle: 'Conheça a Paróquia Santa Luzia do Bom Futuro.',
    description:
      'Somos uma comunidade católica que encontra na fé em Jesus Cristo a inspiração para acolher, evangelizar e servir. Nossa paróquia é um espaço de oração, fraternidade e encontro, onde cada pessoa é convidada a caminhar na fé.',
  },
  noticias: {
    eyebrow: 'ACONTECE NA PARÓQUIA',
    title: 'Notícias e comunicados.',
    subtitle: 'Acompanhe a vida da nossa comunidade.',
    description:
      'Aqui você encontrará comunicados, acontecimentos, eventos, celebrações e notícias da Paróquia Santa Luzia do Bom Futuro.',
  },
  missas: {
    eyebrow: 'CELEBRAÇÕES',
    title: 'Encontre-se com Deus.',
    subtitle: 'Participe das celebrações da nossa comunidade.',
    description:
      'A Santa Missa é o centro da vida cristã. Consulte nesta página os horários das celebrações e acompanhe os avisos sobre solenidades e celebrações especiais.',
  },
  dizimo: {
    eyebrow: 'GESTO DE FÉ E GRATIDÃO',
    title: 'Partilhar é um ato de amor.',
    subtitle: 'Seu dízimo fortalece a missão evangelizadora.',
    description:
      'O dízimo é uma expressão de gratidão a Deus e compromisso com a comunidade. Sua contribuição ajuda a manter as atividades pastorais, a evangelização e as necessidades da nossa paróquia.',
  },
  pastorais: {
    eyebrow: 'SERVIR E EVANGELIZAR',
    title: 'Uma Igreja feita de pessoas.',
    subtitle: 'Conheça nossas pastorais e movimentos.',
    description:
      'As pastorais e movimentos são expressões vivas da missão da Igreja. São pessoas que colocam seus dons a serviço de Deus e dos irmãos.',
  },
  galeria: {
    eyebrow: 'NOSSOS MOMENTOS',
    title: 'A fé também se faz memória.',
    subtitle: 'Recordações da caminhada da nossa comunidade.',
    description:
      'Um espaço dedicado aos registros de nossas celebrações, festas, encontros, atividades pastorais e momentos especiais.',
  },
  contato: {
    eyebrow: 'ESTAMOS À SUA DISPOSIÇÃO',
    title: 'Será uma alegria receber você.',
    subtitle: 'Entre em contato ou venha nos visitar.',
    description:
      'A Paróquia Santa Luzia do Bom Futuro está localizada no bairro Parque Verde, em Belém do Pará. Será uma alegria acolher você em nossa comunidade.',
  },
}

function ParoquiaContent() {
  return (
    <div className="bg-[#fffdf8]">
      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full border border-[#d9c58a]/30" />
        <div className="absolute -right-20 top-12 h-72 w-72 rounded-full border border-[#d9c58a]/20" />

        <div className="relative mx-auto grid w-full min-w-0 max-w-6xl items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="mb-5 block text-xs font-bold uppercase tracking-[0.3em] text-[#9b7842]">
              Nossa comunidade
            </span>

            <h2 className="mb-7 text-4xl font-semibold leading-tight text-[#173d2b] md:text-6xl">
              Um lugar de fé,
              <br />
              <span className="font-serif italic text-[#9b7842]">
                encontro e esperança.
              </span>
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
              A Paróquia Santa Luzia do Bom Futuro é uma comunidade
              católica que busca viver e testemunhar o Evangelho,
              fortalecendo os laços de fé, fraternidade e solidariedade.
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600">
              Aqui, cada pessoa é convidada a se aproximar de Deus,
              participar da vida comunitária e descobrir a alegria
              de caminhar junto com os irmãos.
            </p>

            <Link
              style={{ color: 'white' }}
              to="/missas"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#173d2b] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#315b40]"
            >
              Participe conosco
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative mx-auto w-full min-w-0 max-w-md">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-[#d9c58a]/70" />

            <div className="relative flex min-h-[390px] w-full min-w-0 items-center justify-center overflow-hidden rounded-[2rem] bg-[#173d2b] p-5 sm:p-10 md:min-h-[470px]">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[1px] border-white" />
                <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border-[1px] border-white" />
                <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border-[1px] border-white" />
              </div>

              <div className="relative text-center">
                <div className="mx-auto mb-7 flex h-64 w-64 items-center justify-center rounded-full border border-[#d9c58a]/40 bg-white/5 p-7 md:h-72 md:w-72">
                  <img
                    src="/images/brasao-paroquia.png"
                    alt="Brasão da Paróquia Santa Luzia do Bom Futuro"
                    className="h-full w-full object-contain"
                  />
                </div>

                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d9c58a]">
                  Paróquia Santa Luzia
                </span>

                <p className="mt-2 text-sm text-white/70">
                  Bom Futuro · Belém - PA
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e9e2d2] bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.25em] text-[#9b7842]">
              Nossa essência
            </span>

            <h2 className="text-3xl font-semibold leading-tight text-[#173d2b] md:text-4xl">
              Uma Igreja que acolhe, evangeliza e serve.
            </h2>

            <p className="mt-5 leading-relaxed text-gray-600">
              A vida paroquial é construída pela participação de
              pessoas que compartilham a mesma fé e o desejo de
              contribuir para uma comunidade cada vez mais fraterna.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-[#e9e2d2] bg-[#fffdf8] p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#173d2b]/10 text-[#173d2b]">
                <Heart size={28} />
              </div>

              <h3 className="mb-3 text-xl font-semibold text-[#173d2b]">
                Acolhimento
              </h3>

              <p className="leading-relaxed text-gray-600">
                Uma comunidade aberta ao encontro, à escuta e à
                fraternidade, onde cada pessoa é recebida com respeito
                e amor.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e9e2d2] bg-[#fffdf8] p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d9c58a]/20 text-[#9b7842]">
                <BookOpen size={28} />
              </div>

              <h3 className="mb-3 text-xl font-semibold text-[#173d2b]">
                Evangelização
              </h3>

              <p className="leading-relaxed text-gray-600">
                A missão de anunciar o Evangelho e cultivar uma fé
                viva, fortalecida pela Palavra de Deus e pela vida
                sacramental.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e9e2d2] bg-[#fffdf8] p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#173d2b]/10 text-[#173d2b]">
                <HandHeart size={28} />
              </div>

              <h3 className="mb-3 text-xl font-semibold text-[#173d2b]">
                Serviço
              </h3>

              <p className="leading-relaxed text-gray-600">
                A disposição de colocar os dons a serviço dos irmãos,
                promovendo a solidariedade e o cuidado com o próximo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#102d21] px-6 py-20 text-white md:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 75% 45%, rgba(217,197,138,0.28), transparent 28%), radial-gradient(circle at 20% 20%, rgba(49,91,64,0.8), transparent 35%)' }} />
        <div className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '42px 42px' }} />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div className="order-2 max-w-xl md:order-1">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#d9c58a]">Presença e missão pastoral</span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
              Caminhando com o nosso <span className="font-serif italic text-[#e8d8a8]">pastor.</span>
            </h2>
            <p className="mt-6 pt-2 leading-8 text-white/75">
              A missão de conduzir uma comunidade é vivida na escuta, no acolhimento e no serviço. Em comunhão com toda a paróquia, nosso pároco acompanha a caminhada de fé e incentiva cada pessoa a participar da vida e da missão da Igreja.
            </p>
            <div className="mt-8 flex items-center gap-4 border-l-2 border-[#d9c58a] pl-5">
              <Cross className="shrink-0 text-[#d9c58a]" size={25} />
              <p className="font-serif text-lg italic text-white/90">“Apascentai o rebanho de Deus que vos foi confiado.”</p>
            </div>
            <p className="mt-3 pl-11 text-xs uppercase tracking-wider text-white/45">1 Pedro 5,2</p>
          </div>

          <div className="relative order-1 mx-auto flex min-h-[390px] w-full max-w-[520px] items-end justify-center md:order-2 md:min-h-[540px]">
            <div className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d9c58a]/30 shadow-[0_0_70px_rgba(217,197,138,0.16)] md:h-[390px] md:w-[390px]" />
            <div className="absolute left-1/2 top-1/2 h-[245px] w-[245px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/20 md:h-[335px] md:w-[335px]" />
            <div className="absolute bottom-8 left-1/2 h-16 w-[75%] -translate-x-1/2 rounded-full bg-[#d9c58a]/20 blur-2xl" />
            <div className="absolute left-[16%] top-[18%] h-2 w-2 rounded-full bg-[#e8d8a8] shadow-[0_0_18px_5px_rgba(232,216,168,0.55)]" />
            <div className="absolute right-[13%] top-[35%] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_15px_4px_rgba(255,255,255,0.45)]" />
            <div className="absolute bottom-[24%] right-[18%] h-2 w-2 rounded-full bg-[#d9c58a] shadow-[0_0_18px_5px_rgba(217,197,138,0.5)]" />
            <img
              src="/images/padre.png"
              alt="Pároco da Paróquia Santa Luzia do Bom Futuro"
              onError={(event) => { event.currentTarget.style.visibility = 'hidden' }}
              className="relative z-10 max-h-[430px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_0_28px_rgba(217,197,138,0.18)] md:max-h-[540px]"
            />
            <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#d9c58a]/35 bg-[#173d2b]/80 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e8d8a8] backdrop-blur-md">
              Pároco: Pe. Francisco Valter Lopes
            </div>
          </div>
        </div>
      </section>


      <section className="relative isolate overflow-hidden bg-[#fffdf8] px-5 py-20 md:px-8 md:py-28">

        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#d9c58a]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#173d2b]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

            {/* IMAGEM DE SANTA LUZIA */}

            <div className="relative order-1 mx-auto w-full max-w-[600px] lg:order-2">

              <div className="absolute -inset-4 rounded-[3rem] border border-[#d9c58a]/50" />

              <div className="relative min-h-[520px] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#214b36] via-[#173d2b] to-[#0c281b] sm:min-h-[680px]">

                {/* Iluminação decorativa */}

                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute left-1/2 top-[40%] h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d9c58a]/10 blur-[80px]" />

                  <div className="absolute left-1/2 top-[40%] h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d9c58a]/20" />

                  <div className="absolute left-1/2 top-[40%] h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d9c58a]/15" />

                  <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#d9c58a]/20" />

                  <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full border border-white/10" />
                </div>

                {/* Detalhes dourados */}

                <div className="absolute left-8 top-8 z-20 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#d9c58a]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d9c58a]">
                    Nossa padroeira
                  </span>
                </div>

                {/* Imagem principal */}

                <div className="absolute inset-x-0 bottom-0 top-12 flex items-center justify-center px-3 pb-16">

                  <img
                    src="/images/santa-luzia.png"
                    alt="Imagem de Santa Luzia, padroeira da Paróquia Santa Luzia do Bom Futuro"
                    className="relative z-10 h-full w-full object-contain object-center drop-shadow-[0_20px_35px_rgba(0,0,0,0.35)]"
                    onError={(event) => {
                      console.error('Não foi possível carregar /images/santa-luzia.png')
                      event.currentTarget.style.visibility = 'hidden'
                    }}
                  />

                </div>

                {/* Rodapé da imagem */}

                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#0c281b] via-[#0c281b]/90 to-transparent px-6 pb-8 pt-20 text-center">

                  <div className="mx-auto mb-3 h-px w-16 bg-[#d9c58a]" />

                  <h3 className="font-serif text-3xl italic text-white md:text-4xl">
                    Santa Luzia
                  </h3>

                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.22em] text-[#d9c58a]">
                    Padroeira de nossa comunidade
                  </p>

                </div>

              </div>

              {/* Selo da celebração */}

              <div className="absolute -bottom-8 -left-3 z-30 flex h-28 w-28 flex-col items-center justify-center rounded-full border-[5px] border-[#fffdf8] bg-[#d9c58a] text-center shadow-xl sm:-left-8 sm:h-36 sm:w-36">

                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#173d2b] sm:text-[10px]">
                  Festa litúrgica
                </span>

                <span className="mt-1 font-serif text-3xl font-bold text-[#173d2b] sm:text-4xl">
                  13
                </span>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#173d2b]">
                  Dezembro
                </span>

              </div>

            </div>

            {/* CONTEÚDO */}

            <div className="order-2 pt-5 lg:order-1 lg:pt-0">

              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-[#9b7842]">
                <span className="h-px w-10 bg-[#d9c58a]" />
                Conheça nossa história
              </div>

              <h2 className="mt-7 pt-2 font-serif text-4xl font-medium leading-[1.15] text-[#173d2b] sm:text-5xl lg:text-[3.8rem]">
                Santa Luzia,
                <span className="mt-3 block italic text-[#9b7842]">
                  testemunha da luz de Cristo.
                </span>
              </h2>

              <div className="mt-7 h-1 w-20 rounded-full bg-[#d9c58a]" />

              <p className="mt-8 pt-4 text-base leading-8 text-gray-600 md:text-lg">
                Santa Luzia, venerada pela Igreja como virgem e mártir,
                é uma das santas mais queridas da tradição cristã.
                Nascida em Siracusa, na Sicília, viveu nos primeiros
                séculos do cristianismo e ficou conhecida por sua
                profunda fé, sua coragem e sua fidelidade a Jesus Cristo.
              </p>

              <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
                Segundo a tradição, mesmo diante das perseguições
                contra os cristãos, Luzia permaneceu firme em sua
                decisão de seguir o Evangelho, entregando sua vida
                por amor a Deus. Seu testemunho atravessou gerações
                e se tornou um exemplo de perseverança, esperança
                e confiança na luz que vem de Cristo.
              </p>

              <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
                Seu nome é tradicionalmente associado à luz. Por isso,
                Santa Luzia é especialmente invocada pelos fiéis como
                padroeira da visão e símbolo de iluminação espiritual.
                Sua memória litúrgica é celebrada em 13 de dezembro.
              </p>

              {/* Citação */}

              <div className="mt-9 rounded-2xl border border-[#d9c58a]/40 bg-[#f5f0e4] p-6 md:p-7">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#9b7842]">
                    <Cross size={25} />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9b7842]">
                      Seu testemunho
                    </span>

                    <p className="mt-3 font-serif text-xl italic leading-relaxed text-[#173d2b] md:text-2xl">
                      “Permanecer na luz de Cristo é encontrar a força
                      para viver a fé com coragem, esperança e amor.”
                    </p>
                  </div>

                </div>

              </div>

              {/* Informações */}

              <div className="mt-9 flex flex-wrap items-center gap-7">

                <div>
                  <span className="block text-2xl font-semibold text-[#173d2b]">
                    13 de dezembro
                  </span>

                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#9b7842]">
                    Memória de Santa Luzia
                  </span>
                </div>

                <div className="hidden h-12 w-px bg-[#d9c58a] sm:block" />

                <div>
                  <span className="block text-base font-semibold text-[#173d2b]">
                    Virgem e mártir
                  </span>

                  <span className="mt-1 block text-xs text-gray-500">
                    Exemplo de fidelidade a Cristo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="relative overflow-hidden border-y border-[#e9e2d2] bg-white px-6 py-20 md:py-28">
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#d9c58a]/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.25em] text-[#9b7842]">
              Nossa caminhada de fé
            </span>
            <h2 className="text-3xl font-semibold leading-tight text-[#173d2b] md:text-5xl">
              Uma história construída <span className="font-serif italic text-[#9b7842]">em comunidade.</span>
            </h2>
            <p className="mt-6 pt-4 leading-relaxed text-gray-600 md:text-lg">
              A Paróquia Santa Luzia do Bom Futuro, parte da Região Episcopal Coração Eucarístico de Jesus da Arquidiocese de Belém, nasceu do desejo de cultivar uma Igreja próxima, viva e acolhedora para o povo de Deus no bairro Parque Verde, em Belém (PA). Mais do que um espaço físico, somos uma família de comunidades reunida para escutar a Palavra, celebrar os sacramentos e responder aos desafios pastorais do nosso tempo.
            </p>
          </div>

          <div className="relative mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl bg-[#173d2b] p-8 text-white shadow-lg md:p-10">
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />
              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#d9c58a]">25 de março de 2014</span>
                <h3 className="mt-4 text-2xl font-semibold">Criação da paróquia</h3>
                <p className="mt-4 text-sm leading-7 text-white/80">
                  O decreto de criação foi assinado na Solenidade da Anunciação do Senhor pelo Arcebispo Metropolitano de Belém, Dom Alberto Taveira Corrêa, com lavratura do Chanceler da Arquidiocese, Pe. Jaime Barbosa Sidonio. Uma data que recorda a entrega e a abertura ao chamado de Deus.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-[#e9e2d2] bg-[#fffdf8] p-8 shadow-sm md:p-10">
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#d9c58a]/40" />
              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b7842]">30 de março de 2014 · 17h</span>
                <h3 className="mt-4 text-2xl font-semibold text-[#173d2b]">Instalação oficial</h3>
                <p className="mt-4 text-sm leading-7 text-gray-600">
                  A paróquia foi oficialmente instalada em celebração eucarística presidida por Dom Alberto, na igreja da comunidade que lhe dá nome. Na ocasião, Pe. Valdir Gomes da Silva assumiu como primeiro pároco, na presença de sacerdotes, diáconos, religiosos, consagrados, pastorais, movimentos e fiéis.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-3xl border border-[#e9e2d2] bg-[#fffdf8] p-8 md:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d9c58a]/20 text-[#9b7842]">
                <Users size={28} />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b7842]">Raízes e comunidades</span>
              <h3 className="mt-3 text-2xl font-semibold text-[#173d2b]">Uma família de comunidades</h3>
              <p className="mt-4 leading-7 text-gray-600">
                Nossa história brotou do desmembramento das Paróquias Santa Edwiges e Natividade de Nosso Senhor Jesus Cristo, reunindo forças evangelizadoras para servir ainda melhor às famílias locais.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Comunidade São Francisco',
                  'Comunidade Nossa Senhora de Nazaré',
                  'Áreas de Evangelização nos Condomínios Boulevard e Green Ville, ambos na Avenida Augusto Montenegro',
                ].map((comunidade) => (
                  <li key={comunidade} className="flex items-start gap-3 text-sm leading-6 text-[#315b40]">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#9b7842]" />
                    {comunidade}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#edf3ed] p-8 md:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#315b40] shadow-sm">
                <MapPin size={28} />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b7842]">Território paroquial</span>
              <h3 className="mt-3 text-2xl font-semibold text-[#173d2b]">Uma missão presente no território</h3>
              <p className="mt-4 text-sm leading-7 text-gray-600">
                Nosso território paroquial tem início na Rua Dom Pedro com a Avenida Brasil, segue pela Avenida Independência até a Avenida Augusto Montenegro — pelo lado esquerdo até a Alameda São Jorge, próximo ao Condomínio Green Ville — e continua pela Alameda Mar até o ponto de partida, fazendo divisa com as Paróquias Santa Edwiges e Natividade de Nosso Senhor Jesus Cristo.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
            <div className="h-px w-20 bg-[#d9c58a]" />
            <p className="max-w-2xl font-serif text-lg italic leading-relaxed text-[#315b40] md:text-xl">
              Desde 2014, seguimos caminhando juntos, anunciando o Evangelho e construindo uma Igreja próxima, viva e acolhedora.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#173d2b] px-6 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#d9c58a]/40 bg-white/5 text-[#d9c58a]">
            <Sun size={30} />
          </div>

          <span className="mb-4 block text-xs font-bold uppercase tracking-[0.25em] text-[#d9c58a]">
            Você faz parte desta comunidade
          </span>

          <h2 className="mb-6 text-3xl font-semibold leading-tight md:text-5xl">
            Nossa comunidade tem espaço para você.
          </h2>

          <p className="mx-auto max-w-2xl leading-relaxed text-white/75">
            Venha participar das celebrações, conhecer nossa
            comunidade e caminhar conosco na fé.
            Será uma alegria receber você!
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/missas"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#d9c58a] px-7 py-4 text-sm font-semibold text-[#173d2b] transition hover:bg-[#ead9a7]"
            >
              Horários das missas
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contato"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Como chegar
              <MapPin size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}


function PageContent({ page }: { page: string }) {
  if (page === 'noticias') {
    return (
      <div className="internal-content">
        <div className="empty-state">
          <CalendarDays size={42} />
          <h2>Em breve, novidades da nossa comunidade.</h2>
          <p>
            As notícias e comunicados oficiais serão publicados
            nesta página pela administração paroquial.
          </p>
        </div>
      </div>
    )
  }

  if (page === 'missas') {
    return (
      <div className="internal-content">
        <div className="info-card">
          <Church size={35} />
          <h2>Santa Missa</h2>
          <p>
            Os dias e horários oficiais das celebrações serão
            divulgados aqui.
          </p>
          <span className="status-label">
            <Clock3 size={15} /> Horários em atualização
          </span>
        </div>
      </div>
    )
  }

  if (page === 'dizimo') {
    return (
      <div className="internal-content">
        <div className="info-card donation-info-card">
          <Heart size={38} />
          <h2>Contribua com nossa missão</h2>
          <p>
            A paróquia já possui uma chave PIX para receber
            contribuições. Os dados oficiais e o QR Code serão
            disponibilizados nesta área após a configuração.
          </p>
          <span className="status-label">
            PIX disponível — cadastro em configuração
          </span>
        </div>
      </div>
    )
  }



  if (page === 'pastorais') {
    const pastorais = [
      {
        nome: 'Pastoral do Dízimo',
        categoria: 'Partilha e corresponsabilidade',
        icone: <Heart size={25} />,
        perspectiva:
          'A Pastoral do Dízimo tem como missão conscientizar os fiéis sobre a importância da partilha como um ato de fé, gratidão e corresponsabilidade pela manutenção da Igreja. Por meio da acolhida e do diálogo, a equipe trabalha para mostrar que o dízimo vai além de uma contribuição financeira, sendo um instrumento vital que sustenta as dimensões religiosa, missionária e social da comunidade paroquial.',
        atuacao:
          'Os agentes atuam no acolhimento dos dizimistas antes e depois das celebrações, na atualização de cadastros, na prestação de contas transparente e na realização de campanhas de sensibilização.',
        participacao:
          'Quem deseja ingressar nessa pastoral encontra um ambiente fraterno, ideal para pessoas comunicativas, organizadas e que desejam servir à Igreja promovendo a cultura da generosidade.',
      },
      {
        nome: 'Pastoral da Catequese',
        categoria: 'Iniciação à vida cristã',
        icone: <BookOpen size={25} />,
        perspectiva:
          'A Pastoral da Catequese é responsável pela iniciação à vida cristã, preparando crianças, jovens e adultos para receberem os sacramentos da Eucaristia e da Crisma, além de aprofundar o conhecimento sobre a Palavra de Deus e a doutrina católica. O objetivo principal é formar discípulos missionários, ajudando cada catequizando a construir uma relação pessoal e duradoura com Jesus Cristo e com a comunidade.',
        atuacao:
          'Os catequistas conduzem encontros semanais dinâmicos, participam de formações contínuas e acompanham as famílias durante todo o processo de amadurecimento na fé.',
        participacao:
          'Para fazer parte dessa missão, basta ter amor pela evangelização, disposição para estudar e testemunhar o Evangelho, caminhando junto aos que estão dando os primeiros passos na vida eclesial.',
      },
      {
        nome: 'Pastoral do Batismo',
        categoria: 'Acolhida e sacramentos',
        icone: <Church size={25} />,
        perspectiva:
          'A Pastoral do Batismo acolhe as famílias que desejam iniciar seus filhos na fé cristã por meio do primeiro sacramento da Igreja. Sua função é despertar nos pais e padrinhos a consciência da responsabilidade espiritual que assumem ao educar a criança nos caminhos do Evangelho, integrando-a à família de Deus.',
        atuacao:
          'Na prática, os agentes realizam encontros de preparação (cursos de batismo), organizam a documentação necessária e auxiliam o celebrante durante o rito litúrgico na igreja.',
        participacao:
          'É uma pastoral acolhedora e missionária, aberta a casais e leigos que gostam de receber bem as pessoas e transmitir a alegria do nascimento para a vida nova em Cristo.',
      },
      {
        nome: 'Pastoral da Guarda',
        categoria: 'Acolhimento e organização',
        icone: <Users size={25} />,
        perspectiva:
          'A Pastoral da Guarda dedica-se a zelar pela ordem, segurança e bem-estar de todos os fiéis que frequentam as celebrações, eventos e festas da paróquia. Inspirados pelo espírito de serviço e vigilância fraterna, seus membros garantem que o ambiente da igreja seja sempre tranquilo, organizado e propício à oração e ao encontro com Deus.',
        atuacao:
          'Durante as missas e grandes solenidades, a equipe atua na orientação do fluxo de pessoas, no cuidado com o patrimônio da comunidade e no apoio imediato a idosos, crianças ou qualquer pessoa que necessite de auxílio.',
        participacao:
          'Podem participar homens e mulheres dispostos a doar seu tempo com atenção, cordialidade e senso de responsabilidade pelo próximo.',
      },
      {
        nome: 'Grupo de Evangelização Anunciação',
        categoria: 'Oração e anúncio do Evangelho',
        icone: <Sun size={25} />,
        perspectiva:
          'O Grupo de Evangelização Anunciação tem como carisma levar a Boa Nova de Jesus Cristo de forma viva e acolhedora, promovendo o encontro pessoal com Deus por meio da oração, do louvor e da partilha da Palavra. O grupo busca reavivar a fé dos paroquianos e alcançar aqueles que estão afastados da vida comunitária.',
        atuacao:
          'Suas atividades envolvem reuniões semanais de oração, pregações, momentos de espiritualidade e ações missionárias dentro e fora da paróquia.',
        participacao:
          'É um espaço aberto a jovens e adultos que desejam aprofundar sua experiência espiritual, desenvolver seus carismas e trabalhar ativamente no anúncio do Evangelho.',
      },
      {
        nome: 'EESA — Escola de Evangelização Santo André',
        categoria: 'Formação de evangelizadores',
        icone: <BookOpen size={25} />,
        perspectiva:
          'A Escola de Evangelização Santo André (EESA) é um projeto internacional de nova evangelização que tem como missão formar evangelizadores capacitados para anunciar Jesus Cristo com fervor, novos métodos e novas expressões. Inspirada no apóstolo Santo André — que teve a iniciativa de levar seu irmão Pedro até Jesus —, a escola busca despertar nos batizados o compromisso missionário e o amor profundo pela Palavra de Deus.',
        atuacao:
          'Por meio de cursos dinâmicos, vivenciais e fundamentados na doutrina da Igreja, a EESA oferece uma formação sistemática que transforma a vida espiritual dos participantes e os prepara para atuar em diversas frentes da paróquia.',
        participacao:
          'Qualquer paroquiano que deseje ter um encontro vivo com Deus, aprofundar sua fé e aprender de forma prática como evangelizar pode participar dos cursos e integrar essa missão.',
      },
      {
        nome: 'Apostolado da Oração',
        categoria: 'Rede Mundial de Oração do Papa',
        icone: <Heart size={25} />,
        perspectiva:
          'O Apostolado da Oração é um movimento tradicional da Igreja que tem como missão cultivar a devoção ao Sagrado Coração de Jesus e rezar pelas intenções do Papa e pelas necessidades da humanidade. Seus membros oferecem diariamente suas vidas, trabalhos e orações em reparação e intercessão pela Igreja e pelo mundo.',
        atuacao:
          'A atuação do grupo inclui a participação fiel na missa da primeira sexta-feira de cada mês, a recitação do terço, a visita a doentes e o apoio espiritual constante à paróquia.',
        participacao:
          'Pessoas de todas as idades — especialmente aquelas que possuem forte inclinação para a vida contemplativa e de intercessão — são muito bem-vindas para integrar essa corrente de fé.',
      },
      {
        nome: 'Terço dos Homens',
        categoria: 'Devoção mariana e fraternidade',
        icone: <Users size={25} />,
        perspectiva:
          'O Terço dos Homens é um movimento que reúne homens de todas as idades para rezar o Santo Terço, fortalecendo a espiritualidade masculina e o papel do homem como pilar de fé na família e na sociedade. Através da devoção a Nossa Senhora, o grupo busca aproximar os homens de Deus e da vida sacramental da Igreja.',
        atuacao:
          'Os encontros acontecem semanalmente na paróquia, em um clima simples, fraterno e acolhedor, onde a oração se une à reflexão da Palavra e à partilha de experiências de vida.',
        participacao:
          'Não é necessário ter conhecimento prévio; basta o desejo de rezar, fortalecer a fé e caminhar junto a outros irmãos na Igreja.',
      },
      {
        nome: 'MESCE',
        categoria: 'Ministros Extraordinários da Sagrada Comunhão Eucarística',
        icone: <Cross size={25} />,
        perspectiva:
          'Os Ministros Extraordinários da Sagrada Comunhão Eucarística (MESCE) têm a nobre função de auxiliar o sacerdote na distribuição da Eucaristia durante as missas e levar o Corpo de Cristo aos enfermos e idosos impossibilitados de ir à igreja. É um ministério de profundo amor e reverência ao Santíssimo Sacramento.',
        atuacao:
          'Além do serviço no altar, os ministros realizam visitas periódicas às residências e hospitais, levando conforto espiritual, oração e a comunhão aos que sofrem.',
        participacao:
          'Os membros são convidados pelo pároco e passam por uma formação litúrgica e espiritual específica, sendo um serviço indicado para leigos comprometidos e com sólida vida de fé.',
      },
      {
        nome: 'Servidores do Altar',
        categoria: 'Serviço e amor à liturgia',
        icone: <Church size={25} />,
        perspectiva:
          'O grupo dos Servidores do Altar é formado por crianças, adolescentes e jovens que auxiliam o sacerdote nas celebrações litúrgicas, servindo ao altar com zelo, disciplina e alegria. Essa pastoral desperta desde cedo o amor pela Eucaristia, o respeito pelo sagrado e o espírito de serviço na casa de Deus.',
        atuacao:
          'Durante as missas, os coroinhas cuidam dos objetos litúrgicos, auxiliam no ofertório, conduzem o turíbulo e a cruz processional, ajudando para que a liturgia transcorra com beleza e organização.',
        participacao:
          'Para participar, basta que a criança ou jovem tenha interesse em servir ao altar, contar com o apoio dos pais e participar dos encontros de formação.',
      },
      {
        nome: 'Pastoral da Liturgia',
        categoria: 'Celebração e vida sacramental',
        icone: <BookOpen size={25} />,
        perspectiva:
          'A Pastoral da Liturgia é responsável por preparar, organizar e animar as celebrações da paróquia, garantindo que cada missa ou rito seja vivido com profundidade, beleza e fiel observância às normas da Igreja. Seu propósito é ajudar a assembleia a participar ativamente do mistério celebrado, favorecendo o encontro com Deus.',
        atuacao:
          'A equipe atua na escala de leitores, na preparação dos comentários, na ornamentação do espaço celebrativo e na coordenação dos momentos da missa, sempre em sintonia com o calendário litúrgico.',
        participacao:
          'Pessoas que gostam de ler bem, têm sensibilidade para a espiritualidade e desejam servir na organização das celebrações têm espaço garantido nessa pastoral.',
      },
      {
        nome: 'Pastoral da Música',
        categoria: 'Música, oração e liturgia',
        icone: <Sun size={25} />,
        perspectiva:
          'A Pastoral da Música coloca os dons musicais a serviço da evangelização e da liturgia. Por meio do canto e da música, ajuda a assembleia a rezar, participar das celebrações e viver com mais profundidade os mistérios da fé.',
        atuacao:
          'Sua missão envolve a preparação dos cantos litúrgicos, a organização dos serviços musicais nas celebrações e o cuidado com a harmonia entre música, tempo litúrgico e momentos da Santa Missa.',
        participacao:
          'Pessoas que gostam de cantar, tocar instrumentos ou colaborar na organização musical podem encontrar nesse serviço uma oportunidade de colocar seus talentos a serviço de Deus e da comunidade.',
        provisoria: true,
      },
    ]

    return (
      <div className="overflow-hidden bg-[#fffdf8]">
        <section className="relative overflow-hidden bg-[#173d2b] px-6 py-20 text-white md:py-28">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 rounded-full border border-[#d9c58a]/20" />

          <div className="relative mx-auto max-w-5xl text-center">
            <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d9c58a]/30 bg-white/5 text-[#d9c58a]">
              <Users size={32} />
            </div>

            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#d9c58a]">
              Nossa missão
            </span>

            <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">
              Muitos dons, uma só missão:
              <br />
              <span className="font-serif italic text-[#d9c58a]">
                servir e evangelizar.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
              As pastorais, movimentos e serviços são expressões vivas
              da missão da Igreja. Cada pessoa, com seus dons e sua
              disponibilidade, contribui para uma comunidade acolhedora,
              participativa e comprometida com o Evangelho.
            </p>
          </div>
        </section>

        <section className="border-b border-[#e9e2d2] bg-white px-6 py-14">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
            {[
              {
                titulo: 'Vida litúrgica',
                texto: 'Celebrar a fé e servir à vida sacramental da comunidade.',
                icone: <Church size={25} />,
              },
              {
                titulo: 'Formação e evangelização',
                texto: 'Anunciar a Palavra e formar discípulos missionários.',
                icone: <BookOpen size={25} />,
              },
              {
                titulo: 'Serviço e acolhimento',
                texto: 'Colocar os dons a serviço dos irmãos e da comunidade.',
                icone: <HandHeart size={25} />,
              },
            ].map((item, index) => (
              <div
                key={item.titulo}
                className="flex gap-4 rounded-2xl border border-[#e9e2d2] bg-[#fffdf8] p-6"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${index === 1
                    ? 'bg-[#f5f0e4] text-[#9b7842]'
                    : 'bg-[#eaf0e9] text-[#315b40]'
                    }`}
                >
                  {item.icone}
                </div>
                <div>
                  <h3 className="font-semibold text-[#173d2b]">
                    {item.titulo}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    {item.texto}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#9b7842]">
                  Conheça nossos serviços
                </span>
                <h2 className="mt-3 text-3xl font-semibold text-[#173d2b] md:text-4xl">
                  Pastorais e movimentos
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-gray-500">
                Conheça a missão de cada grupo e descubra como seus dons
                podem contribuir para a caminhada paroquial.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {pastorais.map((pastoral) => (
                <article
                  key={pastoral.nome}
                  className="group relative overflow-hidden rounded-3xl border border-[#e9e2d2] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg md:p-9"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full border border-[#d9c58a]/20 transition duration-500 group-hover:scale-125" />

                  <div className="relative">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf0e9] text-[#315b40]">
                        {pastoral.icone}
                      </div>

                      {pastoral.provisoria && (
                        <span className="rounded-full bg-[#f5f0e4] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#9b7842]">
                          Conteúdo provisório
                        </span>
                      )}
                    </div>

                    <span className="mt-6 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#9b7842]">
                      {pastoral.categoria}
                    </span>

                    <h3 className="mt-2 text-2xl font-semibold leading-tight text-[#173d2b]">
                      {pastoral.nome}
                    </h3>

                    <div className="mt-5 space-y-5">
                      <div>
                        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#315b40]">
                          Nossa perspectiva
                        </h4>
                        <p className="text-sm leading-7 text-gray-600">
                          {pastoral.perspectiva}
                        </p>
                      </div>

                      <div className="border-t border-[#eee9df] pt-5">
                        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#315b40]">
                          Como atuamos
                        </h4>
                        <p className="text-sm leading-7 text-gray-600">
                          {pastoral.atuacao}
                        </p>
                      </div>

                      <div className="border-t border-[#eee9df] pt-5">
                        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#315b40]">
                          Como participar
                        </h4>
                        <p className="text-sm leading-7 text-gray-600">
                          {pastoral.participacao}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-[#102d21] px-6 py-20 text-white md:py-24">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#d9c58a]/20" />
          <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[#315b40]/40 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#d9c58a]">
                Comunicação a serviço do Evangelho
              </span>

              <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
                PASCOM
                <span className="block font-serif italic text-[#d9c58a]">
                  Pastoral da Comunicação.
                </span>
              </h2>

              <p className="mt-7 leading-8 text-white/80">
                A Pastoral da Comunicação tem a missão de evangelizar
                por meio das ferramentas de comunicação, conectando
                a paróquia aos fiéis e levando a mensagem do Evangelho
                para além das paredes da igreja. Ela atua como um eixo
                transversal, apoiando e divulgando as ações de todas
                as outras pastorais e movimentos.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  'Redes sociais e site paroquial',
                  'Fotografia e audiovisual',
                  'Transmissões ao vivo',
                  'Avisos e comunicação comunitária',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#d9c58a]" />
                    <span className="text-sm text-white/85">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-l-2 border-[#d9c58a] pl-5">
                <h3 className="text-sm font-semibold text-[#e8d8a8]">
                  Faça parte da PASCOM
                </h3>
                <p className="mt-2 text-sm leading-7 text-white/70">
                  Quem tem habilidades ou interesse em fotografia,
                  design, redação, vídeo ou mídias digitais pode
                  colocar seus talentos a serviço do Reino nessa
                  equipe criativa e dinâmica.
                </p>
              </div>
            </div>

            <div className="relative mx-auto flex min-h-[340px] w-full max-w-md items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full border border-[#d9c58a]/30" />
              <div className="absolute h-60 w-60 rounded-full border border-dashed border-white/20" />
              <div className="absolute h-48 w-48 rounded-full bg-[#d9c58a]/10 blur-2xl" />

              <div className="relative z-10 flex h-64 w-64 items-center justify-center rounded-[2rem] border border-[#d9c58a]/30 bg-white/5 p-8 shadow-[0_0_60px_rgba(217,197,138,0.12)] backdrop-blur-sm">
                <img
                  src="/images/logo-pascom.png"
                  alt="Logo da Pastoral da Comunicação"
                  className="max-h-full max-w-full object-contain"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                  }}
                />
                <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center text-center">
                  <MessageCircle size={45} className="text-[#d9c58a]" />
                  <span className="mt-3 text-xs font-bold uppercase tracking-[0.3em] text-white/70">
                    PASCOM
                  </span>
                </div>
              </div>

              <span className="absolute bottom-0 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d9c58a]/70">
                Comunicar é também evangelizar
              </span>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e9e2d2] bg-[#edf3ed] px-6 py-20 text-center md:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#315b40] shadow-sm">
              <HandHeart size={32} />
            </div>

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#9b7842]">
              Comunidade em missão
            </span>

            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#173d2b] md:text-5xl">
              Existe um lugar para você em nossa comunidade.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-600">
              Cada pessoa tem dons e talentos que podem contribuir
              para a missão da Igreja. Participar de uma pastoral,
              movimento ou serviço é uma oportunidade de crescer
              na fé, fazer novas amizades e ajudar a transformar vidas.
            </p>

            <a
              href="https://wa.me/5591983794121?text=Ol%C3%A1!%20Paz%20e%20bem!%20Gostaria%20de%20conhecer%20as%20pastorais%20e%20formas%20de%20participar%20da%20Par%C3%B3quia%20Santa%20Luzia%20do%20Bom%20Futuro."
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#ffffff' }}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#315b40] px-8 py-4 text-sm font-semibold !text-white shadow-sm transition hover:bg-[#173d2b]"
            >
              Quero participar
              <MessageCircle size={19} />
            </a>
          </div>
        </section>
      </div>
    )
  }



  if (page === 'galeria') {
    return (
      <div className="internal-content">
        <div className="empty-state">
          <Images size={42} />
          <h2>Nossos registros e celebrações.</h2>
          <p>
            Em breve, você poderá acompanhar os registros
            fotográficos da nossa comunidade.
          </p>
        </div>
      </div>
    )
  }



  if (page === 'contato') {
    const endereco =
      'Rua Bragança, 103A - Parque Verde, Belém - PA, 66633-630'

    const mapa =
      'https://www.google.com/maps/place/Par%C3%B3quia+Santa+Luzia+do+Bom+Futuro/@-1.3688296,-48.4396789,18.75z/data=!4m6!3m5!1s0x92a461d4cfdc3283:0x262032cb7b7118ec!8m2!3d-1.368678!4d-48.4394465!16s%2Fg%2F11bzzzcm1m'

    const mapaEmbed =
      'https://www.google.com/maps?q=-1.368678,-48.4394465&z=17&output=embed'

    const redesSociais = [
      {
        title: 'WhatsApp',
        description: 'Fale diretamente com nossa equipe de atendimento.',
        detail: '(91) 98379-4121',
        href: 'https://wa.me/5591983794121',
        icon: siWhatsapp,
        color: 'bg-[#e8f7ed]',
        iconColor: '#25D366',
      },
      {
        title: 'Instagram',
        description: 'Acompanhe nossas celebrações, atividades e comunicados.',
        detail: '@paroquiasantaluziabomfuturo',
        href: 'https://www.instagram.com/paroquiasantaluziabomfuturo/',
        icon: siInstagram,
        color: 'bg-[#fbeaf0]',
        iconColor: '#E1306C',
      },
      {
        title: 'Facebook',
        description: 'Fique por dentro das novidades e publicações da nossa paróquia.',
        detail: 'Acessar nossa página',
        href: 'https://www.facebook.com/profile.php?id=61554055960689',
        icon: siFacebook,
        color: 'bg-[#eaf1ff]',
        iconColor: '#1877F2',
      },
    ]

    return (
      <div className="bg-[#fffdf8]">
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eaf0e9] text-[#315b40]">
                <MessageCircle size={32} />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#9b7842]">
                Estamos à sua disposição
              </span>

              <h2 className="mt-4 text-3xl font-semibold text-[#173d2b] md:text-5xl">
                Será uma alegria falar com você.
              </h2>

              <p className="mt-5 leading-relaxed text-gray-600">
                Entre em contato, acompanhe nossas redes sociais
                ou venha nos visitar. Nossa comunidade está de
                portas abertas para acolher você.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {redesSociais.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl border border-[#e9e2d2] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="29"
                      height="29"
                      fill={item.iconColor}
                      role="img"
                      aria-label={item.title}
                    >
                      <path d={item.icon.path} />
                    </svg>
                  </div>

                  <h3 className="text-xl font-semibold text-[#173d2b]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {item.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#315b40]">
                    {item.detail}
                    <ExternalLink size={15} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>


        <section className="border-y border-[#e9e2d2] bg-[#f7f5ee] px-6 py-14">
          <div className="mx-auto max-w-6xl">
            <div className="overflow-hidden rounded-3xl border border-[#e9e2d2] bg-white shadow-sm">
              <div className="grid items-center gap-8 p-7 md:grid-cols-[1fr_auto] md:p-10">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf0e9] text-[#315b40]">
                      <Clock size={25} />
                    </div>

                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b7842]">
                        Atendimento presencial
                      </span>
                      <h2 className="mt-1 text-2xl font-semibold text-[#173d2b] md:text-3xl">
                        Horário de funcionamento
                      </h2>
                    </div>
                  </div>

                  <p className="mt-5 pt-4 max-w-xl text-sm leading-7 text-gray-600">
                    Nossa secretaria está disponível para acolher você,
                    prestar informações e auxiliar nas necessidades
                    administrativas e pastorais da comunidade.
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#315b40]">
                    <CalendarDays size={17} />
                    De terça-feira a sábado
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 md:min-w-[340px] md:grid-cols-1">
                  <div className="rounded-2xl bg-[#edf3ed] p-5">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#315b40]">
                      Manhã
                    </span>
                    <div className="mt-2 flex items-center gap-3">
                      <Sunrise size={22} className="text-[#9b7842]" />
                      <span className="text-2xl font-semibold text-[#173d2b]">
                        08h às 12h
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#f5f0e4] p-5">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b7842]">
                      Tarde
                    </span>
                    <div className="mt-2 flex items-center gap-3">
                      <Sunset size={22} className="text-[#9b7842]" />
                      <span className="text-2xl font-semibold text-[#173d2b]">
                        15h às 18h
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#e9e2d2] bg-[#fffdf8] px-7 py-4 md:px-10">
                <Info size={17} className="mt-0.5 shrink-0 text-[#9b7842]" />
                <p className="text-xs leading-6 text-gray-500">
                  O atendimento da secretaria ocorre de terça-feira a sábado.
                </p>
              </div>
            </div>
          </div>
        </section>


        <section className="border-y border-[#e9e2d2] bg-white px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#9b7842]">
                  Como chegar
                </span>

                <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#173d2b] md:text-4xl">
                  Venha nos visitar!
                </h2>

                <p className="mt-5 leading-relaxed text-gray-600">
                  Será uma alegria receber você em nossa
                  comunidade para compartilhar momentos de fé,
                  oração e fraternidade.
                </p>

                <div className="mt-8 flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eaf0e9] text-[#315b40]">
                    <MapPin size={24} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#173d2b]">
                      Endereço
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {endereco}
                    </p>
                  </div>
                </div>

                <a
                  style={{ color: 'white' }}
                  href={mapa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#315b40] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#173d2b]"
                >
                  Como chegar
                  <ArrowUpRight size={18} />
                </a>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[#e9e2d2] bg-[#f2f0e8] shadow-sm">
                <iframe
                  src={mapaEmbed}
                  title="Localização da Paróquia Santa Luzia do Bom Futuro no Google Maps"
                  width="100%"
                  height="430"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#dce7dc] bg-[#edf3ed] px-6 py-16 text-center">
          <div className="mx-auto max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#9b7842]">
              Paróquia Santa Luzia do Bom Futuro
            </span>

            <h2 className="mt-4 text-3xl font-semibold text-[#173d2b] md:text-4xl">
              Esperamos por você!
            </h2>

            <p className="mt-5 leading-relaxed text-gray-600">
              Que a paz de Cristo esteja em seu lar.
              Conte conosco e faça parte da nossa comunidade.
            </p>

            <a
              style={{ color: 'white' }}
              href="https://wa.me/5591983794121"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#315b40] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#173d2b]"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={siWhatsapp.path} />
              </svg>

              Fale conosco
            </a>
          </div>
        </section>
      </div>
    )
  }



  return null
}


export default function InstitutionalPage() {
  const { page } = useParams()
  const data = page ? pages[page] : undefined

  if (!data || !page) {
    return (
      <>
        <Header />
        <section className="not-found">
          <h1>404</h1>
          <p>Esta página não foi encontrada.</p>
          <Link to="/" className="button-primary">
            Voltar ao início <ArrowRight size={17} />
          </Link>
        </section>
        <Footer />
      </>
    )
  }

  if (page === 'paroquia') {
    return (
      <>
        <Header />
        <SEO
          title={data.title}
          description={data.description}
        />

        <section className="internal-hero">
          <div className="internal-hero-slideshow" aria-hidden="true">
            <span className="slide-one" />
            <span className="slide-two" />
            <span className="slide-three" />
          </div>
          <div className="internal-hero-content">
            <span className="section-eyebrow">{data.eyebrow}</span>
            <h1>{data.title}</h1>
            <p>{data.subtitle}</p>

            <div className="breadcrumb">
              <Link to="/">Início</Link>
              <span>/</span>
              <span>{data.eyebrow}</span>
            </div>
          </div>
        </section>

        <ParoquiaContent />

        <div className="internal-back">
          <Link to="/" className="text-link pt-6">
            <ArrowRight size={17} /> Voltar à página inicial
          </Link>
        </div>

        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />

      <section className="internal-hero">
        <div className="internal-hero-slideshow" aria-hidden="true">
          <span className="slide-one" />
          <span className="slide-two" />
          <span className="slide-three" />
        </div>
        <div className="internal-hero-content">
          <span className="section-eyebrow">{data.eyebrow}</span>
          <h1>{data.title}</h1>
          <p>{data.subtitle}</p>

          <div className="breadcrumb">
            <Link to="/">Início</Link>
            <span>/</span>
            <span>{data.eyebrow}</span>
          </div>
        </div>
      </section>

      <section className="internal-intro">
        <div>
          <span className="section-eyebrow">
            SANTA LUZIA DO BOM FUTURO
          </span>
          <h2>{data.subtitle}</h2>
          <p>{data.description}</p>
        </div>
      </section>

      <PageContent page={page} />

      <div className="internal-back">
        <Link to="/" className="text-link pt-6">
          <ArrowRight size={17} /> Voltar à página inicial
        </Link>
      </div>

      <Footer />
    </>
  )
}