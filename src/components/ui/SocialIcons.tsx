import { redesSociais } from '../../config/redes'

type IconProps = {
  path: string
  size?: number
  className?: string
}

/** Ícone de marca (simple-icons) puramente decorativo. */
export function BrandIcon({ path, size = 18, className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
    >
      <path d={path} />
    </svg>
  )
}

type SocialLinksProps = {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md'
  className?: string
  tabIndex?: number
}

/**
 * Conjunto de links das redes sociais oficiais. No hover, usa a cor do tema do header
 * (variável --tema-header, definida no Header) e, fora dele, o verde da paróquia.
 */
export function SocialLinks({
  variant = 'light',
  size = 'md',
  className = '',
  tabIndex,
}: SocialLinksProps) {
  const dimensao = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'
  const estilo =
    variant === 'light'
      ? 'border-white/20 text-white/90 hover:border-gold-400 hover:bg-gold-400 hover:text-[var(--tema-header,var(--color-pine-900))]'
      : 'border-pine-800/15 text-pine-800 hover:border-[var(--tema-header,var(--color-pine-800))] hover:bg-[var(--tema-header,var(--color-pine-800))] hover:text-gold-300'

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {redesSociais.map((rede) => (
        <li key={rede.nome}>
          <a
            href={rede.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={tabIndex}
            aria-label={`${rede.nome} da paróquia (abre em nova aba)`}
            title={rede.nome}
            className={`flex items-center justify-center rounded-full border transition duration-300 hover:-translate-y-0.5 ${dimensao} ${estilo}`}
          >
            <BrandIcon path={rede.path} size={size === 'sm' ? 15 : 17} />
          </a>
        </li>
      ))}
    </ul>
  )
}
