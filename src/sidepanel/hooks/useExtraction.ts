import { useState, useCallback } from 'react'
import type { CaptureMode, ExtractionOptions, Message } from '../../types'
import { generateFrontMatter } from '../../lib/metadata'
import { htmlToMarkdown } from '../../lib/markdown'

interface ExtractionState {
  markdown: string
  title: string
  url: string
  loading: boolean
}

async function getActiveTab(): Promise<chrome.tabs.Tab | undefined> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  return tab
}

export function useExtraction(options: ExtractionOptions) {
  const [state, setState] = useState<ExtractionState>({
    markdown: '',
    title: '',
    url: '',
    loading: false,
  })

  const extract = useCallback(async (mode: CaptureMode) => {
    setState((prev) => ({ ...prev, loading: true }))
    const tab = await getActiveTab()
    if (!tab?.id) {
      setState((prev) => ({ ...prev, loading: false }))
      return
    }

    if (mode === 'pick') {
      await chrome.tabs.sendMessage(tab.id, { type: 'ACTIVATE_PICKER' } satisfies Message)
      setState((prev) => ({ ...prev, loading: false }))
      return
    }

    const messageType = mode === 'full-page' ? 'EXTRACT_FULL_PAGE' : 'EXTRACT_SMART'
    const response = await chrome.tabs.sendMessage(tab.id, { type: messageType } satisfies Message)

    if (response?.markdown) {
      setState({
        markdown: response.markdown,
        title: response.title,
        url: response.url,
        loading: false,
      })
    } else {
      setState((prev) => ({ ...prev, loading: false }))
    }
  }, [])

  const applyOptions = useCallback((rawMarkdown: string, title: string, url: string) => {
    let processed = rawMarkdown

    const hasFrontMatter = processed.startsWith('---\n')
    if (hasFrontMatter) {
      const endIdx = processed.indexOf('---\n', 4)
      if (endIdx !== -1) {
        processed = processed.slice(endIdx + 4).trimStart()
      }
    }

    if (!options.includeLinks) {
      processed = processed.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    }
    if (!options.includeImages) {
      processed = processed.replace(/!\[([^\]]*)\]\([^)]*\)/g, '')
    }

    if (options.includeFrontMatter && title && url) {
      processed = generateFrontMatter(url, title) + processed
    }

    return processed
  }, [options])

  const processedMarkdown = state.title
    ? applyOptions(state.markdown, state.title, state.url)
    : state.markdown

  const clear = useCallback(() => {
    setState({ markdown: '', title: '', url: '', loading: false })
  }, [])

  return {
    ...state,
    markdown: processedMarkdown,
    extract,
    clear,
    setResult: (markdown: string, title: string, url: string) => {
      setState({ markdown, title, url, loading: false })
    },
  }
}
