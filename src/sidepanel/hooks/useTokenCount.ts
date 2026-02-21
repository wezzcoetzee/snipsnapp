import { useMemo } from 'react'
import { countTokens } from '../../lib/tokens'
import type { TokenInfo } from '../../types'

export function useTokenCount(text: string): TokenInfo {
  return useMemo(() => countTokens(text), [text])
}
