'use client'

import { FormEvent, useState } from 'react'

import AddButton from '@/components/AddButton'
import { useGoals, useInsertGoal, useInsertNextWeekGoal } from '@/hooks/goals'
import type { Density } from '@/hooks/viewPreferences'
import { nextWeekGoalName } from '@/utils/weekGoal'

import GoalCard from '../GoalCard'

type GoalListProps = {
  isAchievement: boolean
  showDone: boolean
  density: Density
}

export default function GoalList({
  isAchievement,
  showDone,
  density
}: GoalListProps) {
  const { data: goals = [], isLoading } = useGoals()
  const insert = useInsertGoal()
  const insertNextWeek = useInsertNextWeekGoal()
  const [text, setText] = useState('')

  const visible = goals.filter(
    goal => goal.isAchievement === isAchievement && (showDone || !goal.done)
  )

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!text.trim()) return
    insert.mutate({ description: text.trim(), isAchievement })
    setText('')
  }

  return (
    <section
      className={`flex flex-col gap-2.5 rounded-2xl border p-4 ${
        isAchievement
          ? 'border-amber-400/30 bg-amber-400/[0.04]'
          : 'border-purple-400/30 bg-purple-400/[0.04]'
      }`}
    >
      {isLoading && (
        <div className="h-12 animate-pulse rounded-xl bg-neutral-900" />
      )}

      {visible.map(goal => (
        <GoalCard
          key={goal.id}
          goal={goal}
          showDone={showDone}
          density={density}
        />
      ))}

      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          value={text}
          onChange={event => setText(event.target.value)}
          placeholder={isAchievement ? '+ New achievement' : '+ New goal'}
          className={`h-10 min-w-0 flex-1 rounded-xl border border-dashed border-neutral-600 bg-transparent px-3 text-[13px] text-neutral-100 outline-none ${
            isAchievement
              ? 'placeholder:text-amber-300 focus:border-amber-400/60'
              : 'placeholder:text-purple-300 focus:border-purple-400/60'
          }`}
        />
        {!isAchievement && (
          <AddButton
            label="Next week"
            tone="purple"
            title={nextWeekGoalName()}
            disabled={insertNextWeek.isPending}
            onClick={() => insertNextWeek.mutate(undefined)}
            className="!w-auto shrink-0 px-3"
          />
        )}
      </form>
    </section>
  )
}
