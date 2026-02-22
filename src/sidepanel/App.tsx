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

  const { markdown, loading, extract, clear, setResult } = useExtraction(options)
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
    <div className="flex flex-col h-screen p-4 gap-4">
      <h1 className="text-lg font-bold">ClipMD 🎯</h1>
      <ModeSelector onSelect={extract} loading={loading} />
      <ToggleBar
        includeFrontMatter={options.includeFrontMatter}
        includeLinks={options.includeLinks}
        includeImages={options.includeImages}
        onToggleFrontMatter={toggle('includeFrontMatter')}
        onToggleLinks={toggle('includeLinks')}
        onToggleImages={toggle('includeImages')}
      />
      <TokenCounter tokenInfo={tokenInfo} />
      <MarkdownPreview markdown={markdown} />
      <ActionBar markdown={markdown} onClear={clear} />
    </div>
  )
}
