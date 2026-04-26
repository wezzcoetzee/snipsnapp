import { useState, useEffect } from 'react'
import { ModeSelector } from './components/ModeSelector'
import { TokenCounter } from './components/TokenCounter'
import { ToggleBar } from './components/ToggleBar'
import { MarkdownPreview } from './components/MarkdownPreview'
import { ActionBar } from './components/ActionBar'
import { useExtraction } from './hooks/useExtraction'
import { useTokenCount } from './hooks/useTokenCount'
import type { ExtractionOptions } from '../types'

export default function App() {
  const [options, setOptions] = useState<ExtractionOptions>({
    includeFrontMatter: true,
    includeLinks: true,
    includeImages: true,
  })

  const { markdown, loading, error, extract, clear, setResult } = useExtraction(options)
  const tokenInfo = useTokenCount(markdown)

  useEffect(() => {
    const listener = (message: { type: string; markdown?: string; title?: string; url?: string }) => {
      if (message.type === 'EXTRACTION_RESULT' && message.markdown) {
        setResult(message.markdown, message.title ?? '', message.url ?? '')
      }
    }
    chrome.runtime.onMessage.addListener(listener)
    return () => chrome.runtime.onMessage.removeListener(listener)
  }, [setResult])

  const toggle = (key: keyof ExtractionOptions) => () => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="flex flex-col h-screen bg-[var(--bg-primary)]">
      <div className="px-4 pt-4 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <img src="/public/icon-48.png" alt="" className="w-5 h-5" />
          <h1 className="text-sm font-semibold tracking-wide text-[var(--text-secondary)] uppercase">SnipSnapp</h1>
        </div>
      </div>

      <div className="flex flex-col flex-1 min-h-0 px-4 pt-3 gap-3">
        <ModeSelector onSelect={extract} loading={loading} />

        <div className="border-t border-[var(--border-subtle)]" />

        <ToggleBar
          includeFrontMatter={options.includeFrontMatter}
          includeLinks={options.includeLinks}
          includeImages={options.includeImages}
          onToggleFrontMatter={toggle('includeFrontMatter')}
          onToggleLinks={toggle('includeLinks')}
          onToggleImages={toggle('includeImages')}
        />

        <div className="border-t border-[var(--border-subtle)]" />

        <TokenCounter tokenInfo={tokenInfo} />
        {error && (
          <div className="text-xs text-red-400 px-2 py-1.5 rounded border border-red-400/30 bg-red-400/5">
            {error}
          </div>
        )}
        <MarkdownPreview markdown={markdown} />
      </div>

      <ActionBar markdown={markdown} onClear={clear} />
    </div>
  )
}
