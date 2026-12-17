import type { DiaSemana } from '../services/missasService'

export const diasSemana: DiaSemana[] = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
]

/** "08:30:00" → "08:30" */
export function formatarHora(hora: string) {
  return hora.slice(0, 5)
}

export function minutosDoDia(hora: string) {
  const [h, m] = hora.split(':')
  return Number(h) * 60 + Number(m)
}

const formatoData = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

const formatoDataCurta = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

export function formatarData(data: string | null | undefined) {
  if (!data) return ''
  return formatoData.format(new Date(data))
}

export function formatarDataCurta(data: string | null | undefined) {
  if (!data) return ''
  return formatoDataCurta.format(new Date(data)).replace('.', '')
}

export function dataDaNoticia(noticia: { publicada_em: string | null; created_at: string }) {
  return noticia.publicada_em || noticia.created_at
}

/** Estimativa de leitura a partir do HTML do conteúdo. */
export function tempoDeLeitura(html: string) {
  const texto = html.replace(/<[^>]+>/g, ' ').trim()
  const palavras = texto ? texto.split(/\s+/).length : 0
  return Math.max(1, Math.round(palavras / 200))
}

export function plural(qtd: number, singular: string, pluralForm: string) {
  return `${qtd} ${qtd === 1 ? singular : pluralForm}`
}
