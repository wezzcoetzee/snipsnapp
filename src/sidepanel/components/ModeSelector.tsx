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
  return (
    <div className="flex gap-2">
      {modes.map(({ mode, label, icon }) => (
        <button
          key={mode}
          onClick={() => onSelect(mode)}
          disabled={loading}
          className="flex-1 px-3 py-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 rounded-lg text-sm font-medium transition-colors"
        >
          {icon} {label}
        </button>
      ))}
    </div>
  )
}
