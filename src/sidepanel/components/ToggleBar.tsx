interface ToggleBarProps {
  includeFrontMatter: boolean
  includeLinks: boolean
  includeImages: boolean
  onToggleFrontMatter: () => void
  onToggleLinks: () => void
  onToggleImages: () => void
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <span className="toggle-switch">
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span className="toggle-track" />
      </span>
      <span className="text-xs text-[var(--text-secondary)]">{label}</span>
    </label>
  )
}

export function ToggleBar(props: ToggleBarProps) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2">
      <Toggle label="YAML" checked={props.includeFrontMatter} onChange={props.onToggleFrontMatter} />
      <Toggle label="Links" checked={props.includeLinks} onChange={props.onToggleLinks} />
      <Toggle label="Images" checked={props.includeImages} onChange={props.onToggleImages} />
    </div>
  )
}
