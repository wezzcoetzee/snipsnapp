import { encode } from 'gpt-tokenizer'
import type { TokenInfo } from '../types'

const MODEL_LIMITS = [
  { name: 'Gemini 2.0 Flash', limit: 1_048_576 },
  { name: 'GPT-4.1', limit: 1_047_576 },
  { name: 'Claude Opus 4', limit: 200_000 },
  { name: 'Claude Sonnet 4', limit: 200_000 },
  { name: 'GPT-4o', limit: 128_000 },
  { name: 'Claude Haiku 3.5', limit: 200_000 },
  { name: 'Gemini 2.5 Pro', limit: 1_048_576 },
  { name: 'Llama 4 Maverick', limit: 1_048_576 },
  { name: 'DeepSeek V3', limit: 128_000 },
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
