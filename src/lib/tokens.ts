import { encode } from 'gpt-tokenizer'
import type { TokenInfo } from '../types'

const MODEL_LIMITS = [
  { name: 'GPT-3.5', limit: 4_000 },
  { name: 'GPT-4', limit: 8_000 },
  { name: 'Claude 3 Haiku', limit: 48_000 },
  { name: 'GPT-4o', limit: 128_000 },
  { name: 'Claude 3 Opus', limit: 200_000 },
]

function getColor(count: number): TokenInfo['color'] {
  if (count <= 4_000) return 'green'
  if (count <= 16_000) return 'yellow'
  return 'red'
}

function getFits(count: number): string[] {
  return MODEL_LIMITS
    .filter((m) => count <= m.limit)
    .map((m) => m.name)
}

export function countTokens(text: string): TokenInfo {
  const count = text.length === 0 ? 0 : encode(text).length
  return {
    count,
    color: getColor(count),
    fits: getFits(count),
  }
}
