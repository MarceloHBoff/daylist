'use client'

import Link from 'next/link'

import { AchievementList, GoalList } from '@/components/Goals'

export type GoalsPanelBreakpoint = 'xl' | 'wide'

const panelClass: Record<GoalsPanelBreakpoint, string> = {
  xl: 'xl:flex',
  wide: 'min-[1800px]:flex'
}

export const drawerHiddenClass: Record<GoalsPanelBreakpoint, string> = {
  xl: 'xl:hidden',
  wide: 'min-[1800px]:hidden'
}

export default function GoalsPanel({
  breakpoint
}: {
  breakpoint: GoalsPanelBreakpoint
}) {
  return (
    <aside
      className={`hidden h-[calc(100vh-243px)] w-[400px] flex-shrink-0 flex-col gap-4 overflow-y-auto ${panelClass[breakpoint]}`}
    >
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-300">
          Goals
        </h2>
        <Link
          href="/goals"
          className="text-xs font-medium text-sky-300 hover:text-sky-200"
        >
          Open Goals page →
        </Link>
      </div>

      <AchievementList showDone={false} compact />
      <GoalList showDone={false} density="compact" />
    </aside>
  )
}
