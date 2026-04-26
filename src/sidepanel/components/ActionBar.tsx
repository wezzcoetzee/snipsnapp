import { useState } from 'react'

interface ActionBarProps {
  markdown: string
  onClear: () => void
}

export function ActionBar({ markdown, onClear }: ActionBarProps) {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setFailed(true)
      setTimeout(() => setFailed(false), 1500)
    }
  }

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'clip.md'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="glass-bar border-t border-[var(--border-subtle)] px-4 py-3 space-y-2">
      <button
        onClick={handleCopy}
        disabled={!markdown}
        className={`
          w-full py-2.5 rounded-lg text-sm font-semibold transition-all duration-150
          ${copied
            ? 'bg-[var(--accent)] text-[var(--bg-primary)]'
            : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--bg-primary)]'
          }
          disabled:opacity-30 disabled:cursor-not-allowed
        `}
      >
        {failed ? '✕ Copy failed' : copied ? '✓ Copied!' : '📋 Copy Markdown'}
      </button>

      <div className="flex gap-2">
        <button
          onClick={handleDownload}
          disabled={!markdown}
          className="flex-1 py-1.5 rounded-md text-xs font-medium border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          💾 Download
        </button>
        <button
          onClick={onClear}
          disabled={!markdown}
          className="flex-1 py-1.5 rounded-md text-xs font-medium border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          ✕ Clear
        </button>
      </div>
    </div>
  )
}
