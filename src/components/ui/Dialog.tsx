import { useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AlertTriangle, X } from 'lucide-react'
import { useScrollLock } from '../../hooks/useScrollLock'
import { useFocusTrap } from '../../hooks/useFocusTrap'

type ModalProps = {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

/** Modal acessível (role="dialog") com overlay, Esc e foco preso. */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
}: ModalProps) {
  const ref = useRef<HTMLDivElement>(null)
  const tituloId = useId()
  const descricaoId = useId()

  useScrollLock(open)
  useFocusTrap(open, ref, onClose)

  if (!open) return null

  const largura =
    size === 'sm' ? 'max-w-md' : size === 'lg' ? 'max-w-3xl' : 'max-w-2xl'

  return createPortal(
    <div className="fixed inset-0 z-[200] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div
        className="absolute inset-0 bg-pine-950/45 backdrop-blur-[3px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        aria-describedby={description ? descricaoId : undefined}
        tabIndex={-1}
        className={`relative flex max-h-[92dvh] w-full ${largura} flex-col overflow-hidden rounded-t-2xl bg-white shadow-deep outline-none animate-scale-in sm:rounded-2xl`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-sand px-6 py-5">
          <div>
            <h2 id={tituloId} className="heading heading-md">
              {title}
            </h2>
            {description && (
              <p id={descricaoId} className="mt-1 text-sm text-ink-mute">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-btn border-transparent"
            aria-label="Fechar"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="scroll-thin overflow-y-auto px-6 py-6">{children}</div>

        {footer && (
          <footer className="flex flex-col-reverse gap-3 border-t border-sand bg-parchment px-6 py-4 sm:flex-row sm:justify-end">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  )
}

type ConfirmDialogProps = {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  tone?: 'danger' | 'default'
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/** Diálogo de confirmação para ações destrutivas. */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  tone = 'danger',
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const ref = useRef<HTMLDivElement>(null)
  const tituloId = useId()
  const descricaoId = useId()

  useScrollLock(open)
  useFocusTrap(open, ref, () => {
    if (!loading) onCancel()
  })

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[210] flex items-center justify-center p-5">
      <div
        className="absolute inset-0 bg-pine-950/45 backdrop-blur-[3px] animate-fade-in"
        onClick={() => !loading && onCancel()}
        aria-hidden="true"
      />

      <div
        ref={ref}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        aria-describedby={descricaoId}
        tabIndex={-1}
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-deep outline-none animate-scale-in sm:p-7"
      >
        <div
          className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full ${
            tone === 'danger' ? 'bg-[#fdf1f2] text-[#a3121f]' : 'bg-gold-100 text-gold-700'
          }`}
        >
          <AlertTriangle size={22} aria-hidden="true" />
        </div>

        <h2 id={tituloId} className="heading heading-md">
          {title}
        </h2>
        <p id={descricaoId} className="mt-2 text-sm leading-6 text-ink-soft">
          {description}
        </p>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            className="btn btn-subtle btn-square"
            onClick={onCancel}
            disabled={loading}
            data-autofocus
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={`btn btn-square ${tone === 'danger' ? 'btn-danger' : ''}`}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading && <span className="spinner h-4 w-4 border-white/40 border-t-white" aria-hidden="true" />}
            {loading ? 'Processando...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
