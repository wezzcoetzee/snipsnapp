import type { Message, ExtractionOptions } from '../types'
import { extractFullPage, extractSmart, extractElement } from './extractor'
import { activatePicker, cancelPicker } from './picker'

const defaultOptions: ExtractionOptions = {
  includeFrontMatter: true,
  includeLinks: true,
  includeImages: true,
}

chrome.runtime.onMessage.addListener((message: Message, _sender, sendResponse) => {
  switch (message.type) {
    case 'EXTRACT_FULL_PAGE': {
      const markdown = extractFullPage(defaultOptions)
      sendResponse({
        type: 'EXTRACTION_RESULT',
        markdown,
        title: document.title,
        url: window.location.href,
      })
      break
    }
    case 'EXTRACT_SMART': {
      const markdown = extractSmart(defaultOptions)
      sendResponse({
        type: 'EXTRACTION_RESULT',
        markdown,
        title: document.title,
        url: window.location.href,
      })
      break
    }
    case 'ACTIVATE_PICKER':
      activatePicker()
      sendResponse({ ok: true })
      break
    case 'CANCEL_PICKER':
      cancelPicker()
      sendResponse({ ok: true })
      break
    case 'EXTRACT_SELECTION': {
      const markdown = extractElement(message.html, defaultOptions)
      sendResponse({
        type: 'EXTRACTION_RESULT',
        markdown,
        title: document.title,
        url: window.location.href,
      })
      break
    }
  }
  return true
})
