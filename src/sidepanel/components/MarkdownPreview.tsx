interface MarkdownPreviewProps {
  markdown: string
}

export function MarkdownPreview({ markdown }: MarkdownPreviewProps) {
  return (
    <div className="flex-1 min-h-0 overflow-auto">
      <pre className="text-xs text-gray-300 bg-gray-900 rounded-lg p-3 whitespace-pre-wrap break-words h-full overflow-auto">
        {markdown || 'Click a capture mode to extract content...'}
      </pre>
    </div>
  )
}
