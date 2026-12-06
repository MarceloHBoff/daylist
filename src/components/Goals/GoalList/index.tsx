'use client'

import { GoalIcon } from '@/components/Icons'
import * as Ticket from '@/components/Ticket'
import { useGoalTickets } from '@/hooks/tickets'
import type { Density } from '@/hooks/viewPreferences'

type GoalListProps = {
  showDone: boolean
  density: Density
}

export default function GoalList({ showDone, density }: GoalListProps) {
  const { data: goals = [], isLoading } = useGoalTickets()
  const open = goals.filter(goal => !goal.done).length
  const visible = goals.filter(goal => showDone || !goal.done)

  return (
    <section className="flex flex-col gap-2 rounded-2xl border border-neutral-800 bg-neutral-950 p-4">
      <div className="flex items-center gap-2.5 px-1 text-sky-300">
        <GoalIcon size={18} />
        <strong className="text-[13px] font-semibold uppercase tracking-wider text-sky-200">
          Goal tickets
        </strong>
        <span className="ml-auto text-xs text-neutral-400">{open} open</span>
      </div>

      {isLoading && (
        <div className="h-12 animate-pulse rounded-xl bg-neutral-900" />
      )}

      <div className={density === 'comfortable' ? 'pr-4' : ''}>
        <Ticket.TicketList tickets={visible} density={density} />
      </div>

      <Ticket.TicketForm
        defaultValues={{ type: 'goal' }}
        opener={
          <div className="flex h-10 cursor-pointer items-center justify-center rounded-xl border border-dashed border-neutral-600 text-[13px] font-medium text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-sky-400/10">
            + Add goal
          </div>
        }
      />
    </section>
  )
}
