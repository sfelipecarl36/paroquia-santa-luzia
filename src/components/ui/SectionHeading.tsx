import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  action?: ReactNode
  size?: 'lg' | 'md'
  className?: string
  as?: 'h2' | 'h3'
}

/** Cabeçalho de seção reutilizável — eyebrow, título editorial e apoio. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  size = 'lg',
  className = '',
  as: Tag = 'h2',
}: SectionHeadingProps) {
  const centralizado = align === 'center'

  return (
    <div
      data-reveal="up"
      className={`${
        action
          ? 'flex flex-col gap-6 md:flex-row md:items-end md:justify-between'
          : ''
      } ${centralizado ? 'mx-auto max-w-3xl text-center' : ''} ${className}`}
    >
      <div className={centralizado ? '' : 'max-w-3xl'}>
        <span className={`eyebrow ${centralizado ? 'eyebrow--plain' : ''}`}>
          {eyebrow}
        </span>
        <Tag
          className={`mt-5 ${size === 'lg' ? 'display display-md' : 'heading heading-lg'}`}
        >
          {title}
        </Tag>
        {description && (
          <p className={`lead mt-5 ${centralizado ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
