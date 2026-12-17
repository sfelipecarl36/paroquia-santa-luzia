import sharp from 'sharp'

/**
 * Versão leve da capa de uma notícia para pré-visualizações de links
 * (WhatsApp, Facebook). O WhatsApp descarta imagens de prévia pesadas
 * (acima de ~300–600 KB), e as capas enviadas pelo painel podem ter até 5 MB.
 *
 * Só aceita imagens do bucket público `noticias` do próprio Supabase,
 * para que o endpoint não funcione como proxy aberto.
 */

const LARGURA_MAXIMA = 1200
const ALTURA_MAXIMA = 1200
const TAMANHO_MAXIMO_ORIGEM = 12 * 1024 * 1024

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return res.status(405).send('Método não permitido')
  }

  const src = Array.isArray(req.query.src) ? req.query.src[0] : req.query.src
  const supabaseUrl = (process.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '')

  if (!supabaseUrl) {
    return res.status(500).send('Configuração do Supabase não encontrada.')
  }

  const prefixoPermitido = `${supabaseUrl}/storage/v1/object/public/noticias/`

  if (typeof src !== 'string' || !src.startsWith(prefixoPermitido) || src.includes('..')) {
    return res.status(400).send('Imagem não permitida.')
  }

  try {
    const resposta = await fetch(src)

    if (!resposta.ok) {
      return res.status(404).send('Imagem não encontrada.')
    }

    const tamanho = Number(resposta.headers.get('content-length') || 0)
    if (tamanho > TAMANHO_MAXIMO_ORIGEM) {
      return res.status(413).send('Imagem muito grande.')
    }

    const original = Buffer.from(await resposta.arrayBuffer())

    const imagem = await sharp(original)
      .rotate()
      .resize(LARGURA_MAXIMA, ALTURA_MAXIMA, { fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 76, mozjpeg: true })
      .toBuffer()

    res.setHeader('Content-Type', 'image/jpeg')
    res.setHeader('Content-Length', String(imagem.length))
    // O nome do arquivo no Storage é único (UUID): o conteúdo nunca muda.
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=31536000, immutable')

    return res.status(200).send(req.method === 'HEAD' ? '' : imagem)
  } catch (error) {
    console.error('Erro ao gerar imagem de prévia:', error)
    return res.status(500).send('Não foi possível processar a imagem.')
  }
}
