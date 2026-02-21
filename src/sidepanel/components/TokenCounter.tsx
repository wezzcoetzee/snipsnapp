import type { TokenInfo } from '../../types'

interface TokenCounterProps {
  tokenInfo: TokenInfo
}

const colorMap = {
  green: 'text-green-400',
  yellow: 'text-yellow-400',
  red: 'text-red-400',
}

const dotMap = {
  green: '🟢',
  yellow: '🟡',
  red: '🔴',
}

export function TokenCounter({ tokenInfo }: TokenCounterProps) {
  const { count, color, fits } = tokenInfo
  const fitsText = fits.length > 0
    ? `Fits: ${fits.join(', ')}`
    : 'Exceeds all common model limits'

  return (
    <div className="space-y-1">
      <div className={`text-sm font-medium ${colorMap[color]}`}>
        {dotMap[color]} {count.toLocaleString()} tokens
      </div>
      <div className="text-xs text-gray-400">{fitsText}</div>
    </div>
  )
}
