import { generateFrontMatter } from './metadata'
import type { ExtractionOptions } from '../types'

const CODE_SEGMENT = /(```[\s\S]*?```|`[^`\n]*`)/g

export function replaceOutsideCode(input: string, pattern: RegExp, replacement: string): string {
  const segments = input.split(CODE_SEGMENT)
  return segments.map((seg, i) => (i % 2 === 0 ? seg.replace(pattern, replacement) : seg)).join('')
}

export function applyOptions(rawMarkdown: string, title: string, url: string, options: ExtractionOptions): string {
  let processed = rawMarkdown

  if (processed.startsWith('---\n')) {
    const endIdx = processed.indexOf('---\n', 4)
    if (endIdx !== -1) {
      processed = processed.slice(endIdx + 4).trimStart()
    }
  }

  if (!options.includeLinks) {
    processed = replaceOutsideCode(processed, /\[([^\]]*)\]\([^)]*\)/g, '$1')
  }
  if (!options.includeImages) {
    processed = replaceOutsideCode(processed, /!\[([^\]]*)\]\([^)]*\)/g, '')
  }

  if (options.includeFrontMatter && title && url) {
    processed = generateFrontMatter(url, title) + processed
  }

  return processed
}
