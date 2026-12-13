'use client'

import { useRouter } from 'next/navigation'

import { useMemo } from 'react'

import DashboardHeader from '@/components/Dashboard/DashboardHeader'
import DashboardOutdated from '@/components/Dashboard/DashboardOutdated'
import DashboardTickets from '@/components/Dashboard/DashboardTickets'
import GoalsPanel, {
  GoalsPanelBreakpoint
} from '@/components/Dashboard/GoalsPanel'
import {
  Period,
  useStoredFlag,
  useViewPreferences
} from '@/hooks/viewPreferences'
import { getPeriodRange } from '@/utils/period'
import { isBefore, startOfToday } from 'date-fns'

type DashboardProps = {
  offset?: number
}

export default function Dashboard({ offset = 0 }: DashboardProps) {
  const router = useRouter()
  const [showCompleted, setShowCompleted] = useStoredFlag(
    'daylist:dashboard-show-completed',
    false
  )
  const { density, period, ready, setDensity, setPeriod } = useViewPreferences()

  const range = useMemo(() => getPeriodRange(period, offset), [period, offset])
  const visibleDays =
    period === 'month'
      ? range.days.length
      : range.days.filter(
          day => showCompleted || !isBefore(day, startOfToday())
        ).length
  const goalsPanel: GoalsPanelBreakpoint | null = !ready
    ? null
    : period === 'day'
      ? 'xl'
      : visibleDays < 5
        ? 'wide'
        : null

  const onPeriodChange = (value: Period) => {
    if (value === period) return
    setPeriod(value)
    if (offset !== 0) router.push('/')
  }

  return (
    <>
      <DashboardHeader
        offset={offset}
        label={ready ? range.label : ''}
        showCompleted={showCompleted}
        onShowCompletedChange={setShowCompleted}
        density={density}
        onDensityChange={setDensity}
        period={period}
        onPeriodChange={onPeriodChange}
        goalsPanel={goalsPanel}
      />

      <div className="flex w-full flex-col gap-3 border-t border-neutral-800 p-5 xl:flex-row">
        <DashboardOutdated density={density} />

        {ready && (
          <div className="min-w-0 flex-1">
            <DashboardTickets
              period={period}
              range={range}
              density={density}
              showCompleted={showCompleted}
            />
          </div>
        )}

        {goalsPanel && <GoalsPanel breakpoint={goalsPanel} />}
      </div>
    </>
  )
}
