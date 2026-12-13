'use client'

import { FormEvent, useState } from 'react'

import AddButton from '@/components/AddButton'
import { GoalIcon } from '@/components/Icons'
import { useGoals, useInsertGoal, useInsertNextWeekGoal } from '@/hooks/goals'
import type { Density } from '@/hooks/viewPreferences'
import { nextWeekGoalName } from '@/utils/weekGoal'

import GoalCard from '../GoalCard'

type GoalListProps = {
  showDone: boolean
  density: Density
}

export default function GoalList({ showDone, density }: GoalListProps) {
  const { data: goals = [], isLoading } = useGoals()
  const insert = useInsertGoal()
  const insertNextWeek = useInsertNextWeekGoal()
  const [text, setText] = useState('')

  const done = goals.filter(goal => goal.done).length
  const visible = goals.filter(goal => showDone || !goal.done)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!text.trim()) return
    insert.mutate(text.trim())
    setText('')
  }

  return (
    <section className="flex flex-col gap-2.5 rounded-2xl border border-neutral-800 bg-neutral-950 p-4">
      <div className="flex items-center gap-2.5 px-1 text-sky-300">
        <GoalIcon size={18} />
        <strong className="text-[13px] font-semibold uppercase tracking-wider text-sky-200">
          Goals
        </strong>
        <span className="ml-auto text-xs text-neutral-400">
          {done} of {goals.length} done
        </span>
      </div>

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
          placeholder="+ New goal"
          className="h-10 min-w-0 flex-1 rounded-xl border border-dashed border-neutral-600 bg-transparent px-3 text-[13px] text-neutral-100 outline-none placeholder:text-sky-300 focus:border-sky-400/60"
        />
        <AddButton
          label="Next week"
          title={nextWeekGoalName()}
          disabled={insertNextWeek.isPending}
          onClick={() => insertNextWeek.mutate(undefined)}
          className="!w-auto shrink-0 px-3"
        />
      </form>
    </section>
  )
}
