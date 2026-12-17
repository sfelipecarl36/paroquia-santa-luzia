import type { ReactNode } from 'react'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'

type AlertProps = {
  tone: 'success' | 'error' | 'info'
  children: ReactNode
  onClose?: () => void
  className?: string
}

const icones = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
}

/** Mensagem de feedback inline, anunciada a leitores de tela. */
export default function Alert({ tone, children, onClose, className = '' }: AlertProps) {
  const Icone = icones[tone]

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`alert alert-${tone} ${className}`}
    >
      <Icone size={18} aria-hidden="true" />
      <div className="min-w-0 flex-1">{children}</div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar mensagem"
          className="-m-1 rounded-md p-1 opacity-70 transition hover:opacity-100"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
