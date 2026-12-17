import { useEffect, useState, type ReactNode } from 'react'
import { ExternalLink, Heart, QrCode, Save } from 'lucide-react'

import {
  buscarConfiguracaoDoacoes,
  salvarConfiguracaoDoacoes,
  type ConfiguracaoDoacoesInput,
} from '../../services/doacoesService'

import AdminLayout from '../../components/layout/AdminLayout'
import Alert from '../../components/ui/Alert'
import { LoadingState } from '../../components/ui/States'

const configuracaoInicial: ConfiguracaoDoacoesInput = {
  titulo: 'Dízimo e Doações',
  texto_apresentacao:
    'Sua contribuição ajuda a manter nossa comunidade e fortalecer a missão evangelizadora da paróquia.',
  texto_dizimo:
    'O dízimo é uma expressão de fé, gratidão e compromisso com a comunidade. Cada contribuição ajuda a manter as atividades pastorais, evangelizadoras e sociais da nossa paróquia.',
  chave_pix: '',
  tipo_chave_pix: null,
  beneficiario_pix: '',
  banco_pix: '',
  pix_ativo: false,
  outras_informacoes: '',
}

export default function DoacoesAdmin() {
  const [dados, setDados] = useState<ConfiguracaoDoacoesInput>(configuracaoInicial)

  const [id, setId] = useState<string | undefined>()
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarConfiguracoes() {
      try {
        setCarregando(true)

        const configuracao = await buscarConfiguracaoDoacoes()

        if (configuracao) {
          setId(configuracao.id)

          setDados({
            titulo: configuracao.titulo,
            texto_apresentacao: configuracao.texto_apresentacao,
            texto_dizimo: configuracao.texto_dizimo,
            chave_pix: configuracao.chave_pix || '',
            tipo_chave_pix: configuracao.tipo_chave_pix,
            beneficiario_pix: configuracao.beneficiario_pix || '',
            banco_pix: configuracao.banco_pix || '',
            pix_ativo: configuracao.pix_ativo,
            outras_informacoes: configuracao.outras_informacoes || '',
          })
        }
      } catch (error) {
        console.error(error)
        setErro('Não foi possível carregar as configurações.')
      } finally {
        setCarregando(false)
      }
    }

    void carregarConfiguracoes()
  }, [])

  function atualizarCampo(campo: keyof ConfiguracaoDoacoesInput, valor: string | boolean | null) {
    setDados((anterior) => ({
      ...anterior,
      [campo]: valor,
    }))

    setMensagem('')
    setErro('')
  }

  async function handleSalvar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setMensagem('')
    setErro('')

    if (dados.pix_ativo && !dados.chave_pix?.trim()) {
      setErro('Cadastre uma chave PIX antes de ativar sua exibição.')
      return
    }

    if (dados.pix_ativo && !dados.beneficiario_pix?.trim()) {
      setErro('Informe o nome do beneficiário antes de ativar o PIX.')
      return
    }

    try {
      setSalvando(true)

      const resultado = await salvarConfiguracaoDoacoes(dados, id)

      setId(resultado.id)
      setMensagem('Configurações salvas com sucesso!')
    } catch (error) {
      console.error(error)
      setErro('Ocorreu um erro ao salvar. Tente novamente.')
    } finally {
      setSalvando(false)
    }
  }

  const semChave = !dados.chave_pix?.trim()

  const cabecalho = {
    eyebrow: 'Contribuições',
    title: 'Dízimo e doações',
    description: 'Gerencie os textos e os dados de contribuição exibidos na página pública.',
  }

  if (carregando) {
    return (
      <AdminLayout {...cabecalho}>
        <LoadingState label="Carregando configurações..." />
      </AdminLayout>
    )
  }

  return (
    <AdminLayout
      {...cabecalho}
      actions={
        <a href="/doacoes" target="_blank" rel="noopener noreferrer" className="btn btn-subtle btn-square">
          <ExternalLink size={16} aria-hidden="true" />
          Ver página
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      }
    >
      <form onSubmit={handleSalvar} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
        <div className="min-w-0 space-y-6">
          <Secao
            icone={<Heart size={20} aria-hidden="true" />}
            titulo="Apresentação"
            descricao="Informações exibidas na página pública."
          >
            <div className="field">
              <label htmlFor="doa-titulo" className="label">Título da seção</label>
              <input
                id="doa-titulo"
                className="input"
                value={dados.titulo}
                onChange={(e) => atualizarCampo('titulo', e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="doa-apresentacao" className="label">Texto de apresentação</label>
              <textarea
                id="doa-apresentacao"
                className="input"
                rows={4}
                value={dados.texto_apresentacao}
                onChange={(e) => atualizarCampo('texto_apresentacao', e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="doa-dizimo" className="label">Texto sobre a importância do dízimo</label>
              <textarea
                id="doa-dizimo"
                className="input"
                rows={5}
                value={dados.texto_dizimo}
                onChange={(e) => atualizarCampo('texto_dizimo', e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="doa-outras" className="label">
                Outras informações <span className="label-hint">(opcional)</span>
              </label>
              <textarea
                id="doa-outras"
                className="input"
                rows={3}
                value={dados.outras_informacoes || ''}
                onChange={(e) => atualizarCampo('outras_informacoes', e.target.value)}
                placeholder="Informações adicionais sobre contribuições..."
              />
            </div>
          </Secao>

          <Secao
            icone={<QrCode size={20} aria-hidden="true" />}
            titulo="Dados para contribuição via PIX"
            descricao="Você poderá preencher esses dados quando receber a chave."
            gold
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="doa-tipo" className="label">Tipo de chave PIX</label>
                <select
                  id="doa-tipo"
                  className="input"
                  value={dados.tipo_chave_pix || ''}
                  onChange={(e) =>
                    atualizarCampo(
                      'tipo_chave_pix',
                      e.target.value ? (e.target.value as ConfiguracaoDoacoesInput['tipo_chave_pix']) : null
                    )
                  }
                >
                  <option value="">Selecione o tipo de chave</option>
                  <option value="CPF">CPF</option>
                  <option value="CNPJ">CNPJ</option>
                  <option value="E-mail">E-mail</option>
                  <option value="Telefone">Telefone</option>
                  <option value="Aleatória">Chave aleatória</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="doa-chave" className="label">Chave PIX</label>
                <input
                  id="doa-chave"
                  className="input"
                  value={dados.chave_pix || ''}
                  onChange={(e) => atualizarCampo('chave_pix', e.target.value)}
                  placeholder="A chave PIX será cadastrada posteriormente"
                  autoComplete="off"
                />
              </div>

              <div className="field">
                <label htmlFor="doa-beneficiario" className="label">Nome do beneficiário</label>
                <input
                  id="doa-beneficiario"
                  className="input"
                  value={dados.beneficiario_pix || ''}
                  onChange={(e) => atualizarCampo('beneficiario_pix', e.target.value)}
                  placeholder="Nome do titular da conta"
                />
              </div>

              <div className="field">
                <label htmlFor="doa-banco" className="label">
                  Banco ou instituição financeira <span className="label-hint">(opcional)</span>
                </label>
                <input
                  id="doa-banco"
                  className="input"
                  value={dados.banco_pix || ''}
                  onChange={(e) => atualizarCampo('banco_pix', e.target.value)}
                  placeholder="Opcional"
                />
              </div>
            </div>
          </Secao>
        </div>

        <aside className="space-y-4 xl:sticky xl:top-8">
          <div className="card p-6">
            <p className="eyebrow eyebrow--plain">Exibição no site</p>

            <label className={`check mt-4 ${semChave ? 'cursor-not-allowed opacity-70' : ''}`}>
              <input
                type="checkbox"
                checked={dados.pix_ativo}
                disabled={semChave}
                onChange={(e) => atualizarCampo('pix_ativo', e.target.checked)}
                aria-describedby="pix-ajuda"
              />
              <span>
                <span className="block text-sm font-semibold text-ink">Exibir contribuição via PIX no site</span>
                <span id="pix-ajuda" className="mt-1 block text-xs leading-5 text-ink-mute">
                  Quando ativado, os dados cadastrados serão exibidos na página pública.
                </span>
              </span>
            </label>

            {semChave && (
              <p className="mt-3 text-xs text-gold-800">Cadastre uma chave PIX para habilitar esta opção.</p>
            )}

            <div className="mt-5 flex items-center justify-between rounded-[var(--radius-md)] bg-parchment px-4 py-3 text-sm text-ink-soft">
              Situação
              <span className={`badge badge-dot ${dados.pix_ativo && !semChave ? 'badge-success' : 'badge-neutral'}`}>
                {dados.pix_ativo && !semChave ? 'PIX visível' : 'PIX oculto'}
              </span>
            </div>

            <div className="mt-5 space-y-3" aria-live="polite">
              {mensagem && <Alert tone="success">{mensagem}</Alert>}
              {erro && <Alert tone="error">{erro}</Alert>}
            </div>

            <button type="submit" disabled={salvando} className="btn btn-block mt-5">
              {salvando ? (
                <span className="spinner h-4 w-4 border-white/40 border-t-white" aria-hidden="true" />
              ) : (
                <Save size={16} aria-hidden="true" />
              )}
              {salvando ? 'Salvando...' : 'Salvar configurações'}
            </button>
          </div>
        </aside>
      </form>
    </AdminLayout>
  )
}

function Secao({
  icone,
  titulo,
  descricao,
  gold = false,
  children,
}: {
  icone: ReactNode
  titulo: string
  descricao: string
  gold?: boolean
  children: ReactNode
}) {
  return (
    <section className="card p-6 sm:p-7">
      <div className="mb-6 flex items-center gap-4">
        <span className={`icon-tile h-11 w-11 shrink-0 rounded-lg ${gold ? 'icon-tile--gold' : ''}`}>{icone}</span>
        <div>
          <h2 className="heading heading-sm">{titulo}</h2>
          <p className="mt-0.5 text-sm text-ink-mute">{descricao}</p>
        </div>
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  )
}
