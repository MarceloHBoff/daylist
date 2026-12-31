'use client'

import { ReactNode } from 'react'

import { GoalIcon, TrophyIcon } from '@/components/Icons'
import { useGoals } from '@/hooks/goals'
import { Density, GoalsTab, useGoalsTab } from '@/hooks/viewPreferences'

import GoalList from '../GoalList'

type GoalTabsProps = {
  showDone: boolean
  density: Density
}

const tabs: {
  value: GoalsTab
  label: string
  icon: ReactNode
  active: string
}[] = [
  {
    value: 'goals',
    label: 'Goals',
    icon: <GoalIcon size={16} />,
    active:
      'bg-purple-400/15 text-purple-200 shadow-[0_0_0_1px_rgba(192,132,252,0.25)]'
  },
  {
    value: 'achievements',
    label: 'Achievements',
    icon: <TrophyIcon size={16} />,
    active:
      'bg-amber-400/15 text-amber-200 shadow-[0_0_0_1px_rgba(251,191,36,0.25)]'
  }
]

export default function GoalTabs({ showDone, density }: GoalTabsProps) {
  const [tab, setTab] = useGoalsTab()
  const { data: goals = [] } = useGoals()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex h-11 flex-shrink-0 items-center gap-1 rounded-xl border border-neutral-700 bg-neutral-900 p-1 shadow-sm">
        {tabs.map(option => {
          const items = goals.filter(
            goal => goal.isAchievement === (option.value === 'achievements')
          )
          const done = items.filter(goal => goal.done).length

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={tab === option.value}
              onClick={() => setTab(option.value)}
              className={`flex h-full flex-1 items-center justify-center gap-2 rounded-lg px-2 text-[13px] font-medium transition-colors ${
                tab === option.value
                  ? option.active
                  : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100'
              }`}
            >
              {option.icon}
              {option.label}
              <span
                title={`${done} of ${items.length} done`}
                className="font-mono text-xs tabular-nums opacity-70"
              >
                {done}/{items.length}
              </span>
            </button>
          )
        })}
      </div>

      <GoalList
        key={tab}
        isAchievement={tab === 'achievements'}
        showDone={showDone}
        density={density}
      />
    </div>
  )
}
