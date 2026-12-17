import { siFacebook, siInstagram, siWhatsapp } from 'simple-icons'
import { linkWhatsApp, site } from './site'

/** Redes sociais oficiais, com o traçado SVG de cada marca. */
export const redesSociais = [
  {
    nome: 'Instagram',
    href: site.redes.instagram.url,
    path: siInstagram.path,
    cor: '#E1306C',
    descricao: 'Celebrações, atividades e comunicados da comunidade.',
    detalhe: site.redes.instagram.usuario,
  },
  {
    nome: 'Facebook',
    href: site.redes.facebook.url,
    path: siFacebook.path,
    cor: '#1877F2',
    descricao: 'Novidades e publicações da nossa paróquia.',
    detalhe: 'Acessar nossa página',
  },
  {
    nome: 'WhatsApp',
    href: linkWhatsApp(),
    path: siWhatsapp.path,
    cor: '#25D366',
    descricao: 'Fale diretamente com a nossa secretaria.',
    detalhe: site.whatsapp.exibicao,
  },
] as const

export const whatsappPath = siWhatsapp.path
