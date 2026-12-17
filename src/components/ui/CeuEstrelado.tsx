// Estrelas de quatro pontas: posição (%), tamanho (px), atraso e duração da cintilação (s).
const estrelasPadrao = [
  { x: 6, y: 14, t: 10, d: 0, s: 4.2 },
  { x: 14, y: 72, t: 7, d: 1.4, s: 5.1 },
  { x: 22, y: 34, t: 6, d: 2.6, s: 3.8 },
  { x: 33, y: 86, t: 9, d: 0.8, s: 4.6 },
  { x: 41, y: 9, t: 7, d: 3.1, s: 5.4 },
  { x: 48, y: 58, t: 5, d: 1.9, s: 4 },
  { x: 57, y: 22, t: 11, d: 0.4, s: 4.8 },
  { x: 64, y: 78, t: 6, d: 2.2, s: 3.6 },
  { x: 72, y: 6, t: 8, d: 1.1, s: 5.2 },
  { x: 81, y: 46, t: 6, d: 3.4, s: 4.4 },
  { x: 89, y: 18, t: 9, d: 0.6, s: 5 },
  { x: 94, y: 66, t: 7, d: 2.8, s: 4.1 },
]

/**
 * Estrelas cintilantes, puramente decorativas, para fundos escuros.
 * A animação é desligada pelo CSS global quando o usuário prefere menos movimento.
 */
export function CeuEstrelado({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {estrelasPadrao.map((e, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute text-gold-200 [animation:twinkle_var(--dur)_ease-in-out_infinite]"
          style={
            {
              left: `${e.x}%`,
              top: `${e.y}%`,
              width: e.t,
              height: e.t,
              animationDelay: `${e.d}s`,
              '--dur': `${e.s}s`,
            } as React.CSSProperties
          }
        >
          <path
            d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  )
}

/** Raios de luz que descem do alto, centralizados no elemento pai. */
export function RaiosDeLuz({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute left-1/2 top-[-18%] h-[120%] w-[150%] -translate-x-1/2 [animation:rays-breathe_7s_ease-in-out_infinite] [will-change:opacity] ${className}`}
      aria-hidden="true"
      style={{
        background:
          'repeating-conic-gradient(from 160deg at 50% 0%, rgb(255 238 205 / 0.13) 0deg 2.5deg, transparent 2.5deg 9deg)',
        maskImage: 'radial-gradient(60% 75% at 50% 0%, #000 0%, transparent 75%)',
        WebkitMaskImage: 'radial-gradient(60% 75% at 50% 0%, #000 0%, transparent 75%)',
      }}
    />
  )
}

/** Auréola luminosa, posicionada pelo className (ex.: atrás da cabeça de um retrato). */
export function Aureola({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full [animation:rays-breathe_7s_ease-in-out_infinite] ${className}`}
      aria-hidden="true"
      style={{
        background:
          'radial-gradient(circle, rgb(255 246 225 / 0.55) 0%, rgb(255 225 165 / 0.25) 35%, transparent 68%)',
        boxShadow: 'inset 0 0 0 1px rgb(232 216 168 / 0.45), 0 0 0 10px rgb(232 216 168 / 0.06)',
      }}
    />
  )
}
