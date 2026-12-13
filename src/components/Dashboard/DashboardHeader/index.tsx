import Link from 'next/link'

import { ReactNode } from 'react'

import CompletedToggle from '@/components/CompletedToggle'
import DropDown from '@/components/DropDown'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ComfortableIcon,
  CompactIcon
} from '@/components/Icons'
import type { Density, Period } from '@/hooks/viewPreferences'

import CalendarConnect from '../CalendarConnect'
import GoalsDrawer from '../GoalsDrawer'
import { drawerHiddenClass, GoalsPanelBreakpoint } from '../GoalsPanel'

type DashboardHeaderProps = {
  offset: number
  label: string
  showCompleted: boolean
  onShowCompletedChange: (showCompleted: boolean) => void
  density: Density
  onDensityChange: (density: Density) => void
  period: Period
  onPeriodChange: (period: Period) => void
  goalsPanel?: GoalsPanelBreakpoint | null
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
  'flex h-10 items-center rounded-xl border border-neutral-700 bg-neutral-900 px-3 text-neutral-100 shadow-sm transition-all hover:border-sky-400/50 hover:bg-neutral-800 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.15)]'

export default function DashboardHeader({
  offset,
  label,
  showCompleted,
  onShowCompletedChange,
  density,
  onDensityChange,
  period,
  onPeriodChange,
  goalsPanel = null
}: DashboardHeaderProps) {
  return (
    <div className="m-2 flex flex-wrap items-center justify-between gap-4 md:m-5">
      <div className="flex flex-1 items-center justify-between">
        <DropDown />

        <div className="flex flex-wrap items-center gap-3 xl:mr-6">
          <span className="mr-2 w-full text-sm font-semibold uppercase tracking-wider text-neutral-300 sm:w-auto">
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

          <CompletedToggle
            label="Completed"
            checked={showCompleted}
            onChange={onShowCompletedChange}
          />

          <div className={goalsPanel ? drawerHiddenClass[goalsPanel] : ''}>
            <GoalsDrawer />
          </div>

          <CalendarConnect />

          {offset > 0 && (
            <Link
              href={`/${offset - 1}`}
              className={navClass}
              aria-label="Previous"
            >
              <ChevronLeftIcon size={20} />
            </Link>
          )}
          <Link href={`/${offset + 1}`} className={navClass} aria-label="Next">
            <ChevronRightIcon size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}
