interface ActionBarProps {
  markdown: string
  onClear: () => void
}

export function ActionBar({ markdown, onClear }: ActionBarProps) {
  const handleCopy = async () => {
    await navigator.clipboard.writeText(markdown)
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
    <div className="flex gap-2">
      <button
        onClick={handleCopy}
        disabled={!markdown}
        className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-lg text-sm font-medium transition-colors"
      >
        📋 Copy
      </button>
      <button
        onClick={handleDownload}
        disabled={!markdown}
        className="flex-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 rounded-lg text-sm font-medium transition-colors"
      >
        💾 Download .md
      </button>
      <button
        onClick={onClear}
        disabled={!markdown}
        className="px-3 py-2 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 rounded-lg text-sm font-medium transition-colors"
      >
        ✕ Clear
      </button>
    </div>
  )
}
