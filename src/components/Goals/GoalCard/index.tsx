'use client'

import { useState } from 'react'

import ActionsMenu from '@/components/ActionsMenu'
import { CheckIcon, ChevronDownIcon } from '@/components/Icons'
import * as Ticket from '@/components/Ticket'
import { useDeleteGoal } from '@/hooks/goals'
import { Density, useStoredFlag } from '@/hooks/viewPreferences'
import { GoalWithTickets } from '@/models/goal'

import GoalForm from '../GoalForm'

type GoalCardProps = {
  goal: GoalWithTickets
  showDone: boolean
  density: Density
}

export default function GoalCard({ goal, showDone, density }: GoalCardProps) {
  const remove = useDeleteGoal()
  const [open, setOpen] = useStoredFlag(`daylist:goal-open:${goal.id}`, true)
  const [editing, setEditing] = useState(false)
  const compact = density === 'compact'
  const progress = goal.total ? (goal.doneCount / goal.total) * 100 : 0
  const tickets = goal.tickets.filter(ticket => showDone || !ticket.done)

  return (
    <article
      className={`group flex flex-col rounded-xl border transition-colors ${
        goal.done
          ? 'border-sky-400/30 bg-sky-400/[0.04]'
          : 'border-neutral-800 bg-neutral-900/60'
      }`}
    >
      <div
        className={`flex items-center gap-3 ${compact ? 'px-3 py-2' : 'p-3.5'}`}
      >
        <span
          className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border ${
            goal.done
              ? 'border-sky-400 bg-sky-400 text-neutral-950'
              : 'border-neutral-600 text-transparent'
          }`}
        >
          <CheckIcon size={12} strokeWidth={3} />
        </span>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <span
            title={goal.description}
            className={`min-w-0 flex-1 truncate font-medium ${
              compact ? 'text-[13px]' : 'text-sm'
            } ${
              goal.done ? 'text-neutral-400 line-through' : 'text-neutral-100'
            }`}
          >
            {goal.description}
          </span>
          <span className="flex-shrink-0 font-mono text-xs tabular-nums text-neutral-400">
            {goal.doneCount}/{goal.total}
          </span>
          <ChevronDownIcon
            className={`flex-shrink-0 text-neutral-400 transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        <ActionsMenu
          itemName="goal"
          deleteMessage="This goal and all of its tickets will be permanently deleted. This action cannot be undone."
          onEdit={() => setEditing(true)}
          onDelete={() => remove.mutate(goal.id)}
        />
      </div>

      <div
        className={`mb-2 h-1 overflow-hidden rounded-full bg-neutral-800 ${
          compact ? 'mx-3' : 'mx-3.5'
        }`}
      >
        <div
          className="h-full rounded-full bg-sky-400 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      {open && (
        <div
          className={`flex flex-col gap-2 ${compact ? 'px-2 pb-2' : 'px-3.5 pb-3.5'}`}
        >
          {tickets.length > 0 && (
            <div className={compact ? '' : 'pr-4'}>
              <Ticket.TicketList
                tickets={tickets}
                density={density}
                showDate
              />
            </div>
          )}

          <Ticket.TicketForm
            defaultValues={{ goalId: goal.id }}
            opener={
              <div className="flex h-9 cursor-pointer items-center justify-center rounded-lg border border-dashed border-neutral-700 text-xs font-medium text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-sky-400/10">
                + Add ticket
              </div>
            }
          />
        </div>
      )}

      {editing && <GoalForm goal={goal} onClose={() => setEditing(false)} />}
    </article>
  )
}
