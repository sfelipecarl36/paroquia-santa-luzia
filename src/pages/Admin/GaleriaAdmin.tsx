import { useEffect, useMemo, useRef, useState } from 'react'
import { ImagePlus, Images, RotateCw, Trash2, Upload, X } from 'lucide-react'

import {
  listarFotosGaleria,
  enviarFotoGaleria,
  excluirFotoGaleria,
  type FotoGaleria,
} from '../../services/galeriaService'

import AdminLayout from '../../components/layout/AdminLayout'
import Alert from '../../components/ui/Alert'
import { ConfirmDialog } from '../../components/ui/Dialog'
import { EmptyState } from '../../components/ui/States'
import { formatarDataCurta } from '../../lib/format'

export default function GaleriaAdmin() {
  const [fotos, setFotos] = useState<FotoGaleria[]>([])
  const [carregando, setCarregando] = useState(true)
  const [enviando, setEnviando] = useState(false)
  const [excluindo, setExcluindo] = useState<string | null>(null)
  const [paraExcluir, setParaExcluir] = useState<FotoGaleria | null>(null)
  const [legenda, setLegenda] = useState('')
  const [arquivo, setArquivo] = useState<File | null>(null)
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  const inputRef = useRef<HTMLInputElement>(null)

  async function carregarFotos() {
    try {
      setCarregando(true)
      setErro('')

      const dados = await listarFotosGaleria()
      setFotos(dados)
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Não foi possível carregar a galeria.')
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    void carregarFotos()
  }, [])

  // Prévia local do arquivo selecionado (URL liberada ao trocar de arquivo).
  const previa = useMemo(() => (arquivo ? URL.createObjectURL(arquivo) : ''), [arquivo])

  useEffect(() => {
    if (!previa) return
    return () => URL.revokeObjectURL(previa)
  }, [previa])

  function limparArquivo() {
    setArquivo(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  function selecionarArquivo(event: React.ChangeEvent<HTMLInputElement>) {
    const selecionado = event.target.files?.[0]

    if (!selecionado) return

    setMensagem('')
    setErro('')

    const tiposPermitidos = ['image/jpeg', 'image/png', 'image/webp']

    if (!tiposPermitidos.includes(selecionado.type)) {
      setErro('Selecione uma imagem JPG, PNG ou WEBP.')
      event.target.value = ''
      return
    }

    if (selecionado.size > 5 * 1024 * 1024) {
      setErro('A imagem deve ter no máximo 5 MB.')
      event.target.value = ''
      return
    }

    setArquivo(selecionado)
  }

  async function cadastrarFoto(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!arquivo) {
      setErro('Selecione uma fotografia antes de enviar.')
      return
    }

    try {
      setEnviando(true)
      setErro('')
      setMensagem('')

      await enviarFotoGaleria(arquivo, { legenda })

      limparArquivo()
      setLegenda('')

      setMensagem('Fotografia adicionada à galeria com sucesso!')

      await carregarFotos()
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Não foi possível enviar a fotografia.')
    } finally {
      setEnviando(false)
    }
  }

  async function confirmarExclusao() {
    if (!paraExcluir) return
    const foto = paraExcluir

    try {
      setExcluindo(foto.id)
      setErro('')
      setMensagem('')

      await excluirFotoGaleria(foto.id)

      setFotos((atuais) => atuais.filter((item) => item.id !== foto.id))
      setMensagem('Fotografia excluída com sucesso!')
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Não foi possível excluir a fotografia.')
    } finally {
      setExcluindo(null)
      setParaExcluir(null)
    }
  }

  return (
    <AdminLayout
      eyebrow="Conteúdo do site"
      title="Galeria de fotos"
      description="Gerencie as fotografias da comunidade paroquial."
      actions={
        <button
          type="button"
          onClick={() => void carregarFotos()}
          disabled={carregando}
          className="btn btn-subtle btn-square"
        >
          <RotateCw size={16} aria-hidden="true" className={carregando ? 'animate-spin' : ''} />
          Atualizar
        </button>
      }
    >
      <div className="mb-6 space-y-3" aria-live="polite">
        {mensagem && <Alert tone="success" onClose={() => setMensagem('')}>{mensagem}</Alert>}
        {erro && <Alert tone="error" onClose={() => setErro('')}>{erro}</Alert>}
      </div>

      <section className="card mb-10 p-6 sm:p-7" aria-labelledby="titulo-envio">
        <h2 id="titulo-envio" className="heading heading-sm">Adicionar fotografia</h2>
        <p className="mt-1 text-sm text-ink-mute">
          Envie uma imagem para ela aparecer na galeria pública do site.
        </p>

        <form onSubmit={cadastrarFoto} className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1.1fr)_1fr] md:items-start">
          <div>
            <input
              ref={inputRef}
              id="foto-arquivo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={selecionarArquivo}
              className="sr-only"
            />

            <label
              htmlFor="foto-arquivo"
              className="relative flex aspect-[16/10] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-stone bg-parchment px-4 text-center transition-colors hover:border-pine-700 [:focus-visible+&]:outline-2 [:focus-visible+&]:outline-offset-2 [:focus-visible+&]:outline-gold-600"
            >
              {previa ? (
                <img src={previa} alt="Prévia da fotografia selecionada" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <>
                  <ImagePlus size={30} aria-hidden="true" className="mb-3 text-gold-600" />
                  <span className="text-sm font-semibold text-ink">Clique para selecionar uma fotografia</span>
                  <span className="mt-1 text-xs text-ink-mute">JPG, PNG ou WEBP — máximo de 5 MB</span>
                </>
              )}
            </label>

            {arquivo && (
              <div className="mt-3 flex items-center justify-between gap-3 text-sm">
                <span className="min-w-0 truncate text-ink-soft">
                  {arquivo.name} · {(arquivo.size / (1024 * 1024)).toFixed(2)} MB
                </span>
                <button type="button" onClick={limparArquivo} className="btn btn-danger-soft btn-sm shrink-0">
                  <X size={14} aria-hidden="true" />
                  Remover
                </button>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="field">
              <label htmlFor="legenda" className="label">
                Legenda <span className="label-hint">(opcional)</span>
              </label>
              <input
                id="legenda"
                type="text"
                value={legenda}
                onChange={(event) => setLegenda(event.target.value)}
                maxLength={180}
                placeholder="Ex.: Celebração de Santa Luzia"
                className="input"
              />
              <p className="help">A legenda também é usada como descrição da imagem para leitores de tela.</p>
            </div>

            <button type="submit" disabled={!arquivo || enviando} className="btn">
              {enviando ? (
                <span className="spinner h-4 w-4 border-white/40 border-t-white" aria-hidden="true" />
              ) : (
                <Upload size={16} aria-hidden="true" />
              )}
              {enviando ? 'Enviando fotografia...' : 'Adicionar à galeria'}
            </button>
          </div>
        </form>
      </section>

      <section aria-labelledby="titulo-fotos">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <h2 id="titulo-fotos" className="heading heading-sm">Fotografias cadastradas</h2>
            <p className="mt-1 text-sm text-ink-mute">
              {fotos.length} {fotos.length === 1 ? 'fotografia cadastrada' : 'fotografias cadastradas'}
            </p>
          </div>
        </div>

        {carregando && fotos.length === 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4" aria-busy="true">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton aspect-[4/3] rounded-xl" />
            ))}
          </div>
        ) : fotos.length === 0 ? (
          <EmptyState
            icon={<Images size={22} aria-hidden="true" />}
            title="Sua galeria está vazia"
            description="As fotografias que você enviar aparecerão aqui."
          />
        ) : (
          <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {fotos.map((foto) => (
              <li key={foto.id} className="group card overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden bg-parchment">
                  <img
                    src={foto.imagem_url}
                    alt={foto.legenda || 'Fotografia da galeria paroquial'}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className={`truncate text-sm font-medium ${foto.legenda ? 'text-ink' : 'italic text-ink-mute'}`}>
                      {foto.legenda || 'Sem legenda'}
                    </p>
                    <p className="mt-1 text-xs text-ink-mute">{formatarDataCurta(foto.created_at)}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setParaExcluir(foto)}
                    disabled={excluindo === foto.id}
                    title="Excluir fotografia"
                    aria-label={`Excluir fotografia${foto.legenda ? ` “${foto.legenda}”` : ''}`}
                    className="icon-btn icon-btn--danger shrink-0"
                  >
                    {excluindo === foto.id ? (
                      <span className="spinner h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Trash2 size={16} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ConfirmDialog
        open={paraExcluir !== null}
        title="Excluir esta fotografia?"
        description="A imagem será removida do armazenamento e da galeria pública. Esta ação não pode ser desfeita."
        confirmLabel="Excluir fotografia"
        loading={excluindo !== null}
        onConfirm={() => void confirmarExclusao()}
        onCancel={() => setParaExcluir(null)}
      />
    </AdminLayout>
  )
}
