interface MarkdownPreviewProps {
  markdown: string
}

export function MarkdownPreview({ markdown }: MarkdownPreviewProps) {
  if (!markdown) {
    return (
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center text-center px-6">
        <div className="text-3xl mb-3 opacity-40">📎</div>
        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
          Select a capture mode above to extract page content as Markdown
        </p>
      </div>
    )
  }

  return (
    <div className="flex-1 min-h-0 overflow-auto preview-scroll">
      <pre className="text-xs text-[var(--text-secondary)] bg-[var(--bg-secondary)] rounded-lg p-3 whitespace-pre-wrap break-words min-h-full border border-[var(--border-subtle)]">
        {markdown}
      </pre>
    </div>
  )
}
