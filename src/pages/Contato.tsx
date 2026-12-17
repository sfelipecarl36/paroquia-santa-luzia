import { ArrowUpRight, CalendarDays, MapPin, Navigation, Sunrise, Sunset } from 'lucide-react'

import SEO from '../components/SEO'
import PageHero from '../components/ui/PageHero'
import { BrandIcon } from '../components/ui/SocialIcons'
import { redesSociais, whatsappPath } from '../config/redes'
import { linkWhatsApp, site } from '../config/site'

export default function Contato() {
  return (
    <>
      <SEO
        title="Contato e localização"
        description={`Endereço, horários da secretaria, WhatsApp e redes sociais da ${site.nome}. ${site.endereco.completo}.`}
      />

      <PageHero
        eyebrow="Estamos à sua disposição"
        breadcrumb="Contato"
        title={
          <>
            Será uma alegria <em>receber você.</em>
          </>
        }
        description="Entre em contato, acompanhe nossas redes sociais ou venha nos visitar. Nossa comunidade está de portas abertas para acolher você."
        aside={
          <a
            href={linkWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
              Atendimento por WhatsApp
            </span>
            <span className="numeral mt-2 flex items-center gap-3 text-3xl font-semibold">
              <BrandIcon path={whatsappPath} size={22} className="text-gold-300" />
              {site.whatsapp.exibicao}
            </span>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-white/70 transition group-hover:text-white">
              Iniciar conversa <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </a>
        }
      />

      {/* Canais */}
      <section className="section-tight bg-ivory">
        <div className="container-site">
          <ul className="grid gap-6 md:grid-cols-3">
            {redesSociais.map((rede, index) => (
              <li
                key={rede.nome}
                data-reveal="up"
                style={{ '--reveal-delay': `${index * 100}ms` } as React.CSSProperties}
              >
                <a
                  href={rede.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-interactive group flex h-full flex-col p-7"
                >
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${rede.cor}14`, color: rede.cor }}
                  >
                    <BrandIcon path={rede.path} size={22} />
                  </span>
                  <h2 className="heading heading-md mt-7">{rede.nome}</h2>
                  <p className="mt-2 flex-1 text-sm leading-6 text-ink-mute">{rede.descricao}</p>
                  <span className="mt-6 flex items-center justify-between border-t border-sand pt-5 text-sm font-semibold text-pine-700">
                    <span className="truncate">{rede.detalhe}</span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Secretaria */}
      <section className="section-tight surface-parchment border-y border-sand">
        <div className="container-site grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div data-reveal="left">
            <span className="eyebrow">Atendimento presencial</span>
            <h2 className="display display-md mt-5">
              Horário da <em>secretaria.</em>
            </h2>
            <p className="body-text mt-6 max-w-lg">
              Nossa secretaria está disponível para acolher você, prestar
              informações e auxiliar nas necessidades administrativas e pastorais da
              comunidade.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-pine-700 shadow-soft">
              <CalendarDays size={16} aria-hidden="true" />
              {site.secretaria.dias}
            </p>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2" data-reveal="right">
            {[
              { icone: Sunrise, rotulo: 'Manhã', valor: site.secretaria.manha },
              { icone: Sunset, rotulo: 'Tarde', valor: site.secretaria.tarde },
            ].map(({ icone: Icone, rotulo, valor }) => (
              <div key={rotulo} className="card p-7">
                <dt className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
                  {rotulo}
                  <Icone size={20} className="text-gold-600" aria-hidden="true" />
                </dt>
                <dd className="numeral mt-6 text-[2.6rem] font-semibold leading-none text-pine-800">
                  {valor}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Como chegar */}
      <section className="section-tight bg-ivory">
        <div className="container-site grid items-stretch gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex flex-col" data-reveal="left">
            <span className="eyebrow">Como chegar</span>
            <h2 className="display display-md mt-5">
              Venha nos <em>visitar.</em>
            </h2>
            <p className="body-text mt-6">
              Será uma alegria receber você em nossa comunidade para compartilhar
              momentos de fé, oração e fraternidade.
            </p>

            <address className="mt-8 flex gap-4 not-italic">
              <span className="icon-tile">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-ink">{site.endereco.logradouro}</span>
                <span className="block text-sm leading-6 text-ink-soft">
                  {site.endereco.bairro}, {site.endereco.cidade} – {site.endereco.uf}
                  <br />
                  CEP {site.endereco.cep}
                </span>
              </span>
            </address>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-10">
              <a href={site.mapa.rotas} target="_blank" rel="noopener noreferrer" className="btn">
                <Navigation size={16} aria-hidden="true" />
                Traçar rota
              </a>
              <a href={site.mapa.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Abrir no Google Maps
                <ArrowUpRight size={16} className="btn-arrow-up" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            className="relative min-h-[380px] overflow-hidden rounded-2xl border border-sand bg-linen shadow-lift lg:min-h-[480px]"
            data-reveal="right"
          >
            <iframe
              src={site.mapa.embed}
              title="Mapa com a localização da Paróquia Santa Luzia do Bom Futuro"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="on-dark bg-pine-800 text-white">
        <div className="container-narrow section-tight text-center" data-reveal="up">
          <p className="display display-md">
            Que a paz de Cristo <em>esteja em seu lar.</em>
          </p>
          <p className="lead mx-auto mt-5 max-w-xl">
            Conte conosco e faça parte da nossa comunidade.
          </p>
          <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-lg mt-9">
            <BrandIcon path={whatsappPath} size={18} />
            Fale conosco
          </a>
        </div>
      </section>
    </>
  )
}
