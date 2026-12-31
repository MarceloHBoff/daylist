'use client'

import { useState } from 'react'

import ActionsMenu from '@/components/ActionsMenu'
import { ChevronDownIcon } from '@/components/Icons'
import ProgressRing from '@/components/ProgressRing'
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

const tones = {
  goal: {
    card: 'border-purple-400/30 bg-purple-400/[0.04]',
    ring: 'text-purple-400',
    add: 'text-purple-300 hover:border-purple-400/60 hover:bg-purple-400/10'
  },
  achievement: {
    card: 'border-amber-400/30 bg-amber-400/[0.04]',
    ring: 'text-amber-400',
    add: 'text-amber-300 hover:border-amber-400/60 hover:bg-amber-400/10'
  }
}

export default function GoalCard({ goal, showDone, density }: GoalCardProps) {
  const remove = useDeleteGoal()
  const [pendingOpen, setPendingOpen] = useStoredFlag(
    `daylist:goal-open:${goal.id}`,
    true
  )
  const [doneOpen, setDoneOpen] = useState(false)
  const open = goal.done ? doneOpen : pendingOpen
  const setOpen = goal.done ? setDoneOpen : setPendingOpen
  const [editing, setEditing] = useState(false)
  const kind = goal.isAchievement ? 'achievement' : 'goal'
  const tone = tones[kind]
  const compact = density === 'compact'
  const tickets = goal.tickets.filter(ticket => showDone || !ticket.done)

  return (
    <article
      className={`group flex flex-col rounded-xl border transition-colors ${
        goal.done ? tone.card : 'border-neutral-800 bg-neutral-900/60'
      }`}
    >
      <div
        className={`flex items-center gap-3 ${compact ? 'px-3 py-2' : 'p-3.5'}`}
      >
        <ProgressRing
          value={goal.doneCount}
          total={goal.total}
          done={goal.done}
          size={compact ? 40 : 48}
          className={tone.ring}
        />

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <span
            title={goal.description}
            className={`min-w-0 flex-1 truncate font-bold ${
              compact ? 'text-[15px]' : 'text-lg'
            } ${goal.done ? 'text-neutral-400 line-through' : 'text-white'}`}
          >
            {goal.description}
          </span>
          <ChevronDownIcon
            className={`flex-shrink-0 text-neutral-400 transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        <ActionsMenu
          itemName={kind}
          deleteMessage={`This ${kind} and all of its tickets will be permanently deleted. This action cannot be undone.`}
          onEdit={() => setEditing(true)}
          onDelete={() => remove.mutate(goal.id)}
        />
      </div>

      {open && (
        <div
          className={`flex flex-col gap-2 ${compact ? 'px-2 pb-2' : 'px-3.5 pb-3.5'}`}
        >
          {tickets.length > 0 && (
            <div className={compact ? '' : 'pr-4'}>
              <Ticket.TicketList tickets={tickets} density={density} showDate />
            </div>
          )}

          <Ticket.TicketForm
            defaultValues={{ goalId: goal.id }}
            opener={
              <div
                className={`flex h-9 cursor-pointer items-center justify-center rounded-lg border border-dashed border-neutral-700 text-xs font-medium transition-colors ${tone.add}`}
              >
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
