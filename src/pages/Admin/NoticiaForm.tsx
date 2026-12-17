import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Bold,
  Heading2,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Save,
  Send,
  Star,
  Undo2,
  Unlink,
  X,
} from 'lucide-react'

import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import LinkExtension from '@tiptap/extension-link'

import {
  buscarNoticia,
  enviarImagemNoticia,
  gerarSlug,
  salvarNoticia,
} from '../../services/noticiasService'

import AdminLayout from '../../components/layout/AdminLayout'
import Alert from '../../components/ui/Alert'
import { Modal } from '../../components/ui/Dialog'
import { LoadingState } from '../../components/ui/States'

const categorias = [
  'Comunicados',
  'Eventos',
  'Liturgia',
  'Pastorais',
  'Formação',
  'Ação Social',
  'Notícias',
]

export default function NoticiaForm() {
  const { id } = useParams()
  const navigate = useNavigate()

  const editando = Boolean(id)

  const [titulo, setTitulo] = useState('')
  const [slug, setSlug] = useState('')
  const [resumo, setResumo] = useState('')
  const [categoria, setCategoria] = useState('Comunicados')
  const [imagem, setImagem] = useState('')
  const [arquivo, setArquivo] = useState<File | null>(null)
  const [destaque, setDestaque] = useState(false)
  const [status, setStatus] = useState<'rascunho' | 'publicada'>('rascunho')

  const [carregando, setCarregando] = useState(editando)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')

  const [conteudoCarregado, setConteudoCarregado] = useState('')

  const [linkAberto, setLinkAberto] = useState(false)
  const [linkUrl, setLinkUrl] = useState('')

  const editor = useEditor({
    extensions: [
      StarterKit,
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: {
          target: '_blank',
          rel: 'noopener noreferrer',
        },
      }),
    ],
    content: '',
    editorProps: {
      attributes: {
        class: 'news-editor-content',
        'aria-label': 'Conteúdo da notícia',
        'aria-multiline': 'true',
        role: 'textbox',
      },
    },
  })

  // No TipTap 3 o editor não re-renderiza a cada transação:
  // o estado da barra de ferramentas é lido de forma reativa aqui.
  const ativo = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e?.isActive('bold') ?? false,
      italic: e?.isActive('italic') ?? false,
      heading: e?.isActive('heading', { level: 2 }) ?? false,
      bulletList: e?.isActive('bulletList') ?? false,
      orderedList: e?.isActive('orderedList') ?? false,
      blockquote: e?.isActive('blockquote') ?? false,
      link: e?.isActive('link') ?? false,
      podeDesfazer: e?.can().undo() ?? false,
      podeRefazer: e?.can().redo() ?? false,
    }),
  })

  useEffect(() => {
    if (!id) {
      setCarregando(false)
      return
    }

    let cancelado = false

    async function carregar() {
      setCarregando(true)
      setErro('')

      try {
        const noticia = await buscarNoticia(id!)

        if (cancelado) return

        setTitulo(noticia.titulo)
        setSlug(noticia.slug)
        setResumo(noticia.resumo || '')
        setCategoria(noticia.categoria)
        setImagem(noticia.imagem_capa || '')
        setDestaque(noticia.destaque)
        setStatus(noticia.status)
        setConteudoCarregado(noticia.conteudo)
      } catch (error) {
        if (cancelado) return

        console.error('Erro ao carregar notícia:', error)
        setErro('Não foi possível carregar esta notícia.')
      } finally {
        if (!cancelado) {
          setCarregando(false)
        }
      }
    }

    void carregar()

    return () => {
      cancelado = true
    }
  }, [id])

  useEffect(() => {
    if (!editor || !conteudoCarregado) return

    editor.commands.setContent(conteudoCarregado)
  }, [editor, conteudoCarregado])

  // Libera a URL temporária da prévia ao trocar ou remover a imagem.
  useEffect(() => {
    if (!imagem.startsWith('blob:')) return
    return () => URL.revokeObjectURL(imagem)
  }, [imagem])

  function handleTitulo(value: string) {
    setTitulo(value)
    setSlug(gerarSlug(value))
  }

  function selecionarImagem(file?: File) {
    if (!file) return

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setErro('Escolha uma imagem JPG, PNG ou WEBP.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setErro('A imagem deve ter no máximo 5 MB.')
      return
    }

    setErro('')
    setArquivo(file)
    setImagem(URL.createObjectURL(file))
  }

  async function handleSalvar(novoStatus: 'rascunho' | 'publicada') {
    setErro('')
    setSucesso('')

    const conteudo = editor?.getHTML() || ''

    if (!titulo.trim()) {
      setErro('Informe o título da notícia.')
      return
    }

    if (!slug.trim()) {
      setErro('O endereço da notícia não pode ficar vazio.')
      return
    }

    if (!editor || editor.isEmpty) {
      setErro('Escreva o conteúdo da notícia.')
      return
    }

    setSalvando(true)

    try {
      let imagemFinal = imagem

      if (arquivo) {
        imagemFinal = await enviarImagemNoticia(arquivo)
      }

      await salvarNoticia(
        {
          titulo: titulo.trim(),
          slug,
          resumo: resumo.trim(),
          conteudo,
          imagem_capa: imagemFinal || null,
          categoria,
          status: novoStatus,
          destaque,
        },
        id
      )

      setSucesso(
        novoStatus === 'publicada'
          ? 'Notícia publicada com sucesso!'
          : 'Rascunho salvo com sucesso!'
      )

      setTimeout(() => {
        navigate('/admin/noticias')
      }, 900)
    } catch (error) {
      console.error(error)
      setErro(
        error instanceof Error
          ? error.message
          : 'Ocorreu um erro ao salvar a notícia.'
      )
    } finally {
      setSalvando(false)
    }
  }

  function abrirLink() {
    if (!editor) return
    setLinkUrl((editor.getAttributes('link').href as string | undefined) ?? '')
    setLinkAberto(true)
  }

  function aplicarLink() {
    const url = linkUrl.trim()

    if (!url || !editor) {
      setLinkAberto(false)
      return
    }

    const urlValida = /^https?:\/\//i.test(url) ? url : `https://${url}`

    editor.chain().focus().extendMarkRange('link').setLink({
      href: urlValida,
    }).run()

    setLinkAberto(false)
  }

  if (carregando) {
    return (
      <AdminLayout
        eyebrow="Gerenciamento de conteúdo"
        title="Editar notícia"
        back={{ to: '/admin/noticias', label: 'Voltar às notícias' }}
      >
        <LoadingState label="Carregando notícia..." />
      </AdminLayout>
    )
  }

  return (
    <AdminLayout
      eyebrow="Gerenciamento de conteúdo"
      title={editando ? 'Editar notícia' : 'Nova notícia'}
      back={{ to: '/admin/noticias', label: 'Voltar às notícias' }}
    >
      <form
        className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="min-w-0 space-y-6">
          <Painel titulo="Informações da publicação" descricao="Preencha os dados principais da notícia.">
            <div className="space-y-5">
              <div className="field">
                <label className="label" htmlFor="news-title">
                  Título da notícia <span className="text-wine-700" aria-hidden="true">*</span>
                </label>
                <input
                  id="news-title"
                  className="input font-display !text-2xl !font-semibold"
                  placeholder="Ex.: Celebração da Festa de Santa Luzia"
                  value={titulo}
                  onChange={(e) => handleTitulo(e.target.value)}
                  maxLength={180}
                  required
                />
              </div>

              <div className="field">
                <label className="label" htmlFor="news-slug">
                  Endereço da notícia <span className="label-hint">(slug)</span>
                </label>
                <div className="flex overflow-hidden rounded-[var(--radius-md)] border border-stone bg-white focus-within:border-pine-700 focus-within:ring-2 focus-within:ring-pine-700/15">
                  <span className="flex items-center border-r border-sand bg-parchment px-3 text-sm text-ink-mute">
                    /noticias/
                  </span>
                  <input
                    id="news-slug"
                    className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none"
                    value={slug}
                    onChange={(e) => setSlug(gerarSlug(e.target.value))}
                    aria-describedby="slug-ajuda"
                  />
                </div>
                <p id="slug-ajuda" className="help">Gerado a partir do título. Use apenas letras, números e hífens.</p>
              </div>

              <div className="field">
                <label className="label" htmlFor="news-summary">Resumo</label>
                <textarea
                  id="news-summary"
                  className="input"
                  placeholder="Escreva uma breve apresentação da notícia..."
                  value={resumo}
                  onChange={(e) => setResumo(e.target.value)}
                  maxLength={300}
                  rows={3}
                  aria-describedby="resumo-contagem"
                />
                <p id="resumo-contagem" className="help text-right" aria-live="polite">
                  {resumo.length}/300 caracteres
                </p>
              </div>
            </div>
          </Painel>

          <Painel titulo="Conteúdo da notícia" descricao="Escreva o texto que será apresentado aos visitantes." semPadding>
            <div
              role="toolbar"
              aria-label="Formatação do texto"
              className="sticky top-[57px] z-10 flex flex-wrap items-center gap-1 border-y border-sand bg-parchment/95 px-3 py-2 backdrop-blur lg:top-0"
            >
              <BotaoFerramenta rotulo="Negrito" ativo={ativo?.bold} onClick={() => editor?.chain().focus().toggleBold().run()}>
                <Bold size={17} aria-hidden="true" />
              </BotaoFerramenta>
              <BotaoFerramenta rotulo="Itálico" ativo={ativo?.italic} onClick={() => editor?.chain().focus().toggleItalic().run()}>
                <Italic size={17} aria-hidden="true" />
              </BotaoFerramenta>
              <BotaoFerramenta rotulo="Subtítulo" ativo={ativo?.heading} onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}>
                <Heading2 size={17} aria-hidden="true" />
              </BotaoFerramenta>

              <span className="mx-1 h-5 w-px bg-stone" aria-hidden="true" />

              <BotaoFerramenta rotulo="Lista" ativo={ativo?.bulletList} onClick={() => editor?.chain().focus().toggleBulletList().run()}>
                <List size={17} aria-hidden="true" />
              </BotaoFerramenta>
              <BotaoFerramenta rotulo="Lista numerada" ativo={ativo?.orderedList} onClick={() => editor?.chain().focus().toggleOrderedList().run()}>
                <ListOrdered size={17} aria-hidden="true" />
              </BotaoFerramenta>
              <BotaoFerramenta rotulo="Citação" ativo={ativo?.blockquote} onClick={() => editor?.chain().focus().toggleBlockquote().run()}>
                <Quote size={17} aria-hidden="true" />
              </BotaoFerramenta>

              <span className="mx-1 h-5 w-px bg-stone" aria-hidden="true" />

              <BotaoFerramenta rotulo="Adicionar link" ativo={ativo?.link} onClick={abrirLink}>
                <LinkIcon size={17} aria-hidden="true" />
              </BotaoFerramenta>
              {ativo?.link && (
                <BotaoFerramenta rotulo="Remover link" onClick={() => editor?.chain().focus().extendMarkRange('link').unsetLink().run()}>
                  <Unlink size={17} aria-hidden="true" />
                </BotaoFerramenta>
              )}

              <span className="ml-auto flex gap-1">
                <BotaoFerramenta rotulo="Desfazer" desativado={!ativo?.podeDesfazer} onClick={() => editor?.chain().focus().undo().run()}>
                  <Undo2 size={17} aria-hidden="true" />
                </BotaoFerramenta>
                <BotaoFerramenta rotulo="Refazer" desativado={!ativo?.podeRefazer} onClick={() => editor?.chain().focus().redo().run()}>
                  <Redo2 size={17} aria-hidden="true" />
                </BotaoFerramenta>
              </span>
            </div>

            <EditorContent editor={editor} />
          </Painel>
        </div>

        <aside className="space-y-6 xl:sticky xl:top-8">
          <Painel titulo="Publicação" descricao="Defina as opções da notícia.">
            <div className="space-y-5">
              <div className="field">
                <label className="label" htmlFor="news-category">Categoria</label>
                <select
                  id="news-category"
                  className="input"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                >
                  {categorias.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <label className="check">
                <input
                  type="checkbox"
                  checked={destaque}
                  onChange={(e) => setDestaque(e.target.checked)}
                />
                <span>
                  <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <Star size={15} aria-hidden="true" className="text-gold-600" />
                    Destacar na página inicial
                  </span>
                  <span className="mt-1 block text-xs text-ink-mute">
                    Aparece na seção de notícias da home.
                  </span>
                </span>
              </label>

              <div className="flex items-center justify-between rounded-[var(--radius-md)] bg-parchment px-4 py-3 text-sm text-ink-soft">
                Status atual
                <span className={`badge badge-dot ${status === 'publicada' ? 'badge-success' : 'badge-warning'}`}>
                  {status === 'publicada' ? 'Publicada' : 'Rascunho'}
                </span>
              </div>

              <div className="grid gap-3">
                <button
                  type="button"
                  className="btn btn-block"
                  disabled={salvando}
                  onClick={() => handleSalvar('publicada')}
                >
                  {salvando ? (
                    <span className="spinner h-4 w-4 border-white/40 border-t-white" aria-hidden="true" />
                  ) : (
                    <Send size={16} aria-hidden="true" />
                  )}
                  {salvando ? 'Salvando...' : 'Publicar notícia'}
                </button>
                <button
                  type="button"
                  className="btn btn-subtle btn-block"
                  disabled={salvando}
                  onClick={() => handleSalvar('rascunho')}
                >
                  <Save size={16} aria-hidden="true" />
                  Salvar rascunho
                </button>
              </div>

              <div aria-live="polite">
                {erro && <Alert tone="error">{erro}</Alert>}
                {sucesso && <Alert tone="success">{sucesso}</Alert>}
              </div>
            </div>
          </Painel>

          <Painel titulo="Imagem de capa" descricao="Imagem principal da publicação.">
            <label className="group relative flex aspect-[16/10] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[var(--radius-md)] border border-dashed border-stone bg-parchment text-center transition-colors focus-within:border-pine-700 hover:border-pine-700">
              {imagem ? (
                <>
                  <img src={imagem} alt="Prévia da capa" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-pine-950/70 py-2 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                    Trocar imagem
                  </span>
                </>
              ) : (
                <span className="flex flex-col items-center px-4 text-ink-mute">
                  <ImagePlus size={28} aria-hidden="true" className="text-gold-600" />
                  <span className="mt-3 text-sm font-semibold text-ink">Adicionar imagem</span>
                  <span className="mt-1 text-xs">JPG, PNG ou WEBP · máximo de 5 MB</span>
                </span>
              )}

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => selecionarImagem(e.target.files?.[0])}
                className="sr-only"
                aria-label={imagem ? 'Trocar imagem de capa' : 'Adicionar imagem de capa'}
              />
            </label>

            {imagem && (
              <button
                type="button"
                className="btn btn-danger-soft btn-sm mt-3"
                onClick={() => {
                  setImagem('')
                  setArquivo(null)
                }}
              >
                <X size={14} aria-hidden="true" />
                Remover imagem
              </button>
            )}
          </Painel>
        </aside>
      </form>

      <Modal
        open={linkAberto}
        onClose={() => setLinkAberto(false)}
        title="Adicionar link"
        description="O link será aplicado ao texto selecionado e abrirá em nova aba."
        size="sm"
        footer={
          <>
            <button type="button" className="btn btn-subtle btn-square" onClick={() => setLinkAberto(false)}>
              Cancelar
            </button>
            <button type="submit" form="form-link" className="btn btn-square">
              Aplicar link
            </button>
          </>
        }
      >
        <form
          id="form-link"
          onSubmit={(e) => {
            e.preventDefault()
            aplicarLink()
          }}
        >
          <div className="field">
            <label htmlFor="link-url" className="label">Endereço do link</label>
            <input
              id="link-url"
              type="text"
              inputMode="url"
              className="input"
              placeholder="https://"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              data-autofocus
            />
          </div>
        </form>
      </Modal>
    </AdminLayout>
  )
}

function Painel({
  titulo,
  descricao,
  semPadding = false,
  children,
}: {
  titulo: string
  descricao: string
  semPadding?: boolean
  children: ReactNode
}) {
  return (
    <section className="card overflow-hidden">
      <div className="px-6 pb-4 pt-6">
        <h2 className="heading heading-sm">{titulo}</h2>
        <p className="mt-1 text-sm text-ink-mute">{descricao}</p>
      </div>
      <div className={semPadding ? '' : 'px-6 pb-6'}>{children}</div>
    </section>
  )
}

function BotaoFerramenta({
  rotulo,
  ativo = false,
  desativado = false,
  onClick,
  children,
}: {
  rotulo: string
  ativo?: boolean
  desativado?: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      title={rotulo}
      aria-label={rotulo}
      aria-pressed={ativo}
      disabled={desativado}
      onClick={onClick}
      className={`flex h-9 w-9 items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
        ativo ? 'bg-pine-900 text-gold-300' : 'text-ink-soft hover:bg-white hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}
