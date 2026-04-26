import { htmlToMarkdown } from '../lib/markdown'
import { extractReadableContent } from '../lib/readability'
import { generateFrontMatter } from '../lib/metadata'
import type { ExtractionOptions } from '../types'

function applyMetadata(markdown: string, options: ExtractionOptions, title?: string): string {
  if (!options.includeFrontMatter) return markdown
  return generateFrontMatter(window.location.href, title ?? document.title) + markdown
}

export function extractFullPage(options: ExtractionOptions): string {
  const markdown = htmlToMarkdown(document.body.outerHTML, options.includeLinks, options.includeImages)
  return applyMetadata(markdown, options)
}

export function extractSmart(options: ExtractionOptions): string {
  const result = extractReadableContent(document)
  const html = result?.content ?? document.body.outerHTML
  const markdown = htmlToMarkdown(html, options.includeLinks, options.includeImages)
  return applyMetadata(markdown, options, result?.title)
}

export function extractElement(html: string, options: ExtractionOptions): string {
  const markdown = htmlToMarkdown(html, options.includeLinks, options.includeImages)
  return applyMetadata(markdown, options)
}
