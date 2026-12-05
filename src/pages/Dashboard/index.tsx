'use client'

import { useRouter } from 'next/navigation'

import { useMemo, useState } from 'react'

import { Period, useViewPreferences } from '@/hooks/viewPreferences'
import { getPeriodRange } from '@/utils/period'

import DashboardHeader from './DashboardHeader'
import DashboardOutdated from './DashboardOutdated'
import DashboardTickets from './DashboardTickets'

type DashboardProps = {
  offset: number
}

export default function Dashboard({ offset }: DashboardProps) {
  const router = useRouter()
  const [showCompleted, setShowCompleted] = useState(false)
  const { density, period, ready, setDensity, setPeriod } = useViewPreferences()

  const range = useMemo(() => getPeriodRange(period, offset), [period, offset])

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
      </div>
    </>
  )
}
