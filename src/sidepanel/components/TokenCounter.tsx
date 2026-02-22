import type { TokenInfo } from '../../types'

interface TokenCounterProps {
  tokenInfo: TokenInfo
}

const DOT_COLOR = {
  green: 'text-green-400',
  yellow: 'text-yellow-400',
  red: 'text-red-400',
} as const

export function TokenCounter({ tokenInfo }: TokenCounterProps) {
  const { count, color, fits } = tokenInfo
  if (count === 0) return null

  const fitsText = fits.length > 0 ? `Fits ${fits.join(', ')}` : 'Exceeds limits'

  return (
    <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
      <span className={DOT_COLOR[color]}>●</span>
      <span>{count.toLocaleString()} tokens</span>
      <span>·</span>
      <span>{fitsText}</span>
    </div>
  )
}
