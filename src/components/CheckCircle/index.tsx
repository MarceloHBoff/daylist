'use client'

import { Ref } from 'react'

import { CheckIcon } from '@/components/Icons'

type Tone = 'green' | 'amber'

type CheckCircleProps = {
  checked: boolean
  onClick: () => void
  label: string
  tone?: Tone
  active?: boolean
  disabled?: boolean
  ref?: Ref<HTMLButtonElement>
}

const tones: Record<Tone, { on: string; off: string; icon: string }> = {
  green: {
    on: 'border-green-400 bg-green-400 shadow-[0_0_16px_-2px_rgba(74,222,128,0.65)]',
    off: 'hover:border-green-400 hover:bg-green-400/10 hover:shadow-[0_0_12px_-2px_rgba(74,222,128,0.4)]',
    icon: 'text-green-400'
  },
  amber: {
    on: 'border-amber-400 bg-amber-400 shadow-[0_0_16px_-2px_rgba(251,191,36,0.6)]',
    off: 'hover:border-amber-400 hover:bg-amber-400/10 hover:shadow-[0_0_12px_-2px_rgba(251,191,36,0.4)]',
    icon: 'text-amber-400'
  }
}

export default function CheckCircle({
  checked,
  onClick,
  label,
  tone = 'green',
  active = false,
  disabled = false,
  ref
}: CheckCircleProps) {
  const filled = checked || active
  const colors = tones[tone]

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      aria-pressed={checked}
      title={label}
      data-completing={active ? 'true' : undefined}
      onClick={onClick}
      disabled={disabled}
      className={`group flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
        filled
          ? `scale-110 text-neutral-950 ${colors.on}`
          : `border-neutral-700 disabled:cursor-not-allowed disabled:opacity-45 ${colors.off}`
      }`}
    >
      <CheckIcon
        className={`transition-all duration-200 ${
          filled
            ? 'scale-100 opacity-100'
            : `scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 ${colors.icon}`
        }`}
      />
    </button>
  )
}
