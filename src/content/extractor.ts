import { htmlToMarkdown } from '../lib/markdown'
import { extractReadableContent } from '../lib/readability'
import { generateFrontMatter } from '../lib/metadata'
import type { ExtractionOptions } from '../types'

export function extractFullPage(options: ExtractionOptions): string {
  const html = document.body.outerHTML
  const markdown = htmlToMarkdown(html, options.includeLinks, options.includeImages)
  const title = document.title
  const url = window.location.href

  return options.includeFrontMatter
    ? generateFrontMatter(url, title) + markdown
    : markdown
}

export function extractSmart(options: ExtractionOptions): string {
  const result = extractReadableContent(document)
  const title = result?.title ?? document.title
  const url = window.location.href
  const html = result?.content ?? document.body.outerHTML
  const markdown = htmlToMarkdown(html, options.includeLinks, options.includeImages)

  return options.includeFrontMatter
    ? generateFrontMatter(url, title) + markdown
    : markdown
}

export function extractElement(html: string, options: ExtractionOptions): string {
  const markdown = htmlToMarkdown(html, options.includeLinks, options.includeImages)
  const title = document.title
  const url = window.location.href

  return options.includeFrontMatter
    ? generateFrontMatter(url, title) + markdown
    : markdown
}
