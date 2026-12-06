'use client'

import Select from '@/components/Form/Select'
import { useGoals } from '@/hooks/goals'

export default function GoalSelect() {
  const { data: goals } = useGoals()

  if (!goals?.length) {
    return null
  }

  const options = [
    { id: '', description: 'No goal' },
    ...goals
      .filter(goal => !goal.done)
      .map(goal => ({ id: goal.id, description: goal.description }))
  ]

  return (
    <div className="mt-2 flex flex-col gap-1">
      <span className="text-xs text-neutral-400">Goal</span>
      <Select name="goalId" options={options} />
    </div>
  )
}
