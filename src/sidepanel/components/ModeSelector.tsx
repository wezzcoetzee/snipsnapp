import { useState } from 'react'
import type { CaptureMode } from '../../types'

interface ModeSelectorProps {
  onSelect: (mode: CaptureMode) => void
  loading: boolean
}

const modes: { mode: CaptureMode; label: string; icon: string }[] = [
  { mode: 'full-page', label: 'Full Page', icon: '🌐' },
  { mode: 'smart', label: 'Smart', icon: '📄' },
  { mode: 'pick', label: 'Pick', icon: '🎯' },
]

export function ModeSelector({ onSelect, loading }: ModeSelectorProps) {
  const [activeMode, setActiveMode] = useState<CaptureMode | null>(null)

  const handleSelect = (mode: CaptureMode) => {
    setActiveMode(mode)
    onSelect(mode)
  }

  return (
    <div className="grid grid-cols-3 gap-2">
      {modes.map(({ mode, label, icon }) => {
        const isActive = activeMode === mode
        return (
          <button
            key={mode}
            onClick={() => handleSelect(mode)}
            disabled={loading}
            className={`
              flex flex-col items-center gap-1.5 px-2 py-3 rounded-lg text-xs font-medium
              border transition-all duration-150
              ${isActive
                ? 'border-[var(--accent)] bg-[var(--accent-muted)] text-[var(--accent)]'
                : 'border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--text-muted)] hover:bg-[var(--bg-tertiary)]'
              }
              ${loading && isActive ? 'animate-pulse-subtle' : ''}
              disabled:opacity-40 disabled:cursor-not-allowed
            `}
          >
            <span className="text-lg leading-none">{icon}</span>
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
