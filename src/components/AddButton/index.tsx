import { ComponentPropsWithoutRef } from 'react'

import { PlusIcon } from '@/components/Icons'

type Tone = 'sky' | 'violet' | 'amber' | 'purple'

type AddButtonProps = ComponentPropsWithoutRef<'button'> & {
  label: string
  tone?: Tone
  size?: 'sm' | 'md'
}

const tones: Record<Tone, { icon: string; hover: string }> = {
  sky: {
    icon: 'text-sky-400',
    hover: 'hover:border-sky-400/60 hover:bg-sky-400/10 hover:text-sky-200'
  },
  violet: {
    icon: 'text-violet-400',
    hover:
      'hover:border-violet-400/60 hover:bg-violet-500/10 hover:text-violet-200'
  },
  amber: {
    icon: 'text-amber-400',
    hover:
      'hover:border-amber-400/60 hover:bg-amber-400/10 hover:text-amber-200'
  },
  purple: {
    icon: 'text-purple-400',
    hover:
      'hover:border-purple-400/60 hover:bg-purple-400/10 hover:text-purple-200'
  }
}

const sizes = {
  sm: 'h-7 gap-1.5 rounded-lg text-xs',
  md: 'h-10 gap-2 rounded-xl text-[13px]'
}

export default function AddButton({
  label,
  tone = 'sky',
  size = 'md',
  className = '',
  ...props
}: AddButtonProps) {
  const colors = tones[tone]

  return (
    <button
      type="button"
      className={`flex w-full items-center justify-center border border-dashed border-neutral-700 font-medium text-neutral-400 transition-colors ${sizes[size]} ${colors.hover} ${className}`}
      {...props}
    >
      <PlusIcon size={size === 'sm' ? 14 : 16} className={colors.icon} />
      {label}
    </button>
  )
}
