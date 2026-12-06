type CompletedToggleProps = {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export default function CompletedToggle({
  label,
  checked,
  onChange
}: CompletedToggleProps) {
  return (
    <label className="flex h-10 cursor-pointer select-none items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-3 text-xs font-medium text-neutral-300 shadow-sm transition-all hover:border-sky-400/50 hover:text-neutral-100">
      <input
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        onChange={event => onChange(event.target.checked)}
      />
      <span className="relative h-4 w-7 rounded-full bg-neutral-700 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-3 after:w-3 after:rounded-full after:bg-neutral-300 after:transition-transform peer-checked:bg-green-500/70 peer-checked:after:translate-x-3 peer-checked:after:bg-white" />
      {label}
    </label>
  )
}
