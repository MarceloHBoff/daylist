import Image from 'next/image'
import Link from 'next/link'

import { ReactNode } from 'react'

import DropDown from '@/components/DropDown'
import { ComfortableIcon, CompactIcon } from '@/components/Icons'
import type { Density, Period } from '@/hooks/viewPreferences'

type DashboardHeaderProps = {
  offset: number
  label: string
  showCompleted: boolean
  onShowCompletedChange: (showCompleted: boolean) => void
  density: Density
  onDensityChange: (density: Density) => void
  period: Period
  onPeriodChange: (period: Period) => void
}

type SegmentOption<T> = {
  value: T
  label: string
  content: ReactNode
}

function Segmented<T extends string>({
  value,
  options,
  onChange
}: {
  value: T
  options: SegmentOption<T>[]
  onChange: (value: T) => void
}) {
  return (
    <div className="flex h-10 items-center gap-0.5 rounded-xl border border-neutral-700 bg-neutral-900 px-1 shadow-sm">
      {options.map(option => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            title={option.label}
            aria-label={option.label}
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`flex h-7 min-w-7 items-center justify-center rounded-lg px-2 text-xs font-medium transition-colors ${
              active
                ? 'bg-sky-400/15 text-sky-200 shadow-[0_0_0_1px_rgba(56,189,248,0.25)]'
                : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100'
            }`}
          >
            {option.content}
          </button>
        )
      })}
    </div>
  )
}

const densityOptions: SegmentOption<Density>[] = [
  {
    value: 'comfortable',
    label: 'Detailed list',
    content: <ComfortableIcon />
  },
  { value: 'compact', label: 'Compact list', content: <CompactIcon /> }
]

const periodOptions: SegmentOption<Period>[] = [
  { value: 'day', label: 'Daily view', content: 'Day' },
  { value: 'week', label: 'Weekly view', content: 'Week' },
  { value: 'month', label: 'Monthly view', content: 'Month' }
]

const navClass =
  'flex h-10 items-center rounded-xl border border-neutral-700 bg-neutral-900 px-3 shadow-sm transition-all hover:border-sky-400/50 hover:bg-neutral-800 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.15)]'

export default function DashboardHeader({
  offset,
  label,
  showCompleted,
  onShowCompletedChange,
  density,
  onDensityChange,
  period,
  onPeriodChange
}: DashboardHeaderProps) {
  return (
    <div className="m-10 flex flex-wrap items-center justify-between gap-4">
      <DropDown />

      <div className="-mb-16 flex flex-wrap items-center gap-3 xl:mr-6">
        <span className="mr-2 text-sm font-semibold uppercase tracking-wider text-neutral-300">
          {label}
        </span>

        <Segmented
          value={period}
          options={periodOptions}
          onChange={onPeriodChange}
        />

        <Segmented
          value={density}
          options={densityOptions}
          onChange={onDensityChange}
        />

        <label className="flex h-10 cursor-pointer select-none items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-3 text-xs font-medium text-neutral-300 shadow-sm transition-all hover:border-sky-400/50 hover:text-neutral-100">
          <input
            type="checkbox"
            className="peer sr-only"
            checked={showCompleted}
            onChange={event => onShowCompletedChange(event.target.checked)}
          />
          <span className="relative h-4 w-7 rounded-full bg-neutral-700 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-3 after:w-3 after:rounded-full after:bg-neutral-300 after:transition-transform peer-checked:bg-green-500/70 peer-checked:after:translate-x-3 peer-checked:after:bg-white" />
          Completed
        </label>

        {offset > 0 && (
          <Link href={`/${offset - 1}`} className={navClass}>
            <Image src="/left.svg" alt="Previous" height={26} width={26} />
          </Link>
        )}
        <Link href={`/${offset + 1}`} className={navClass}>
          <Image src="/right.svg" alt="Next" height={26} width={26} />
        </Link>
      </div>
    </div>
  )
}
