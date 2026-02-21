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
    <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 rounded accent-blue-500"
      />
      {label}
    </label>
  )
}

export function ToggleBar(props: ToggleBarProps) {
  return (
    <div className="space-y-2">
      <Toggle label="YAML Front-matter" checked={props.includeFrontMatter} onChange={props.onToggleFrontMatter} />
      <Toggle label="Include Links" checked={props.includeLinks} onChange={props.onToggleLinks} />
      <Toggle label="Include Images" checked={props.includeImages} onChange={props.onToggleImages} />
    </div>
  )
}
