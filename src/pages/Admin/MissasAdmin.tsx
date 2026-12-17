import { useEffect, useState } from 'react'
import { Check, Church, Clock3, Eye, EyeOff, MapPin, Pencil, Plus, Trash2 } from 'lucide-react'

import {
  listarHorariosMissas,
  salvarHorarioMissa,
  alterarStatusHorarioMissa,
  excluirHorarioMissa,
  type HorarioMissa,
  type HorarioMissaInput,
  type DiaSemana,
} from '../../services/missasService'

import AdminLayout from '../../components/layout/AdminLayout'
import Alert from '../../components/ui/Alert'
import { ConfirmDialog, Modal } from '../../components/ui/Dialog'
import { EmptyState, LoadingState } from '../../components/ui/States'

const diasSemana: DiaSemana[] = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
]

const formularioInicial: HorarioMissaInput = {
  dia_semana: 'Domingo',
  horario: '08:00',
  celebracao: 'Santa Missa',
  local: 'Igreja Matriz',
  observacoes: '',
  ativo: true,
  ordem: 0,
}

export default function MissasAdmin() {
  const [horarios, setHorarios] = useState<HorarioMissa[]>([])
  const [formulario, setFormulario] = useState<HorarioMissaInput>(formularioInicial)
  const [editandoId, setEditandoId] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [erroFormulario, setErroFormulario] = useState('')

  const [alterandoId, setAlterandoId] = useState<string | null>(null)
  const [paraExcluir, setParaExcluir] = useState<HorarioMissa | null>(null)
  const [excluindo, setExcluindo] = useState(false)

  async function carregarHorarios() {
    try {
      setCarregando(true)
      const dados = await listarHorariosMissas()
      setHorarios(dados)
    } catch (error) {
      console.error(error)
      setErro('Não foi possível carregar os horários das missas.')
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    void carregarHorarios()
  }, [])

  function abrirNovoHorario() {
    setFormulario(formularioInicial)
    setEditandoId(null)
    setMensagem('')
    setErro('')
    setErroFormulario('')
    setMostrarFormulario(true)
  }

  function abrirEdicao(horario: HorarioMissa) {
    setFormulario({
      dia_semana: horario.dia_semana,
      horario: horario.horario.slice(0, 5),
      celebracao: horario.celebracao,
      local: horario.local,
      observacoes: horario.observacoes || '',
      ativo: horario.ativo,
      ordem: horario.ordem,
    })

    setEditandoId(horario.id)
    setMensagem('')
    setErro('')
    setErroFormulario('')
    setMostrarFormulario(true)
  }

  function fecharFormulario() {
    if (salvando) return
    setMostrarFormulario(false)
    setEditandoId(null)
    setFormulario(formularioInicial)
  }

  function atualizarCampo(campo: keyof HorarioMissaInput, valor: string | boolean | number) {
    setFormulario((atual) => ({
      ...atual,
      [campo]: valor,
    }))
  }

  async function handleSalvar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErroFormulario('')
    setMensagem('')

    if (!formulario.celebracao.trim() || !formulario.local.trim()) {
      setErroFormulario('Preencha o nome da celebração e o local.')
      return
    }

    try {
      setSalvando(true)

      await salvarHorarioMissa(formulario, editandoId || undefined)

      await carregarHorarios()
      setMostrarFormulario(false)
      setEditandoId(null)
      setFormulario(formularioInicial)
      setMensagem(editandoId ? 'Horário atualizado com sucesso!' : 'Horário cadastrado com sucesso!')
    } catch (error) {
      console.error(error)
      setErroFormulario('Não foi possível salvar o horário. Tente novamente.')
    } finally {
      setSalvando(false)
    }
  }

  async function handleAlterarStatus(horario: HorarioMissa) {
    setAlterandoId(horario.id)

    try {
      await alterarStatusHorarioMissa(horario.id, !horario.ativo)
      await carregarHorarios()
      setMensagem(horario.ativo ? 'Horário desativado com sucesso.' : 'Horário ativado com sucesso.')
      setErro('')
    } catch (error) {
      console.error(error)
      setErro('Não foi possível alterar o status do horário.')
    } finally {
      setAlterandoId(null)
    }
  }

  async function confirmarExclusao() {
    if (!paraExcluir) return
    setExcluindo(true)

    try {
      await excluirHorarioMissa(paraExcluir.id)
      await carregarHorarios()
      setMensagem('Horário excluído com sucesso.')
      setErro('')
    } catch (error) {
      console.error(error)
      setErro('Não foi possível excluir o horário.')
    } finally {
      setExcluindo(false)
      setParaExcluir(null)
    }
  }

  const horariosAtivos = horarios.filter((horario) => horario.ativo).length

  return (
    <AdminLayout
      eyebrow="Administração / Conteúdo"
      title="Horários das missas"
      description="Gerencie os dias, horários e locais das celebrações exibidas no site."
      actions={
        <button type="button" onClick={abrirNovoHorario} className="btn btn-square">
          <Plus size={17} aria-hidden="true" />
          Novo horário
        </button>
      }
    >
      <div className="mb-6 space-y-3" aria-live="polite">
        {mensagem && <Alert tone="success" onClose={() => setMensagem('')}>{mensagem}</Alert>}
        {erro && <Alert tone="error" onClose={() => setErro('')}>{erro}</Alert>}
      </div>

      <section className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sand px-6 py-5">
          <div>
            <h2 className="heading heading-sm">Programação das celebrações</h2>
            <p className="mt-1 text-sm text-ink-mute">Agrupada por dia da semana.</p>
          </div>
          <span className="badge badge-success badge-dot">
            {horariosAtivos} {horariosAtivos === 1 ? 'horário ativo' : 'horários ativos'}
          </span>
        </div>

        {carregando && horarios.length === 0 ? (
          <LoadingState label="Carregando horários..." />
        ) : horarios.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={<Church size={22} aria-hidden="true" />}
              title="Nenhum horário cadastrado"
              description="Comece cadastrando os dias e horários das celebrações da paróquia."
              action={
                <button type="button" onClick={abrirNovoHorario} className="btn btn-sm">
                  <Plus size={15} aria-hidden="true" />
                  Cadastrar primeiro horário
                </button>
              }
            />
          </div>
        ) : (
          <div className="divide-y divide-sand">
            {diasSemana.map((dia) => {
              const horariosDoDia = horarios.filter((horario) => horario.dia_semana === dia)

              if (horariosDoDia.length === 0) return null

              return (
                <section key={dia} className="grid gap-4 px-6 py-6 md:grid-cols-[180px_1fr]">
                  <h3 className="font-display text-2xl font-semibold text-pine-800">{dia}</h3>

                  <ul className="space-y-3">
                    {horariosDoDia.map((horario) => (
                      <li
                        key={horario.id}
                        className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center ${
                          horario.ativo ? 'border-sand bg-white' : 'border-dashed border-stone bg-parchment/60'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`flex h-14 w-16 shrink-0 flex-col items-center justify-center rounded-lg ${
                              horario.ativo ? 'bg-pine-900 text-gold-300' : 'bg-sand text-ink-mute'
                            }`}
                          >
                            <Clock3 size={13} aria-hidden="true" className="opacity-70" />
                            <span className="numeral mt-0.5 text-lg leading-none">{horario.horario.slice(0, 5)}</span>
                          </span>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className={`font-semibold ${horario.ativo ? 'text-ink' : 'text-ink-mute'}`}>
                                {horario.celebracao}
                              </h4>
                              <span className={`badge ${horario.ativo ? 'badge-success' : 'badge-neutral'}`}>
                                {horario.ativo ? 'Ativo' : 'Inativo'}
                              </span>
                            </div>

                            <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-mute">
                              <MapPin size={14} aria-hidden="true" />
                              {horario.local}
                            </p>

                            {horario.observacoes && (
                              <p className="mt-2 text-sm text-ink-soft">{horario.observacoes}</p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 self-end sm:self-auto">
                          <button
                            type="button"
                            onClick={() => void handleAlterarStatus(horario)}
                            disabled={alterandoId === horario.id}
                            title={horario.ativo ? 'Desativar' : 'Ativar'}
                            aria-label={`${horario.ativo ? 'Desativar' : 'Ativar'} ${horario.celebracao} de ${dia} às ${horario.horario.slice(0, 5)}`}
                            className="icon-btn"
                          >
                            {alterandoId === horario.id ? (
                              <span className="spinner h-4 w-4" aria-hidden="true" />
                            ) : horario.ativo ? (
                              <EyeOff size={16} aria-hidden="true" />
                            ) : (
                              <Eye size={16} aria-hidden="true" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => abrirEdicao(horario)}
                            title="Editar"
                            aria-label={`Editar ${horario.celebracao} de ${dia} às ${horario.horario.slice(0, 5)}`}
                            className="icon-btn"
                          >
                            <Pencil size={16} aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setParaExcluir(horario)}
                            title="Excluir"
                            aria-label={`Excluir ${horario.celebracao} de ${dia} às ${horario.horario.slice(0, 5)}`}
                            className="icon-btn icon-btn--danger"
                          >
                            <Trash2 size={16} aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        )}
      </section>

      <Modal
        open={mostrarFormulario}
        onClose={fecharFormulario}
        title={editandoId ? 'Editar horário' : 'Novo horário'}
        description="Informe os dados da celebração."
        footer={
          <>
            <button type="button" onClick={fecharFormulario} className="btn btn-subtle btn-square" disabled={salvando}>
              Cancelar
            </button>
            <button type="submit" form="form-horario" disabled={salvando} className="btn btn-square">
              {salvando ? (
                <span className="spinner h-4 w-4 border-white/40 border-t-white" aria-hidden="true" />
              ) : (
                <Check size={17} aria-hidden="true" />
              )}
              {salvando ? 'Salvando...' : 'Salvar horário'}
            </button>
          </>
        }
      >
        <form id="form-horario" onSubmit={handleSalvar} className="space-y-5">
          {erroFormulario && <Alert tone="error">{erroFormulario}</Alert>}

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="field">
              <label htmlFor="missa-dia" className="label">Dia da semana</label>
              <select
                id="missa-dia"
                value={formulario.dia_semana}
                onChange={(event) => atualizarCampo('dia_semana', event.target.value)}
                className="input"
                required
                data-autofocus
              >
                {diasSemana.map((dia) => (
                  <option key={dia} value={dia}>
                    {dia}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="missa-horario" className="label">Horário</label>
              <input
                id="missa-horario"
                type="time"
                value={formulario.horario}
                onChange={(event) => atualizarCampo('horario', event.target.value)}
                className="input"
                required
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="field">
              <label htmlFor="missa-celebracao" className="label">Tipo de celebração</label>
              <input
                id="missa-celebracao"
                type="text"
                value={formulario.celebracao}
                onChange={(event) => atualizarCampo('celebracao', event.target.value)}
                placeholder="Ex.: Santa Missa"
                className="input"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="missa-local" className="label">Local</label>
              <input
                id="missa-local"
                type="text"
                value={formulario.local}
                onChange={(event) => atualizarCampo('local', event.target.value)}
                placeholder="Ex.: Igreja Matriz"
                className="input"
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="missa-obs" className="label">
              Observações <span className="label-hint">(opcional)</span>
            </label>
            <textarea
              id="missa-obs"
              value={formulario.observacoes || ''}
              onChange={(event) => atualizarCampo('observacoes', event.target.value)}
              rows={3}
              placeholder="Informações adicionais sobre a celebração..."
              className="input resize-none"
            />
          </div>

          <label className="check">
            <input
              type="checkbox"
              checked={Boolean(formulario.ativo)}
              onChange={(event) => atualizarCampo('ativo', event.target.checked)}
            />
            <span className="text-sm font-medium text-ink">Horário ativo e visível no site público</span>
          </label>
        </form>
      </Modal>

      <ConfirmDialog
        open={paraExcluir !== null}
        title="Excluir este horário?"
        description={
          paraExcluir
            ? `O horário de ${paraExcluir.celebracao} de ${paraExcluir.dia_semana} às ${paraExcluir.horario.slice(0, 5)} será removido permanentemente. Se quiser apenas ocultá-lo do site, use a opção “Desativar”.`
            : ''
        }
        confirmLabel="Excluir horário"
        loading={excluindo}
        onConfirm={() => void confirmarExclusao()}
        onCancel={() => setParaExcluir(null)}
      />
    </AdminLayout>
  )
}
