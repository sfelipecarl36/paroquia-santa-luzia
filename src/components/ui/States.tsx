import type { ReactNode } from 'react'
import { AlertTriangle, RotateCw } from 'lucide-react'

type BaseProps = {
  className?: string
}

/** Indicador de carregamento acessível. */
export function LoadingState({
  label = 'Carregando...',
  className = '',
}: BaseProps & { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-4 py-16 text-sm text-ink-mute ${className}`}
    >
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

/** Estado vazio com ícone, título e ação opcional. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className = '',
}: BaseProps & {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-stone bg-white/70 px-6 py-16 text-center ${className}`}
    >
      {icon && (
        <div className="icon-tile icon-tile--gold mb-5 h-14 w-14 rounded-full">
          {icon}
        </div>
      )}
      <h3 className="heading heading-md">{title}</h3>
      {description && (
        <p className="mt-3 max-w-md text-sm leading-7 text-ink-mute">
          {description}
        </p>
      )}
      {action && <div className="mt-7">{action}</div>}
    </div>
  )
}

/** Estado de erro com ação de nova tentativa. */
export function ErrorState({
  message,
  onRetry,
  className = '',
}: BaseProps & {
  message: string
  onRetry?: () => void
}) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-center justify-center rounded-xl border border-[#f2d0d3] bg-[#fdf6f6] px-6 py-14 text-center ${className}`}
    >
      <AlertTriangle size={26} className="mb-4 text-[#a3121f]" aria-hidden="true" />
      <p className="max-w-md text-sm leading-7 text-[#8b1420]">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn btn-subtle btn-sm mt-6">
          <RotateCw size={15} aria-hidden="true" />
          Tentar novamente
        </button>
      )}
    </div>
  )
}

/** Carregamento de tela inteira (rotas do painel). */
export function TelaCarregando({ label }: { label?: string }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#f6f4ee]">
      <LoadingState label={label} />
    </div>
  )
}
