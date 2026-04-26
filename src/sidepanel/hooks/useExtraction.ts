import { useCallback, useMemo, useState } from 'react'
import type { CaptureMode, ExtractionOptions, Message } from '../../types'
import { applyOptions } from '../../lib/postprocess'

interface ExtractionState {
  markdown: string
  title: string
  url: string
  loading: boolean
  error: string | null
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
    error: null,
  })

  const extract = useCallback(async (mode: CaptureMode) => {
    setState((prev) => ({ ...prev, loading: true, error: null }))
    const tab = await getActiveTab()
    if (!tab?.id) {
      setState((prev) => ({ ...prev, loading: false, error: "Couldn't access the active tab." }))
      return
    }

    try {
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
          error: null,
        })
      } else {
        setState((prev) => ({ ...prev, loading: false }))
      }
    } catch {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "This page can't be captured (restricted URL or extension not loaded yet).",
      }))
    }
  }, [])

  const processedMarkdown = useMemo(
    () => (state.title ? applyOptions(state.markdown, state.title, state.url, options) : state.markdown),
    [state.markdown, state.title, state.url, options],
  )

  const clear = useCallback(() => {
    setState({ markdown: '', title: '', url: '', loading: false, error: null })
  }, [])

  const setResult = useCallback((markdown: string, title: string, url: string) => {
    setState({ markdown, title, url, loading: false, error: null })
  }, [])

  return {
    ...state,
    markdown: processedMarkdown,
    extract,
    clear,
    setResult,
  }
}
