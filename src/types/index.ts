export type Message =
  | { type: 'EXTRACT_FULL_PAGE' }
  | { type: 'EXTRACT_SMART' }
  | { type: 'ACTIVATE_PICKER' }
  | { type: 'CANCEL_PICKER' }
  | { type: 'ELEMENT_SELECTED'; html: string }
  | { type: 'EXTRACTION_RESULT'; markdown: string; title: string; url: string }
  | { type: 'EXTRACT_SELECTION'; html: string }

export interface ExtractionOptions {
  includeFrontMatter: boolean
  includeLinks: boolean
  includeImages: boolean
}

export type CaptureMode = 'full-page' | 'smart' | 'pick'

export interface TokenInfo {
  count: number
  color: 'green' | 'yellow' | 'red'
  fits: string[]
}
